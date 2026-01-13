'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Activity,
  ArrowLeft,
  ChevronUp,
  Clock,
  History,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Share2,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import type { LiveMatch, MatchEvent, MatchType, Team } from '@/types/queue'

// Mock match data
const getMockMatch = (id: string): LiveMatch => ({
  id,
  courtId: '1',
  court: { name: 'Court 1', courtNumber: 1 },
  matchType: 'singles',
  status: 'in_progress',
  team1: {
    players: [{ id: 'p1', firstName: 'John', lastName: 'Doe', avatarUrl: null, eloRating: 1450 }],
    score: [21, 18],
    currentGameScore: 15,
  },
  team2: {
    players: [{ id: 'p2', firstName: 'Carlos', lastName: 'Reyes', avatarUrl: null, eloRating: 1420 }],
    score: [19, 21],
    currentGameScore: 12,
  },
  currentGame: 3,
  totalGames: 3,
  servingTeam: 1,
  startedAt: new Date(Date.now() - 1000 * 60 * 45),
  updatedAt: new Date(),
  completedAt: null,
  winner: null,
})

const mockMatchEvents: MatchEvent[] = [
  { id: '1', matchId: '1', eventType: 'point', team: 1, timestamp: new Date(Date.now() - 1000 * 30), score1: 15, score2: 12, game: 3 },
  { id: '2', matchId: '1', eventType: 'point', team: 1, timestamp: new Date(Date.now() - 1000 * 60), score1: 14, score2: 12, game: 3 },
  { id: '3', matchId: '1', eventType: 'point', team: 2, timestamp: new Date(Date.now() - 1000 * 90), score1: 13, score2: 12, game: 3 },
  { id: '4', matchId: '1', eventType: 'service_change', team: 1, timestamp: new Date(Date.now() - 1000 * 120), score1: 13, score2: 11, game: 3 },
  { id: '5', matchId: '1', eventType: 'point', team: 1, timestamp: new Date(Date.now() - 1000 * 150), score1: 13, score2: 11, game: 3 },
]

const matchTypeLabels: Record<MatchType, string> = {
  singles: 'Singles',
  doubles: 'Doubles',
  mixed_doubles: 'Mixed Doubles',
}

