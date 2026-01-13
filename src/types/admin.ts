// Admin & Events Types

export interface DashboardStats {
  totalMembers: number
  activeMembers: number
  newMembersThisMonth: number
  memberGrowthPercent: number
  totalRevenue: number
  revenueThisMonth: number
  revenueGrowthPercent: number
  totalBookings: number
  bookingsThisMonth: number
  averageCourtUtilization: number
  totalMatches: number
  matchesThisMonth: number
}

export interface RevenueData {
  date: string
  bookings: number
  memberships: number
  coaching: number
  events: number
  total: number
}

export interface MembershipBreakdown {
  tier: string
  count: number
  percentage: number
  revenue: number
}

export interface CourtUtilization {
  courtId: string
  courtName: string
  utilizationPercent: number
  peakHours: string[]
  totalHoursBooked: number
}

// Events & Tournaments

export type EventType = 'tournament' | 'social' | 'clinic' | 'league' | 'workshop'
export type EventStatus = 'draft' | 'published' | 'registration_open' | 'registration_closed' | 'in_progress' | 'completed' | 'cancelled'
export type TournamentFormat = 'single_elimination' | 'double_elimination' | 'round_robin' | 'swiss' | 'group_stage'

export interface ClubEvent {
  id: string
  title: string
  slug: string
  description: string
  eventType: EventType
  status: EventStatus
  startDate: Date
  endDate: Date
  registrationDeadline: Date
  location: string
  maxParticipants: number
  currentParticipants: number
  entryFee: number
  memberDiscount: number
  imageUrl: string | null
  rules: string | null
  prizes: Prize[] | null
  createdAt: Date
  updatedAt: Date
}

export interface Prize {
  position: number
  title: string
  description: string
  value: number
}

export interface Tournament extends ClubEvent {
  format: TournamentFormat
  categories: TournamentCategory[]
  brackets: TournamentBracket[]
}

export interface TournamentCategory {
  id: string
  name: string
  description: string
  matchType: 'singles' | 'doubles' | 'mixed_doubles'
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'open'
  maxTeams: number
  currentTeams: number
}

export interface TournamentBracket {
  id: string
  categoryId: string
  round: number
  position: number
  team1Id: string | null
  team2Id: string | null
  team1Score: number | null
  team2Score: number | null
  winnerId: string | null
  scheduledAt: Date | null
  courtId: string | null
  status: 'pending' | 'scheduled' | 'in_progress' | 'completed'
}

export interface TournamentTeam {
  id: string
  categoryId: string
  players: TournamentPlayer[]
  seed: number | null
  status: 'registered' | 'confirmed' | 'eliminated' | 'winner'
  createdAt: Date
}

export interface TournamentPlayer {
  id: string
  firstName: string
  lastName: string
  avatarUrl: string | null
  eloRating: number
}

export interface EventRegistration {
  id: string
  eventId: string
  userId: string
  categoryId: string | null
  partnerId: string | null
  status: 'pending' | 'confirmed' | 'waitlist' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'refunded'
  registeredAt: Date
  user: {
    firstName: string
    lastName: string
    email: string
    avatarUrl: string | null
  }
}

// Announcements

export type AnnouncementType = 'general' | 'maintenance' | 'event' | 'promotion' | 'urgent'
export type AnnouncementPriority = 'low' | 'normal' | 'high' | 'urgent'

export interface Announcement {
  id: string
  title: string
  content: string
  type: AnnouncementType
  priority: AnnouncementPriority
  isPublished: boolean
  isPinned: boolean
  publishedAt: Date | null
  expiresAt: Date | null
  targetAudience: 'all' | 'members' | 'staff' | 'specific_tiers'
  targetTiers: string[] | null
  authorId: string
  author: {
    firstName: string
    lastName: string
  }
  createdAt: Date
  updatedAt: Date
}
