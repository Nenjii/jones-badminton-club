// Database types - will be replaced with Supabase generated types
// Run: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/types/database.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// Enum types
export type BookingType = 'court' | 'coaching' | 'hit_with_pro'
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show'
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed'
export type PaymentMethod = 'cash' | 'gcash' | 'maya' | 'bank_transfer' | 'card'
export type MatchType = 'singles' | 'doubles' | 'mixed_doubles'
export type MatchStatus = 'scheduled' | 'live' | 'completed' | 'cancelled'
export type QueueStatus = 'waiting' | 'called' | 'playing' | 'completed' | 'expired'
export type TournamentStatus = 'draft' | 'registration' | 'ongoing' | 'completed' | 'cancelled'
export type PostStatus = 'draft' | 'published' | 'archived'
export type UserRole = 'guest' | 'member' | 'vip' | 'coach' | 'officer' | 'admin'

// Table types
export interface Profile {
  id: string
  user_id: string
  tier_id: string | null
  full_name: string
  phone: string | null
  avatar_url: string | null
  elo_rating: number
  looking_for_game: boolean
  game_type_preference: MatchType | null
  is_coach: boolean
  coach_hourly_rate: number | null
  qr_code: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface MembershipTier {
  id: string
  name: string
  price_monthly: number
  booking_discount: number
  advance_booking_days: number
  priority_queue: boolean
  description: string | null
  created_at: string
}

export interface Court {
  id: string
  name: string
  court_number: number
  hourly_rate: number
  is_active: boolean
  description: string | null
  created_at: string
}

export interface Booking {
  id: string
  user_id: string
  court_id: string
  coach_id: string | null
  booking_type: BookingType
  start_time: string
  end_time: string
  status: BookingStatus
  payment_status: PaymentStatus
  payment_method: PaymentMethod | null
  payment_reference: string | null
  total_amount: number
  discount_applied: number
  qr_code: string | null
  checked_in_at: string | null
  created_at: string
}

export interface Queue {
  id: string
  court_id: string | null
  date: string
  is_active: boolean
  created_at: string
}

export interface QueueEntry {
  id: string
  queue_id: string
  user_id: string
  position: number
  party_size: number
  game_type: MatchType
  status: QueueStatus
  called_at: string | null
  expires_at: string | null
  created_at: string
}

export interface Match {
  id: string
  court_id: string | null
  tournament_id: string | null
  match_type: MatchType
  team_a_player_1: string
  team_a_player_2: string | null
  team_b_player_1: string
  team_b_player_2: string | null
  status: MatchStatus
  winner_team: 'a' | 'b' | null
  elo_change_a: number | null
  elo_change_b: number | null
  started_at: string | null
  ended_at: string | null
  created_at: string
}

export interface MatchScore {
  id: string
  match_id: string
  set_number: number
  team_a_score: number
  team_b_score: number
  is_complete: boolean
  created_at: string
  updated_at: string
}

export interface Tournament {
  id: string
  name: string
  description: string | null
  tournament_type: 'single_elimination' | 'double_elimination' | 'round_robin'
  game_type: MatchType
  max_participants: number
  entry_fee: number
  prize_pool: number | null
  registration_start: string
  registration_end: string
  start_date: string
  end_date: string | null
  status: TournamentStatus
  bracket_data: Json | null
  created_at: string
}

export interface TournamentParticipant {
  id: string
  tournament_id: string
  user_id: string
  partner_id: string | null
  seed_number: number | null
  status: 'registered' | 'confirmed' | 'eliminated' | 'winner'
  created_at: string
}

export interface Post {
  id: string
  author_id: string
  title: string
  slug: string
  content: string
  excerpt: string
  featured_image?: string | null
  category?: string
  post_type: string
  status: PostStatus
  is_pinned: boolean
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface Officer {
  id: string
  user_id: string
  position: string
  bio: string | null
  display_order: number
  is_active: boolean
  created_at: string
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  stock_quantity: number
  category: string
  image_url: string | null
  is_active: boolean
  created_at: string
}

export interface Sale {
  id: string
  product_id: string
  user_id: string | null
  quantity: number
  unit_price: number
  total_amount: number
  payment_method: PaymentMethod
  created_at: string
}

export interface PaymentRecord {
  id: string
  user_id: string
  booking_id: string | null
  amount: number
  payment_method: PaymentMethod
  provider: string
  provider_reference: string | null
  status: PaymentStatus
  metadata: Json | null
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  message: string
  data: Json | null
  is_read: boolean
  created_at: string
}

// Database schema type for Supabase client
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
      }
      membership_tiers: {
        Row: MembershipTier
        Insert: Omit<MembershipTier, 'id' | 'created_at'>
        Update: Partial<Omit<MembershipTier, 'id' | 'created_at'>>
      }
      courts: {
        Row: Court
        Insert: Omit<Court, 'id' | 'created_at'>
        Update: Partial<Omit<Court, 'id' | 'created_at'>>
      }
      bookings: {
        Row: Booking
        Insert: Omit<Booking, 'id' | 'created_at'>
        Update: Partial<Omit<Booking, 'id' | 'created_at'>>
      }
      queues: {
        Row: Queue
        Insert: Omit<Queue, 'id' | 'created_at'>
        Update: Partial<Omit<Queue, 'id' | 'created_at'>>
      }
      queue_entries: {
        Row: QueueEntry
        Insert: Omit<QueueEntry, 'id' | 'created_at'>
        Update: Partial<Omit<QueueEntry, 'id' | 'created_at'>>
      }
      matches: {
        Row: Match
        Insert: Omit<Match, 'id' | 'created_at'>
        Update: Partial<Omit<Match, 'id' | 'created_at'>>
      }
      match_scores: {
        Row: MatchScore
        Insert: Omit<MatchScore, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<MatchScore, 'id' | 'created_at' | 'updated_at'>>
      }
      tournaments: {
        Row: Tournament
        Insert: Omit<Tournament, 'id' | 'created_at'>
        Update: Partial<Omit<Tournament, 'id' | 'created_at'>>
      }
      tournament_participants: {
        Row: TournamentParticipant
        Insert: Omit<TournamentParticipant, 'id' | 'created_at'>
        Update: Partial<Omit<TournamentParticipant, 'id' | 'created_at'>>
      }
      posts: {
        Row: Post
        Insert: Omit<Post, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Post, 'id' | 'created_at' | 'updated_at'>>
      }
      officers: {
        Row: Officer
        Insert: Omit<Officer, 'id' | 'created_at'>
        Update: Partial<Omit<Officer, 'id' | 'created_at'>>
      }
      products: {
        Row: Product
        Insert: Omit<Product, 'id' | 'created_at'>
        Update: Partial<Omit<Product, 'id' | 'created_at'>>
      }
      sales: {
        Row: Sale
        Insert: Omit<Sale, 'id' | 'created_at'>
        Update: Partial<Omit<Sale, 'id' | 'created_at'>>
      }
      payment_records: {
        Row: PaymentRecord
        Insert: Omit<PaymentRecord, 'id' | 'created_at'>
        Update: Partial<Omit<PaymentRecord, 'id' | 'created_at'>>
      }
      notifications: {
        Row: Notification
        Insert: Omit<Notification, 'id' | 'created_at'>
        Update: Partial<Omit<Notification, 'id' | 'created_at'>>
      }
    }
    Enums: {
      booking_type: BookingType
      booking_status: BookingStatus
      payment_status: PaymentStatus
      payment_method: PaymentMethod
      match_type: MatchType
      match_status: MatchStatus
      queue_status: QueueStatus
      tournament_status: TournamentStatus
      post_status: PostStatus
      user_role: UserRole
    }
  }
}
