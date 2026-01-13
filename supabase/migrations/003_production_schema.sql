-- ═══════════════════════════════════════════════════════════════════════════
-- JONES BADMINTON CLUB - PRODUCTION DATABASE SCHEMA
-- Migration 003: Match Verification, Court Types, and Anti-Cheat Logic
-- ═══════════════════════════════════════════════════════════════════════════

-- ─────────────────────────────────────────────────────────────────────────────
-- ENUM TYPES
-- ─────────────────────────────────────────────────────────────────────────────

-- Court type enum
DO $$ BEGIN
    CREATE TYPE court_type AS ENUM ('match', 'training', 'warmup');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Match verification status enum
DO $$ BEGIN
    CREATE TYPE match_verification_status AS ENUM ('pending', 'verified', 'disputed', 'rejected', 'auto_verified');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- User status for admin management
DO $$ BEGIN
    CREATE TYPE user_status AS ENUM ('active', 'pending', 'suspended', 'banned');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Post status for CMS
DO $$ BEGIN
    CREATE TYPE post_status AS ENUM ('draft', 'published', 'archived');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ─────────────────────────────────────────────────────────────────────────────
-- COURTS TABLE (Indoor Arena - 6 Courts)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    court_number INTEGER NOT NULL UNIQUE CHECK (court_number >= 1 AND court_number <= 6),
    name VARCHAR(100) NOT NULL,
    court_type court_type NOT NULL DEFAULT 'match',
    description TEXT,
    is_available BOOLEAN NOT NULL DEFAULT true,
    current_session_id UUID,
    hourly_rate DECIMAL(10,2) DEFAULT 200.00,
    -- Metadata
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default 6 indoor courts
INSERT INTO courts (court_number, name, court_type, description) VALUES
    (1, 'Court 1', 'match', 'Standard match court'),
    (2, 'Court 2', 'match', 'Standard match court'),
    (3, 'Court 3', 'match', 'Standard match court'),
    (4, 'Court 4', 'match', 'Standard match court'),
    (5, 'Court 5', 'match', 'Standard match court'),
    (6, 'Warm-up / Training Area', 'training', 'Training and warm-up area adjacent to Club House')
ON CONFLICT (court_number) DO UPDATE SET
    name = EXCLUDED.name,
    court_type = EXCLUDED.court_type,
    description = EXCLUDED.description;

