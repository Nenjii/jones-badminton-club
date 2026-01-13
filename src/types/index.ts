// Re-export all types
export * from './database'

// Extended types with relations
import type { Profile, Court, Booking, Match, MatchScore, Queue, QueueEntry, Tournament, Post } from './database'

export interface ProfileWithTier extends Profile {
  membership_tier?: {
    name: string
    booking_discount: number
    advance_booking_days: number
    priority_queue: boolean
  } | null
}

export interface BookingWithRelations extends Booking {
  court?: Court
  user?: Profile
  coach?: Profile
}

export interface MatchWithRelations extends Match {
  court?: Court
  tournament?: Tournament
  team_a_player_1_profile?: Profile
  team_a_player_2_profile?: Profile | null
  team_b_player_1_profile?: Profile
  team_b_player_2_profile?: Profile | null
  scores?: MatchScore[]
}

export interface QueueEntryWithRelations extends QueueEntry {
  user?: Profile
  queue?: Queue
}

export interface PostWithAuthor extends Post {
  author?: Profile
}

// Form types
export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  email: string
  password: string
  confirmPassword: string
  fullName: string
  phone?: string
}

export interface BookingFormData {
  courtId: string
  date: Date
  startTime: string
  endTime: string
  bookingType: 'court' | 'coaching' | 'hit_with_pro'
  coachId?: string
}

export interface QueueEntryFormData {
  gameType: 'singles' | 'doubles' | 'mixed_doubles'
  partySize: number
}

// API response types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  pageSize: number
  totalPages: number
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  profile: ProfileWithTier | null
}
