'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Radio, Wifi, Trophy, Timer, Users, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { createClient } from '@/lib/supabase/client'

interface LiveMatch {
  id: string
  court_number: number
  match_type: 'singles' | 'doubles'
  team1_name: string
  team2_name: string
  team1_score: number
  team2_score: number
  current_game: number
  games_team1: number
  games_team2: number
  serving_team: 'team1' | 'team2'
  is_live: boolean
  is_match_over: boolean
  winner: 'team1' | 'team2' | null
  elapsed_seconds: number
  created_at: string
}

export default function LiveFeedPage() {
  const [matches, setMatches] = useState<LiveMatch[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    async function fetchLiveMatches() {
      try {
        const { data, error } = await supabase
          .from('live_matches')
          .select('*')
          .eq('is_live', true)
          .order('created_at', { ascending: false })

        if (error) throw error
        setMatches(data || [])
      } catch (error) {
        console.error('Error fetching live matches:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLiveMatches()

    // Subscribe to realtime updates
    const subscription = supabase
      .channel('live-matches')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'live_matches' }, () => {
        fetchLiveMatches()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-red-500/20 text-red-400 border-red-500/30">
              <Radio className="h-3 w-3 mr-1 animate-pulse" />
              Live Feed
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Live <span className="text-volt-400">Matches</span>
            </h1>
            <p className="text-muted-foreground">
              Watch real-time scores from ongoing matches
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto text-volt-400 mb-4" />
              <p className="text-muted-foreground">Loading live matches...</p>
            </div>
          ) : matches.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Wifi className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-medium mb-2">No Live Matches</h3>
                <p className="text-muted-foreground mb-6">
                  There are no matches being broadcast right now.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button variant="outline" asChild>
                    <Link href="/courts">View Courts</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/umpire">Start Scoring</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {matches.map((match) => (
                <Card 
                  key={match.id}
                  className={`overflow-hidden ${match.is_match_over ? 'border-volt-400/50' : 'border-red-400/50'}`}
                >
                  {/* Match Header */}
                  <div className={`px-4 py-2 flex items-center justify-between ${
                    match.is_match_over ? 'bg-volt-400/10' : 'bg-red-400/10'
                  }`}>
                    <div className="flex items-center gap-2">
                      {!match.is_match_over && (
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      )}
                      <span className="text-sm font-medium">
                        Court {match.court_number}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {match.match_type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Timer className="h-3 w-3" />
                      {formatTime(match.elapsed_seconds)}
                    </div>
                  </div>

                  <CardContent className="p-6">
                    {/* Scoreboard */}
                    <div className="grid grid-cols-3 gap-4 items-center">
                      {/* Team 1 */}
                      <div className={`text-center ${match.serving_team === 'team1' ? 'relative' : ''}`}>
                        {match.serving_team === 'team1' && !match.is_match_over && (
                          <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-volt-400 text-arena-abyss text-[10px]">
                            Serve
                          </Badge>
                        )}
                        <p className="text-sm text-muted-foreground truncate mb-1">{match.team1_name}</p>
                        <p className="text-5xl md:text-6xl font-bold text-volt-400">{match.team1_score}</p>
                        <p className="text-xs text-muted-foreground mt-1">Games: {match.games_team1}</p>
                      </div>

                      {/* VS / Game Info */}
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground mb-1">Game {match.current_game}</p>
                        <p className="text-2xl font-bold text-muted-foreground">vs</p>
                        {match.is_match_over && (
                          <Badge className="mt-2 bg-volt-400/20 text-volt-400 border-volt-400/30">
                            <Trophy className="h-3 w-3 mr-1" />
                            Final
                          </Badge>
                        )}
                      </div>

                      {/* Team 2 */}
                      <div className={`text-center ${match.serving_team === 'team2' ? 'relative' : ''}`}>
                        {match.serving_team === 'team2' && !match.is_match_over && (
                          <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-400 text-arena-abyss text-[10px]">
                            Serve
                          </Badge>
                        )}
                        <p className="text-sm text-muted-foreground truncate mb-1">{match.team2_name}</p>
                        <p className="text-5xl md:text-6xl font-bold text-cyan-400">{match.team2_score}</p>
                        <p className="text-xs text-muted-foreground mt-1">Games: {match.games_team2}</p>
                      </div>
                    </div>

                    {/* Winner Banner */}
                    {match.is_match_over && match.winner && (
                      <div className="mt-6 p-4 rounded-lg bg-volt-400/10 border border-volt-400/30 text-center">
                        <Trophy className="h-6 w-6 mx-auto text-volt-400 mb-2" />
                        <p className="text-lg font-semibold">
                          {match.winner === 'team1' ? match.team1_name : match.team2_name} wins!
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {match.games_team1 + (match.team1_score > match.team2_score ? 1 : 0)} - {match.games_team2 + (match.team2_score > match.team1_score ? 1 : 0)}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Info Card */}
          <Card className="mt-8 bg-white/5 border-white/10">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-volt-400/10">
                  <Radio className="h-5 w-5 text-volt-400" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Want to score a match?</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Use our digital umpire to track scores and broadcast live to this feed.
                  </p>
                  <Button size="sm" asChild>
                    <Link href="/umpire">
                      <Users className="mr-2 h-4 w-4" />
                      Open Umpire
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
