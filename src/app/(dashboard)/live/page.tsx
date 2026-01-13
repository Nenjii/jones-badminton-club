'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Activity,
  ChevronRight,
  Clock,
  Eye,
  Filter,
  MapPin,
  Play,
  RefreshCw,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { LiveMatch, MatchType } from '@/types/queue'

const matchTypeLabels: Record<MatchType, string> = {
  singles: 'Singles',
  doubles: 'Doubles',
  mixed_doubles: 'Mixed Doubles',
}

function formatDuration(startedAt: Date): string {
  const diff = Date.now() - startedAt.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  return `${minutes}m`
}

function LiveMatchCard({ match, featured = false }: { match: LiveMatch; featured?: boolean }) {
  const team1Names = match.team1.players.map(p => `${p.firstName} ${p.lastName.charAt(0)}.`).join(' & ')
  const team2Names = match.team2.players.map(p => `${p.firstName} ${p.lastName.charAt(0)}.`).join(' & ')
  
  const team1TotalGames = match.team1.score.filter(s => s >= 21 || (s >= 20 && s > match.team2.score[match.team1.score.indexOf(s)] + 1)).length
  const team2TotalGames = match.team2.score.filter(s => s >= 21 || (s >= 20 && s > match.team1.score[match.team2.score.indexOf(s)] + 1)).length

  return (
    <Card className={featured ? 'border-primary' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{match.court.name}</Badge>
            <Badge variant="outline">{matchTypeLabels[match.matchType]}</Badge>
          </div>
          <div className="flex items-center gap-2">
            {match.status === 'in_progress' && (
              <Badge className="bg-red-500 animate-pulse">
                <Activity className="mr-1 h-3 w-3" />
                LIVE
              </Badge>
            )}
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatDuration(match.startedAt)}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Scoreboard */}
        <div className="space-y-3">
          {/* Team 1 */}
          <div className={`flex items-center justify-between p-3 rounded-lg ${
            match.servingTeam === 1 ? 'bg-primary/5 border border-primary/20' : 'bg-muted'
          }`}>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {match.servingTeam === 1 && (
                <div className="h-2 w-2 rounded-full bg-yellow-500 flex-shrink-0" />
              )}
              <div className="truncate">
                <p className="font-semibold truncate text-base">{team1Names}</p>
                <p className="text-sm text-muted-foreground">
                  {match.team1.players.map(p => p.eloRating).join(' / ')} ELO
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Previous games */}
              <div className="flex gap-1">
                {match.team1.score.map((score, i) => (
                  <span 
                    key={i} 
                    className={`w-6 h-6 flex items-center justify-center text-xs rounded ${
                      score > match.team2.score[i] 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {score}
                  </span>
                ))}
              </div>
              {/* Current game score */}
              {match.status === 'in_progress' && (
                <span className="w-14 h-14 flex items-center justify-center text-2xl font-bold bg-primary text-primary-foreground rounded">
                  {match.team1.currentGameScore}
                </span>
              )}
              {/* Games won */}
              <span className="w-8 h-8 flex items-center justify-center text-sm font-bold border-2 rounded">
                {team1TotalGames}
              </span>
            </div>
          </div>

          {/* Team 2 */}
          <div className={`flex items-center justify-between p-3 rounded-lg ${
            match.servingTeam === 2 ? 'bg-primary/5 border border-primary/20' : 'bg-muted'
          }`}>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {match.servingTeam === 2 && (
                <div className="h-2 w-2 rounded-full bg-yellow-500 flex-shrink-0" />
              )}
              <div className="truncate">
                <p className="font-semibold truncate text-base">{team2Names}</p>
                <p className="text-sm text-muted-foreground">
                  {match.team2.players.map(p => p.eloRating).join(' / ')} ELO
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Previous games */}
              <div className="flex gap-1">
                {match.team2.score.map((score, i) => (
                  <span 
                    key={i} 
                    className={`w-6 h-6 flex items-center justify-center text-xs rounded ${
                      score > match.team1.score[i] 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {score}
                  </span>
                ))}
              </div>
              {/* Current game score */}
              {match.status === 'in_progress' && (
                <span className="w-14 h-14 flex items-center justify-center text-2xl font-bold bg-primary text-primary-foreground rounded">
                  {match.team2.currentGameScore}
                </span>
              )}
              {/* Games won */}
              <span className="w-8 h-8 flex items-center justify-center text-sm font-bold border-2 rounded">
                {team2TotalGames}
              </span>
            </div>
          </div>
        </div>

        {/* Game indicator */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t">
          <span className="text-xs text-muted-foreground">
            Game {match.currentGame} of {match.totalGames}
          </span>
          <Link href={`/live/${match.id}`}>
            <Button variant="ghost" size="sm">
              <Eye className="mr-1 h-4 w-4" />
              Watch
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

function CompletedMatchCard({ match }: { match: LiveMatch }) {
  const team1Names = match.team1.players.map(p => `${p.firstName} ${p.lastName.charAt(0)}.`).join(' & ')
  const team2Names = match.team2.players.map(p => `${p.firstName} ${p.lastName.charAt(0)}.`).join(' & ')
  
  const team1Wins = match.team1.score.filter((s, i) => s > match.team2.score[i]).length
  const team2Wins = match.team2.score.filter((s, i) => s > match.team1.score[i]).length

  return (
    <Card>
      <CardContent className="py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{match.court.name}</Badge>
            <Badge variant="outline">{matchTypeLabels[match.matchType]}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            {match.completedAt?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        <div className="space-y-2">
          <div className={`flex items-center justify-between p-2 rounded ${match.winner === 1 ? 'bg-green-50 dark:bg-green-950' : ''}`}>
            <div className="flex items-center gap-2">
              {match.winner === 1 && <Trophy className="h-4 w-4 text-yellow-500" />}
              <span className={match.winner === 1 ? 'font-semibold' : ''}>{team1Names}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {match.team1.score.join(' - ')}
              </span>
              <span className="font-bold">{team1Wins}</span>
            </div>
          </div>
          <div className={`flex items-center justify-between p-2 rounded ${match.winner === 2 ? 'bg-green-50 dark:bg-green-950' : ''}`}>
            <div className="flex items-center gap-2">
              {match.winner === 2 && <Trophy className="h-4 w-4 text-yellow-500" />}
              <span className={match.winner === 2 ? 'font-semibold' : ''}>{team2Names}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {match.team2.score.join(' - ')}
              </span>
              <span className="font-bold">{team2Wins}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function LivePageContent() {
  const searchParams = useSearchParams()
  const courtFilter = searchParams.get('court')
  
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([])
  const [recentMatches, setRecentMatches] = useState<LiveMatch[]>([])
  const [filter, setFilter] = useState<string>('all')
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize on client-side only to prevent hydration mismatch
  useEffect(() => {
    setLastUpdate(new Date())
    setIsHydrated(true)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    if (!isHydrated) return
    
    const interval = setInterval(() => {
      setLastUpdate(new Date())
      // In production: WebSocket or Supabase realtime
    }, 5000)

    return () => clearInterval(interval)
  }, [isHydrated])

  const filteredMatches = filter === 'all' 
    ? liveMatches 
    : liveMatches.filter(m => m.matchType === filter)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-bold tracking-tight">Live Matches</h1>
            <Badge className="bg-red-500 animate-pulse">
              <Activity className="mr-1 h-3 w-3" />
              {liveMatches.length} Live
            </Badge>
          </div>
          <p className="text-base text-muted-foreground">
            Watch real-time scores from ongoing matches
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            Updated: {lastUpdate ? lastUpdate.toLocaleTimeString() : 'Loading...'}
          </span>
          <Button variant="outline" size="sm" onClick={() => setLastUpdate(new Date())}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900 flex items-center justify-center">
                <Activity className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">{liveMatches.length}</p>
                <p className="text-sm text-muted-foreground">Matches in Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {liveMatches.reduce((acc, m) => acc + m.team1.players.length + m.team2.players.length, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Players Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <Eye className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-muted-foreground">Spectators</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">{recentMatches.length}</p>
                <p className="text-sm text-muted-foreground">Completed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="live" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <TabsList>
            <TabsTrigger value="live" className="gap-2">
              <Activity className="h-4 w-4" />
              Live
              <Badge variant="secondary" className="ml-1">{liveMatches.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>
          
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="singles">Singles</SelectItem>
              <SelectItem value="doubles">Doubles</SelectItem>
              <SelectItem value="mixed_doubles">Mixed Doubles</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="live" className="space-y-4">
          {filteredMatches.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredMatches.map((match, index) => (
                <LiveMatchCard key={match.id} match={match} featured={index === 0} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Play className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No live matches</p>
                <p className="text-muted-foreground mb-4">
                  Check back soon or join the queue to start playing!
                </p>
                <Link href="/queue">
                  <Button>
                    <Zap className="mr-2 h-4 w-4" />
                    Join Queue
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          {recentMatches.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recentMatches.map((match) => (
                <CompletedMatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Trophy className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">No completed matches today</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Court Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Court Overview</CardTitle>
          <CardDescription>Real-time status of all courts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((courtNum) => {
              const match = liveMatches.find(m => m.court.courtNumber === courtNum)
              const isOccupied = !!match
              
              return (
                <div 
                  key={courtNum}
                  className={`p-4 rounded-lg border-2 text-center ${
                    isOccupied 
                      ? 'border-red-500 bg-red-50 dark:bg-red-950' 
                      : 'border-green-500 bg-green-50 dark:bg-green-950'
                  }`}
                >
                  <p className="font-semibold mb-1">Court {courtNum}</p>
                  {isOccupied ? (
                    <>
                      <Badge variant="destructive" className="mb-2">In Use</Badge>
                      <p className="text-xs text-muted-foreground">
                        {match.team1.currentGameScore} - {match.team2.currentGameScore}
                      </p>
                    </>
                  ) : (
                    <Badge className="bg-green-500">Available</Badge>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function LivePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <LivePageContent />
    </Suspense>
  )
}