function formatDuration(startedAt: Date): string {
  const diff = Date.now() - startedAt.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(minutes / 60)
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`
  }
  return `${minutes}m`
}

function TeamDisplay({ 
  team, 
  teamNumber, 
  servingTeam, 
  isWinner,
  isScoring,
  canScore,
  onScore,
  onUndo,
}: { 
  team: Team
  teamNumber: 1 | 2
  servingTeam: number
  isWinner: boolean
  isScoring: boolean
  canScore: boolean
  onScore: () => void
  onUndo: () => void
}) {
  const names = team.players.map(p => `${p.firstName} ${p.lastName}`).join(' & ')
  const isServing = servingTeam === teamNumber

  return (
    <div className={`p-6 rounded-xl transition-all ${
      isServing 
        ? 'bg-primary/10 border-2 border-primary' 
        : 'bg-muted border-2 border-transparent'
    } ${isWinner ? 'ring-2 ring-yellow-500' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {isServing && (
              <Badge variant="default" className="bg-yellow-500">Serving</Badge>
            )}
            {isWinner && (
              <Badge variant="default" className="bg-green-500">
                <Trophy className="h-3 w-3 mr-1" />
                Winner
              </Badge>
            )}
          </div>
          <h3 className="text-xl font-bold">{names}</h3>
          <p className="text-sm text-muted-foreground">
            {team.players.map(p => `${p.eloRating} ELO`).join(' / ')}
          </p>
        </div>
        
        {/* Games won */}
        <div className="text-right">
          <p className="text-sm text-muted-foreground mb-1">Games</p>
          <div className="flex gap-1 justify-end">
            {team.score.map((s, i) => (
              <span 
                key={i}
                className="w-8 h-8 flex items-center justify-center text-sm font-semibold rounded bg-background border"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Current score */}
      <div className="flex items-center justify-between">
        <div className="text-7xl font-bold tabular-nums">
          {team.currentGameScore}
        </div>
        
        {canScore && (
          <div className="flex flex-col gap-2">
            <Button 
              size="lg" 
              onClick={onScore}
              disabled={isScoring}
              className="h-14 w-14"
            >
              <Plus className="h-6 w-6" />
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={onUndo}
              disabled={isScoring || team.currentGameScore === 0}
            >
              <Minus className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function MatchDetailPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.id as string

  const [match, setMatch] = useState<LiveMatch | null>(null)
  const [events, setEvents] = useState<MatchEvent[]>(mockMatchEvents)
  const [isScoring, setIsScoring] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showEndConfirm, setShowEndConfirm] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Check if user can score (mock - in reality check if user is participant)
  const canScore = true // TODO: Check auth

  useEffect(() => {
    // Load match data
    setMatch(getMockMatch(matchId))
  }, [matchId])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleScore = (team: 1 | 2) => {
    if (!match || isScoring) return
    
    setIsScoring(true)
    
    // Simulate API call
    setTimeout(() => {
      setMatch(prev => {
        if (!prev) return null
        const newMatch = { ...prev }
        if (team === 1) {
          newMatch.team1 = { ...prev.team1, currentGameScore: prev.team1.currentGameScore + 1 }
        } else {
          newMatch.team2 = { ...prev.team2, currentGameScore: prev.team2.currentGameScore + 1 }
        }
        newMatch.updatedAt = new Date()
        return newMatch
      })
      
      // Add event
      const newEvent: MatchEvent = {
        id: `${Date.now()}`,
        matchId,
        eventType: 'point',
        team,
        timestamp: new Date(),
        score1: team === 1 ? (match?.team1.currentGameScore ?? 0) + 1 : match?.team1.currentGameScore ?? 0,
        score2: team === 2 ? (match?.team2.currentGameScore ?? 0) + 1 : match?.team2.currentGameScore ?? 0,
        game: match?.currentGame ?? 1,
      }
      setEvents(prev => [newEvent, ...prev])
      
      setIsScoring(false)
    }, 200)
  }

  const handleUndo = (team: 1 | 2) => {
    if (!match || isScoring) return
    
    setMatch(prev => {
      if (!prev) return null
      const newMatch = { ...prev }
      if (team === 1 && prev.team1.currentGameScore > 0) {
        newMatch.team1 = { ...prev.team1, currentGameScore: prev.team1.currentGameScore - 1 }
      } else if (team === 2 && prev.team2.currentGameScore > 0) {
        newMatch.team2 = { ...prev.team2, currentGameScore: prev.team2.currentGameScore - 1 }
      }
      return newMatch
    })
  }

  const handleSwitchService = () => {
    if (!match) return
    setMatch(prev => prev ? { ...prev, servingTeam: prev.servingTeam === 1 ? 2 : 1 } : null)
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      // Show toast
    } catch {
      // Fallback
    }
  }

  if (!match) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  const team1GamesWon = match.team1.score.filter((s, i) => s > match.team2.score[i]).length
  const team2GamesWon = match.team2.score.filter((s, i) => s > match.team1.score[i]).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold">Match #{match.id}</h1>
              {match.status === 'in_progress' && (
                <Badge className="bg-red-500 animate-pulse">
                  <Activity className="mr-1 h-3 w-3" />
                  LIVE
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatDuration(match.startedAt)}
              </span>
              <Badge variant="secondary">{match.court.name}</Badge>
              <Badge variant="outline">{matchTypeLabels[match.matchType]}</Badge>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setSoundEnabled(!soundEnabled)}>
            {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={handleShare}>
            <Share2 className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setLastUpdate(new Date())}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Main Scoreboard */}
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          {/* Games Progress */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-3xl font-bold">{team1GamesWon}</span>
            <div className="flex-1 max-w-xs">
              <p className="text-xs text-center text-muted-foreground mb-2">
                Game {match.currentGame} of {match.totalGames}
              </p>
              <Progress 
                value={(match.currentGame / match.totalGames) * 100} 
                className="h-2"
              />
            </div>
            <span className="text-3xl font-bold">{team2GamesWon}</span>
          </div>

          {/* Teams */}
          <div className="grid gap-6 md:grid-cols-2">
            <TeamDisplay
              team={match.team1}
              teamNumber={1}
              servingTeam={match.servingTeam}
              isWinner={match.winner === 1}
              isScoring={isScoring}
              canScore={canScore}
              onScore={() => handleScore(1)}
              onUndo={() => handleUndo(1)}
            />
            <TeamDisplay
              team={match.team2}
              teamNumber={2}
              servingTeam={match.servingTeam}
              isWinner={match.winner === 2}
              isScoring={isScoring}
              canScore={canScore}
              onScore={() => handleScore(2)}
              onUndo={() => handleUndo(2)}
            />
          </div>

          {/* Quick Actions */}
          {canScore && (
            <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t">
              <Button variant="outline" onClick={handleSwitchService}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Switch Service
              </Button>
              <Button 
                variant="destructive" 
                onClick={() => setShowEndConfirm(true)}
              >
                End Match
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="history" className="space-y-4">
        <TabsList>
          <TabsTrigger value="history">
            <History className="mr-2 h-4 w-4" />
            Match History
          </TabsTrigger>
          <TabsTrigger value="stats">
            <Zap className="mr-2 h-4 w-4" />
            Statistics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Point-by-Point History</CardTitle>
              <CardDescription>
                Last {events.length} events from this match
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {events.map((event, index) => (
                  <div key={event.id}>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          event.team === 1 
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' 
                            : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                        }`}>
                          {event.team === 1 ? 'T1' : 'T2'}
                        </div>
                        <div>
                          <p className="font-medium">
                            {event.eventType === 'point' && 'Point scored'}
                            {event.eventType === 'service_change' && 'Service change'}
                            {event.eventType === 'game_end' && 'Game ended'}
                            {event.eventType === 'match_end' && 'Match ended'}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {event.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-semibold">
                          {event.score1} - {event.score2}
                        </p>
                      </div>
                    </div>
                    {index < events.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Team 1 Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Points Won</span>
                  <span className="font-semibold">
                    {match.team1.score.reduce((a, b) => a + b, 0) + match.team1.currentGameScore}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Games Won</span>
                  <span className="font-semibold">{team1GamesWon}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Win Rate</span>
                  <span className="font-semibold">
                    {((match.team1.score.reduce((a, b) => a + b, 0) + match.team1.currentGameScore) / 
                      (match.team1.score.reduce((a, b) => a + b, 0) + match.team1.currentGameScore +
                       match.team2.score.reduce((a, b) => a + b, 0) + match.team2.currentGameScore) * 100
                    ).toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Team 2 Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Points Won</span>
                  <span className="font-semibold">
                    {match.team2.score.reduce((a, b) => a + b, 0) + match.team2.currentGameScore}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Games Won</span>
                  <span className="font-semibold">{team2GamesWon}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Win Rate</span>
                  <span className="font-semibold">
                    {((match.team2.score.reduce((a, b) => a + b, 0) + match.team2.currentGameScore) / 
                      (match.team1.score.reduce((a, b) => a + b, 0) + match.team1.currentGameScore +
                       match.team2.score.reduce((a, b) => a + b, 0) + match.team2.currentGameScore) * 100
                    ).toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* End Match Confirmation */}
      <AlertDialog open={showEndConfirm} onOpenChange={setShowEndConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>End Match?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to end this match? The current score will be recorded.
              <div className="mt-4 p-4 bg-muted rounded-lg text-center">
                <p className="text-2xl font-bold">
                  {team1GamesWon} - {team2GamesWon}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Current: {match.team1.currentGameScore} - {match.team2.currentGameScore}
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continue Playing</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                // End match logic
                router.push('/live')
              }}
            >
              End Match
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
