// Queue System Types

export type QueueStatus = 'waiting' | 'called' | 'playing' | 'completed' | 'cancelled' | 'no_show'

export interface QueueEntry {
  id: string
  courtId: string | null
  userId: string
  position: number
  status: QueueStatus
  partySize: number
  preferredCourtType: 'any' | 'singles' | 'doubles'
  estimatedWaitTime: number | null
  calledAt: Date | null
  startedAt: Date | null
  completedAt: Date | null
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
    avatarUrl: string | null
    membershipTier: string
  }
  court?: {
    id: string
    name: string
    courtNumber: number
  }
}

export interface QueueStats {
  totalInQueue: number
  averageWaitTime: number
  courtsAvailable: number
  courtsInUse: number
  estimatedWaitForNew: number
}

export interface Court {
  id: string
  name: string
  courtNumber: number
  courtType: 'standard' | 'premium' | 'training'
  status: 'available' | 'occupied' | 'maintenance' | 'reserved'
  currentMatch?: LiveMatch
  hourlyRateRegular: number
  hourlyRateMember: number
}

// Live Scoring Types

export type MatchStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
export type MatchType = 'singles' | 'doubles' | 'mixed_doubles'

export interface Player {
  id: string
  firstName: string
  lastName: string
  avatarUrl: string | null
  eloRating: number
}

export interface Team {
  players: Player[]
  score: number[]  // Score per game [21, 18, 15]
  currentGameScore: number
}

export interface LiveMatch {
  id: string
  courtId: string
  court: {
    name: string
    courtNumber: number
  }
  matchType: MatchType
  status: MatchStatus
  team1: Team
  team2: Team
  currentGame: number
  totalGames: number  // Best of 1, 3, or 5
  servingTeam: 1 | 2
  startedAt: Date
  updatedAt: Date
  completedAt: Date | null
  winner: 1 | 2 | null
}

export interface MatchEvent {
  id: string
  matchId: string
  eventType: 'point' | 'game_end' | 'match_end' | 'service_change' | 'timeout' | 'injury'
  team: 1 | 2 | null
  score1: number
  score2: number
  game: number
  timestamp: Date
  description?: string
}