-- ─────────────────────────────────────────────────────────────────────────────
-- COURT SESSIONS (Active play sessions)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS court_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    court_id UUID NOT NULL REFERENCES courts(id) ON DELETE CASCADE,
    -- Players (can be 2 for singles, 4 for doubles)
    player1_id UUID REFERENCES profiles(id),
    player2_id UUID REFERENCES profiles(id),
    player3_id UUID REFERENCES profiles(id),
    player4_id UUID REFERENCES profiles(id),
    -- Guest names for non-members
    guest_player1_name VARCHAR(100),
    guest_player2_name VARCHAR(100),
    guest_player3_name VARCHAR(100),
    guest_player4_name VARCHAR(100),
    -- Session details
    match_type VARCHAR(20) NOT NULL DEFAULT 'singles' CHECK (match_type IN ('singles', 'doubles', 'training')),
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    is_active BOOLEAN NOT NULL DEFAULT true,
    -- Metadata
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- QUEUE SYSTEM (Public visibility)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS queue_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Player info (nullable for guests - they view only)
    player_id UUID REFERENCES profiles(id),
    player_name VARCHAR(100) NOT NULL,
    -- Queue details
    match_type VARCHAR(20) NOT NULL DEFAULT 'singles' CHECK (match_type IN ('singles', 'doubles')),
    preferred_court INTEGER REFERENCES courts(court_number),
    party_size INTEGER NOT NULL DEFAULT 1 CHECK (party_size >= 1 AND party_size <= 4),
    -- Partner info for doubles
    partner_id UUID REFERENCES profiles(id),
    partner_name VARCHAR(100),
    -- Status
    position INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'ready', 'playing', 'completed', 'cancelled')),
    called_at TIMESTAMPTZ,
    -- Timestamps
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- MATCH RECORDS WITH VERIFICATION (Anti-Cheat)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS match_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Court info
    court_id UUID REFERENCES courts(id),
    court_session_id UUID REFERENCES court_sessions(id),
    -- Match type
    match_type VARCHAR(20) NOT NULL DEFAULT 'singles' CHECK (match_type IN ('singles', 'doubles')),
    -- Team A (Winner determined by final score)
    team_a_player1_id UUID REFERENCES profiles(id),
    team_a_player2_id UUID REFERENCES profiles(id), -- For doubles
    team_a_player1_name VARCHAR(100),
    team_a_player2_name VARCHAR(100),
    -- Team B
    team_b_player1_id UUID REFERENCES profiles(id),
    team_b_player2_id UUID REFERENCES profiles(id), -- For doubles
    team_b_player1_name VARCHAR(100),
    team_b_player2_name VARCHAR(100),
    -- Scores (up to 3 sets)
    set1_team_a INTEGER DEFAULT 0,
    set1_team_b INTEGER DEFAULT 0,
    set2_team_a INTEGER DEFAULT 0,
    set2_team_b INTEGER DEFAULT 0,
    set3_team_a INTEGER DEFAULT 0,
    set3_team_b INTEGER DEFAULT 0,
    -- Winner
    winner_team CHAR(1) CHECK (winner_team IN ('A', 'B')),
    -- Umpire/Recorder
    umpire_id UUID REFERENCES profiles(id),
    umpire_is_officer BOOLEAN DEFAULT false,
    -- Verification system (Anti-Cheat)
    verification_status match_verification_status NOT NULL DEFAULT 'pending',
    verified_by UUID REFERENCES profiles(id),
    verified_at TIMESTAMPTZ,
    verification_notes TEXT,
    -- If disputed
    disputed_by UUID REFERENCES profiles(id),
    dispute_reason TEXT,
    -- ELO changes (only applied after verification)
    elo_change_team_a INTEGER DEFAULT 0,
    elo_change_team_b INTEGER DEFAULT 0,
    elo_applied BOOLEAN DEFAULT false,
    -- Broadcasting
    is_broadcast BOOLEAN DEFAULT false,
    -- Timestamps
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- LIVE MATCHES (For broadcasting)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS live_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_record_id UUID REFERENCES match_records(id) ON DELETE CASCADE,
    court_id UUID REFERENCES courts(id),
    -- Current state (real-time)
    current_set INTEGER NOT NULL DEFAULT 1,
    team_a_current_points INTEGER NOT NULL DEFAULT 0,
    team_b_current_points INTEGER NOT NULL DEFAULT 0,
    team_a_sets_won INTEGER NOT NULL DEFAULT 0,
    team_b_sets_won INTEGER NOT NULL DEFAULT 0,
    -- Player names for display
    team_a_display VARCHAR(200),
    team_b_display VARCHAR(200),
    -- Match state
    is_live BOOLEAN NOT NULL DEFAULT true,
    serving_team CHAR(1) DEFAULT 'A',
    -- Spectator count
    spectator_count INTEGER DEFAULT 0,
    -- Timestamps
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_update TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ
);

-- ─────────────────────────────────────────────────────────────────────────────
-- NEWS/POSTS (CMS)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Content
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    excerpt TEXT,
    content TEXT NOT NULL,
    featured_image VARCHAR(500),
    -- Categorization
    category VARCHAR(50) DEFAULT 'news',
    tags TEXT[], -- Array of tags
    -- Author
    author_id UUID NOT NULL REFERENCES profiles(id),
    -- Status
    status post_status NOT NULL DEFAULT 'draft',
    -- Publishing
    published_at TIMESTAMPTZ,
    -- SEO
    meta_title VARCHAR(255),
    meta_description TEXT,
    -- Timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- UPDATE PROFILES TABLE (Add user_status)
-- ─────────────────────────────────────────────────────────────────────────────
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS status user_status DEFAULT 'active',
ADD COLUMN IF NOT EXISTS approved_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS approved_by UUID REFERENCES profiles(id),
ADD COLUMN IF NOT EXISTS ban_reason TEXT,
ADD COLUMN IF NOT EXISTS banned_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS banned_by UUID REFERENCES profiles(id);

