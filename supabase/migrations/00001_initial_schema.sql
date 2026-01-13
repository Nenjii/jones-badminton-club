-- Jones Badminton Club - Initial Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUM TYPES
-- ============================================

CREATE TYPE user_role AS ENUM ('guest', 'member', 'vip', 'coach', 'officer', 'admin');
CREATE TYPE booking_type AS ENUM ('court', 'coaching', 'hit_with_pro');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed', 'no_show');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded', 'failed');
CREATE TYPE payment_method AS ENUM ('cash', 'gcash', 'maya', 'bank_transfer', 'card');
CREATE TYPE match_type AS ENUM ('singles', 'doubles', 'mixed_doubles');
CREATE TYPE match_status AS ENUM ('scheduled', 'live', 'completed', 'cancelled');
CREATE TYPE queue_status AS ENUM ('waiting', 'called', 'playing', 'completed', 'expired');
CREATE TYPE tournament_status AS ENUM ('draft', 'registration', 'ongoing', 'completed', 'cancelled');
CREATE TYPE post_status AS ENUM ('draft', 'published', 'archived');

-- ============================================
-- MEMBERSHIP TIERS
-- ============================================

CREATE TABLE membership_tiers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(50) NOT NULL UNIQUE,
  price_monthly DECIMAL(10,2) NOT NULL DEFAULT 0,
  booking_discount INTEGER NOT NULL DEFAULT 0, -- Percentage
  advance_booking_days INTEGER NOT NULL DEFAULT 3,
  priority_queue BOOLEAN NOT NULL DEFAULT false,
  max_bookings_per_day INTEGER NOT NULL DEFAULT 2,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default tiers
INSERT INTO membership_tiers (name, price_monthly, booking_discount, advance_booking_days, priority_queue, max_bookings_per_day, description) VALUES
  ('Guest', 0, 0, 3, false, 1, 'Basic access for walk-in players'),
  ('Member', 500, 10, 7, false, 2, 'Regular membership with booking discounts'),
  ('VIP', 1500, 20, 14, true, 5, 'Premium membership with priority access and maximum benefits');

-- ============================================
-- PROFILES (extends Supabase auth.users)
-- ============================================

CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  tier_id UUID REFERENCES membership_tiers(id),
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  avatar_url TEXT,
  elo_rating INTEGER NOT NULL DEFAULT 1000,
  looking_for_game BOOLEAN NOT NULL DEFAULT false,
  game_type_preference match_type,
  is_coach BOOLEAN NOT NULL DEFAULT false,
  coach_hourly_rate DECIMAL(10,2),
  coach_bio TEXT,
  qr_code TEXT,
  role user_role NOT NULL DEFAULT 'guest',
  membership_expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set default tier to Guest for new profiles
CREATE OR REPLACE FUNCTION set_default_tier()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.tier_id IS NULL THEN
    SELECT id INTO NEW.tier_id FROM membership_tiers WHERE name = 'Guest';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_default_tier_trigger
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION set_default_tier();

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- ============================================
-- COURTS
-- ============================================

CREATE TABLE courts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  court_number INTEGER NOT NULL UNIQUE,
  hourly_rate DECIMAL(10,2) NOT NULL DEFAULT 200.00,
  is_active BOOLEAN NOT NULL DEFAULT true,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample courts
INSERT INTO courts (name, court_number, hourly_rate, description) VALUES
  ('Court 1', 1, 200.00, 'Main court with premium flooring'),
  ('Court 2', 2, 200.00, 'Standard court'),
  ('Court 3', 3, 200.00, 'Standard court'),
  ('Court 4', 4, 180.00, 'Training court'),
  ('Court 5', 5, 180.00, 'Training court'),
  ('Court 6', 6, 150.00, 'Practice court');

-- ============================================
-- BOOKINGS
-- ============================================

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  court_id UUID REFERENCES courts(id) ON DELETE CASCADE NOT NULL,
  coach_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  booking_type booking_type NOT NULL DEFAULT 'court',
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  status booking_status NOT NULL DEFAULT 'pending',
  payment_status payment_status NOT NULL DEFAULT 'pending',
  payment_method payment_method,
  payment_reference VARCHAR(255),
  total_amount DECIMAL(10,2) NOT NULL,
  discount_applied DECIMAL(10,2) NOT NULL DEFAULT 0,
  qr_code TEXT,
  checked_in_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prevent double booking
CREATE UNIQUE INDEX unique_court_time ON bookings (court_id, start_time) 
  WHERE status NOT IN ('cancelled');

-- Index for faster queries
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_court ON bookings(court_id);
CREATE INDEX idx_bookings_start_time ON bookings(start_time);
CREATE INDEX idx_bookings_status ON bookings(status);

-- ============================================
-- COACH AVAILABILITY
-- ============================================

CREATE TABLE coach_availability (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  coach_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(coach_id, day_of_week, start_time)
);

-- ============================================
-- PAYMENT RECORDS
-- ============================================