-- ─────────────────────────────────────────────────────────────────────────────
-- ELO HISTORY (Audit trail)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS elo_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    match_record_id UUID REFERENCES match_records(id),
    old_elo INTEGER NOT NULL,
    new_elo INTEGER NOT NULL,
    elo_change INTEGER NOT NULL,
    reason VARCHAR(100) NOT NULL DEFAULT 'match_result',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- FUNCTIONS
-- ─────────────────────────────────────────────────────────────────────────────

-- Function to calculate ELO change
CREATE OR REPLACE FUNCTION calculate_elo_change(
    winner_elo INTEGER,
    loser_elo INTEGER,
    k_factor INTEGER DEFAULT 32
) RETURNS INTEGER AS $$
DECLARE
    expected_score DECIMAL;
    elo_change INTEGER;
BEGIN
    expected_score := 1.0 / (1.0 + POWER(10, (loser_elo - winner_elo)::DECIMAL / 400));
    elo_change := ROUND(k_factor * (1 - expected_score));
    RETURN elo_change;
END;
$$ LANGUAGE plpgsql;

-- Function to verify match and apply ELO
CREATE OR REPLACE FUNCTION verify_match_and_apply_elo(
    p_match_id UUID,
    p_verifier_id UUID,
    p_status match_verification_status DEFAULT 'verified'
) RETURNS BOOLEAN AS $$
DECLARE
    v_match match_records%ROWTYPE;
    v_elo_change INTEGER;
    v_winner_elo INTEGER;
    v_loser_elo INTEGER;
BEGIN
    -- Get match record
    SELECT * INTO v_match FROM match_records WHERE id = p_match_id;
    
    IF NOT FOUND THEN
        RETURN FALSE;
    END IF;
    
    -- Update verification status
    UPDATE match_records SET
        verification_status = p_status,
        verified_by = p_verifier_id,
        verified_at = NOW(),
        updated_at = NOW()
    WHERE id = p_match_id;
    
    -- Only apply ELO if verified
    IF p_status = 'verified' OR p_status = 'auto_verified' THEN
        -- Get current ELO ratings
        IF v_match.winner_team = 'A' THEN
            SELECT elo_rating INTO v_winner_elo FROM profiles WHERE id = v_match.team_a_player1_id;
            SELECT elo_rating INTO v_loser_elo FROM profiles WHERE id = v_match.team_b_player1_id;
        ELSE
            SELECT elo_rating INTO v_winner_elo FROM profiles WHERE id = v_match.team_b_player1_id;
            SELECT elo_rating INTO v_loser_elo FROM profiles WHERE id = v_match.team_a_player1_id;
        END IF;
        
        -- Calculate ELO change
        v_elo_change := calculate_elo_change(COALESCE(v_winner_elo, 1000), COALESCE(v_loser_elo, 1000));
        
        -- Apply ELO changes
        IF v_match.winner_team = 'A' AND v_match.team_a_player1_id IS NOT NULL THEN
            UPDATE profiles SET elo_rating = elo_rating + v_elo_change WHERE id = v_match.team_a_player1_id;
            INSERT INTO elo_history (player_id, match_record_id, old_elo, new_elo, elo_change)
            VALUES (v_match.team_a_player1_id, p_match_id, v_winner_elo, v_winner_elo + v_elo_change, v_elo_change);
        END IF;
        
        IF v_match.winner_team = 'B' AND v_match.team_b_player1_id IS NOT NULL THEN
            UPDATE profiles SET elo_rating = elo_rating + v_elo_change WHERE id = v_match.team_b_player1_id;
            INSERT INTO elo_history (player_id, match_record_id, old_elo, new_elo, elo_change)
            VALUES (v_match.team_b_player1_id, p_match_id, v_winner_elo, v_winner_elo + v_elo_change, v_elo_change);
        END IF;
        
        -- Apply negative ELO to loser
        IF v_match.winner_team = 'A' AND v_match.team_b_player1_id IS NOT NULL THEN
            UPDATE profiles SET elo_rating = GREATEST(elo_rating - v_elo_change, 100) WHERE id = v_match.team_b_player1_id;
            INSERT INTO elo_history (player_id, match_record_id, old_elo, new_elo, elo_change)
            VALUES (v_match.team_b_player1_id, p_match_id, v_loser_elo, GREATEST(v_loser_elo - v_elo_change, 100), -v_elo_change);
        END IF;
        
        IF v_match.winner_team = 'B' AND v_match.team_a_player1_id IS NOT NULL THEN
            UPDATE profiles SET elo_rating = GREATEST(elo_rating - v_elo_change, 100) WHERE id = v_match.team_a_player1_id;
            INSERT INTO elo_history (player_id, match_record_id, old_elo, new_elo, elo_change)
            VALUES (v_match.team_a_player1_id, p_match_id, v_loser_elo, GREATEST(v_loser_elo - v_elo_change, 100), -v_elo_change);
        END IF;
        
        -- Mark ELO as applied
        UPDATE match_records SET 
            elo_change_team_a = CASE WHEN winner_team = 'A' THEN v_elo_change ELSE -v_elo_change END,
            elo_change_team_b = CASE WHEN winner_team = 'B' THEN v_elo_change ELSE -v_elo_change END,
            elo_applied = TRUE
        WHERE id = p_match_id;
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- Function to get next queue position
CREATE OR REPLACE FUNCTION get_next_queue_position() RETURNS INTEGER AS $$
DECLARE
    max_pos INTEGER;
BEGIN
    SELECT COALESCE(MAX(position), 0) INTO max_pos 
    FROM queue_entries 
    WHERE status IN ('waiting', 'ready');
    RETURN max_pos + 1;
END;
$$ LANGUAGE plpgsql;

-- ─────────────────────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

-- Courts: Public read, Admin write
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Courts are publicly viewable" ON courts FOR SELECT USING (true);
CREATE POLICY "Admins can manage courts" ON courts FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'officer'))
);

-- Queue: Public read, Members can insert their own
ALTER TABLE queue_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Queue is publicly viewable" ON queue_entries FOR SELECT USING (true);
CREATE POLICY "Members can join queue" ON queue_entries FOR INSERT WITH CHECK (
    auth.uid() IS NOT NULL AND (player_id = auth.uid() OR player_id IS NULL)
);
CREATE POLICY "Users can update own queue entry" ON queue_entries FOR UPDATE USING (
    player_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'officer'))
);

-- Live matches: Public read
ALTER TABLE live_matches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Live matches are publicly viewable" ON live_matches FOR SELECT USING (true);
CREATE POLICY "Members can create live matches" ON live_matches FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Umpires can update live matches" ON live_matches FOR UPDATE USING (auth.uid() IS NOT NULL);

-- Posts: Public read published, Admin full access
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published posts are public" ON posts FOR SELECT USING (status = 'published');
CREATE POLICY "Admins can manage posts" ON posts FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'officer'))
);

-- Match records: Participants and admins can view
ALTER TABLE match_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Match records viewable by participants" ON match_records FOR SELECT USING (
    team_a_player1_id = auth.uid() OR team_a_player2_id = auth.uid() OR
    team_b_player1_id = auth.uid() OR team_b_player2_id = auth.uid() OR
    umpire_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'officer'))
);
CREATE POLICY "Members can create match records" ON match_records FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Participants can verify matches" ON match_records FOR UPDATE USING (
    team_a_player1_id = auth.uid() OR team_a_player2_id = auth.uid() OR
    team_b_player1_id = auth.uid() OR team_b_player2_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'officer'))
);

-- ─────────────────────────────────────────────────────────────────────────────
-- INDEXES FOR PERFORMANCE
-- ─────────────────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_queue_status ON queue_entries(status);
CREATE INDEX IF NOT EXISTS idx_queue_position ON queue_entries(position);
CREATE INDEX IF NOT EXISTS idx_live_matches_active ON live_matches(is_live);
CREATE INDEX IF NOT EXISTS idx_match_records_verification ON match_records(verification_status);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);
CREATE INDEX IF NOT EXISTS idx_court_sessions_active ON court_sessions(is_active);

-- ─────────────────────────────────────────────────────────────────────────────
-- REALTIME SUBSCRIPTIONS
-- ─────────────────────────────────────────────────────────────────────────────
ALTER PUBLICATION supabase_realtime ADD TABLE courts;
ALTER PUBLICATION supabase_realtime ADD TABLE queue_entries;
ALTER PUBLICATION supabase_realtime ADD TABLE live_matches;
ALTER PUBLICATION supabase_realtime ADD TABLE court_sessions;