CREATE TABLE payment_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method payment_method NOT NULL,
  provider VARCHAR(50), -- 'paymongo', 'xendit', etc.
  provider_reference VARCHAR(255),
  status payment_status NOT NULL DEFAULT 'pending',
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- NOTIFICATIONS
-- ============================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE is_read = false;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE coach_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Membership tiers: readable by everyone
CREATE POLICY "Membership tiers are viewable by everyone"
  ON membership_tiers FOR SELECT
  USING (true);

-- Courts: readable by everyone
CREATE POLICY "Courts are viewable by everyone"
  ON courts FOR SELECT
  USING (true);

-- Profiles: users can view all profiles, but only edit their own
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Bookings: users can view/manage their own, admins can view all
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  USING (
    user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin', 'officer'))
  );

CREATE POLICY "Users can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (
    user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  USING (
    user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin', 'officer'))
  );

-- Coach availability: coaches can manage their own, everyone can view
CREATE POLICY "Coach availability viewable by everyone"
  ON coach_availability FOR SELECT
  USING (true);

CREATE POLICY "Coaches can manage own availability"
  ON coach_availability FOR ALL
  USING (
    coach_id IN (SELECT id FROM profiles WHERE user_id = auth.uid() AND is_coach = true)
  );

-- Payment records: users can view their own
CREATE POLICY "Users can view own payments"
  ON payment_records FOR SELECT
  USING (
    user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin', 'officer'))
  );

-- Notifications: users can view/manage their own
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (user_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (user_id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'guest'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Function to check court availability
CREATE OR REPLACE FUNCTION check_court_availability(
  p_court_id UUID,
  p_start_time TIMESTAMP WITH TIME ZONE,
  p_end_time TIMESTAMP WITH TIME ZONE,
  p_exclude_booking_id UUID DEFAULT NULL
)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN NOT EXISTS (
    SELECT 1 FROM bookings
    WHERE court_id = p_court_id
    AND status NOT IN ('cancelled')
    AND (p_exclude_booking_id IS NULL OR id != p_exclude_booking_id)
    AND (
      (start_time <= p_start_time AND end_time > p_start_time)
      OR (start_time < p_end_time AND end_time >= p_end_time)
      OR (start_time >= p_start_time AND end_time <= p_end_time)
    )
  );
END;
$$ LANGUAGE plpgsql;

-- Function to get available time slots for a court on a date
CREATE OR REPLACE FUNCTION get_available_slots(
  p_court_id UUID,
  p_date DATE,
  p_opening_hour INTEGER DEFAULT 6,
  p_closing_hour INTEGER DEFAULT 22
)
RETURNS TABLE (
  slot_start TIMESTAMP WITH TIME ZONE,
  slot_end TIMESTAMP WITH TIME ZONE,
  is_available BOOLEAN
) AS $$
DECLARE
  slot_time TIMESTAMP WITH TIME ZONE;
BEGIN
  slot_time := p_date + (p_opening_hour || ' hours')::INTERVAL;
  
  WHILE EXTRACT(HOUR FROM slot_time) < p_closing_hour LOOP
    RETURN QUERY
    SELECT 
      slot_time,
      slot_time + INTERVAL '1 hour',
      check_court_availability(p_court_id, slot_time, slot_time + INTERVAL '1 hour');
    
    slot_time := slot_time + INTERVAL '1 hour';
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate booking price
CREATE OR REPLACE FUNCTION calculate_booking_price(
  p_court_id UUID,
  p_start_time TIMESTAMP WITH TIME ZONE,
  p_end_time TIMESTAMP WITH TIME ZONE,
  p_user_id UUID,
  p_booking_type booking_type DEFAULT 'court',
  p_coach_id UUID DEFAULT NULL
)
RETURNS TABLE (
  base_price DECIMAL(10,2),
  discount_amount DECIMAL(10,2),
  coaching_fee DECIMAL(10,2),
  total_price DECIMAL(10,2)
) AS $$
DECLARE
  v_hours DECIMAL;
  v_court_rate DECIMAL(10,2);
  v_discount_percent INTEGER;
  v_coach_rate DECIMAL(10,2);
BEGIN
  -- Calculate hours
  v_hours := EXTRACT(EPOCH FROM (p_end_time - p_start_time)) / 3600;
  
  -- Get court rate
  SELECT hourly_rate INTO v_court_rate FROM courts WHERE id = p_court_id;
  
  -- Get user's discount
  SELECT COALESCE(mt.booking_discount, 0) INTO v_discount_percent
  FROM profiles p
  LEFT JOIN membership_tiers mt ON p.tier_id = mt.id
  WHERE p.id = p_user_id;
  
  -- Get coach rate if applicable
  IF p_coach_id IS NOT NULL THEN
    SELECT COALESCE(coach_hourly_rate, 300) INTO v_coach_rate
    FROM profiles WHERE id = p_coach_id;
  ELSE
    v_coach_rate := 0;
  END IF;
  
  -- Calculate prices
  base_price := v_court_rate * v_hours;
  discount_amount := base_price * (v_discount_percent::DECIMAL / 100);
  coaching_fee := v_coach_rate * v_hours;
  total_price := base_price - discount_amount + coaching_fee;
  
  RETURN QUERY SELECT base_price, discount_amount, coaching_fee, total_price;
END;
$$ LANGUAGE plpgsql;
