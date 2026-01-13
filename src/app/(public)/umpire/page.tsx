'use client'

import { useState, useEffect, useCallback } from 'react'
import { Play, Pause, RotateCcw, Plus, Minus, Wifi, WifiOff, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface GameScore {
  team1: number
  team2: number
}

type ScoringType = 'standard' | 'custom'

interface MatchState {
  team1Name: string
  team2Name: string
  games: GameScore[]
  currentGame: number
  isMatchOver: boolean
  winner: 'team1' | 'team2' | null
  matchType: 'singles' | 'doubles'
  servingTeam: 'team1' | 'team2'
  courtNumber: number
  bestOf: 1 | 3
  scoringType: ScoringType
  customPointLimit: number | null
  customChangeSidesAt: number | null
}

const initialMatchState: MatchState = {
  team1Name: 'Player 1',
  team2Name: 'Player 2',
  games: [{ team1: 0, team2: 0 }],
  currentGame: 0,
  isMatchOver: false,
  winner: null,
  matchType: 'singles',
  servingTeam: 'team1',
  courtNumber: 1,
  bestOf: 3,
  scoringType: 'standard',
  customPointLimit: null,
  customChangeSidesAt: null,
}

export default function UmpirePage() {
  const { user, isLoading } = useAuth()
  const supabase = createClient()

  const [match, setMatch] = useState<MatchState>(initialMatchState)
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const [broadcastId, setBroadcastId] = useState<string | null>(null)
  const [showSetup, setShowSetup] = useState(true)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [broadcastError, setBroadcastError] = useState<string | null>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getPointLimit = () => {
    if (match.scoringType === 'custom' && match.customPointLimit) {
      return match.customPointLimit
    }
    return 21
  }

  useEffect(() => {
    if (!isBroadcasting || !broadcastId) return

    const syncToDatabase = async () => {
      try {
        await (supabase.from('live_matches') as any)
          .update({
            team1_name: match.team1Name,
            team2_name: match.team2Name,
            team1_score: match.games[match.currentGame].team1,
            team2_score: match.games[match.currentGame].team2,
            current_game: match.currentGame + 1,
            games_team1: match.games.filter((g, i) => i < match.currentGame && g.team1 > g.team2).length,
            games_team2: match.games.filter((g, i) => i < match.currentGame && g.team2 > g.team1).length,
            serving_team: match.servingTeam,
            is_match_over: match.isMatchOver,
            winner: match.winner,
            elapsed_seconds: elapsedTime,
            updated_at: new Date().toISOString(),
          })
          .eq('id', broadcastId)
      } catch (error) {
        console.error('Error syncing broadcast:', error)
      }
    }

    syncToDatabase()
  }, [match, isBroadcasting, broadcastId, elapsedTime])

  const addPoint = useCallback((team: 'team1' | 'team2') => {
    if (match.isMatchOver) return

    setMatch((prev) => {
      const newGames = [...prev.games]
      const currentGame = newGames[prev.currentGame]
      const pointLimit = prev.scoringType === 'custom' && prev.customPointLimit ? prev.customPointLimit : 21
      
      if (team === 'team1') {
        currentGame.team1 += 1
      } else {
        currentGame.team2 += 1
      }

      const team1Score = currentGame.team1
      const team2Score = currentGame.team2

      // Check for game over: normal case or deuce (win by 2 when near limit)
      const isGameOver = 
        (team1Score >= pointLimit && team1Score - team2Score >= 2) ||
        (team2Score >= pointLimit && team2Score - team1Score >= 2)

      if (isGameOver) {
        const gameWinner = team1Score > team2Score ? 'team1' : 'team2'
        const gamesWonTeam1 = newGames.filter((g, i) => i <= prev.currentGame && g.team1 > g.team2).length
        const gamesWonTeam2 = newGames.filter((g, i) => i <= prev.currentGame && g.team2 > g.team1).length

        const gamesNeeded = Math.ceil(prev.bestOf / 2)

        if (gamesWonTeam1 === gamesNeeded) {
          setIsTimerRunning(false)
          return { ...prev, games: newGames, isMatchOver: true, winner: 'team1' }
        } else if (gamesWonTeam2 === gamesNeeded) {
          setIsTimerRunning(false)
          return { ...prev, games: newGames, isMatchOver: true, winner: 'team2' }
        } else {
          newGames.push({ team1: 0, team2: 0 })
          return { ...prev, games: newGames, currentGame: prev.currentGame + 1, servingTeam: gameWinner }
        }
      }

      const totalPoints = team1Score + team2Score
      const newServingTeam = totalPoints % 2 === 0 ? prev.servingTeam : (prev.servingTeam === 'team1' ? 'team2' : 'team1')

      return { ...prev, games: newGames, servingTeam: newServingTeam }
    })
  }, [match.isMatchOver])

  const subtractPoint = useCallback((team: 'team1' | 'team2') => {
    setMatch((prev) => {
      const newGames = [...prev.games]
      const currentGame = newGames[prev.currentGame]
      
      if (team === 'team1' && currentGame.team1 > 0) {
        currentGame.team1 -= 1
      } else if (team === 'team2' && currentGame.team2 > 0) {
        currentGame.team2 -= 1
      }

      return { ...prev, games: newGames }
    })
  }, [])

  const startMatch = () => {
    setShowSetup(false)
    setIsTimerRunning(true)
  }

  const resetMatch = () => {
    setMatch(initialMatchState)
    setShowSetup(true)
    setElapsedTime(0)
    setIsTimerRunning(false)
    setIsBroadcasting(false)
    setBroadcastId(null)
    setBroadcastError(null)
  }

  const toggleBroadcast = async () => {
    if (isBroadcasting && broadcastId) {
      try {
        await (supabase.from('live_matches') as any)
          .update({ is_live: false })
          .eq('id', broadcastId)
        
        setIsBroadcasting(false)
        setBroadcastId(null)
        setBroadcastError(null)
      } catch (error) {
        console.error('Error stopping broadcast:', error)
      }
    } else {
      if (!user) {
        setBroadcastError('Please log in to broadcast')
        return
      }

      try {
        const { data, error } = await (supabase.from('live_matches') as any)
          .insert({
            umpire_id: user.id,
            court_id: null,
            court_number: match.courtNumber,
            match_type: match.matchType,
            team1_name: match.team1Name,
            team2_name: match.team2Name,
            team1_score: 0,
            team2_score: 0,
            current_game: 1,
            games_team1: 0,
            games_team2: 0,
            serving_team: match.servingTeam,
            is_live: true,
            is_match_over: false,
          })
          .select()

        if (error) throw error
        if (data && data.length > 0) {
          setIsBroadcasting(true)
          setBroadcastId(data[0].id)
          setBroadcastError(null)
        }
      } catch (error) {
        console.error('Error starting broadcast:', error)
        setBroadcastError('Failed to start broadcast')
      }
    }
  }

  const currentGame = match.games[match.currentGame]
  const gamesWonTeam1 = match.games.filter((g, i) => i < match.currentGame && g.team1 > g.team2).length
  const gamesWonTeam2 = match.games.filter((g, i) => i < match.currentGame && g.team2 > g.team1).length
  const pointLimit = getPointLimit()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-volt-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="w-full">
      <main className="flex-1 py-4 md:py-6">
        <div className="container max-w-4xl mx-auto px-3 md:px-4">
          <h1 className="text-2xl md:text-4xl font-display font-bold text-white mb-2">UMPIRE</h1>
          <p className="text-white/60 mb-6 text-sm md:text-lg">Professional badminton scoring with live updates</p>

          {showSetup ? (
            <div className="max-w-2xl">
              <Card className="border-court-500/20 bg-navy-900/40">
                <CardContent className="p-4 md:p-8">
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8">New Match</h2>

                  <div className="space-y-4 md:space-y-6">
                    <div className="grid md:grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <Label htmlFor="team1" className="text-white mb-2 block text-sm md:text-base">Player 1</Label>
                        <Input 
                          id="team1"
                          value={match.team1Name}
                          onChange={(e) => setMatch({ ...match, team1Name: e.target.value })}
                          placeholder="Enter player name"
                          className="input-pro text-sm md:text-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="team2" className="text-white mb-2 block text-sm md:text-base">Player 2</Label>
                        <Input 
                          id="team2"
                          value={match.team2Name}
                          onChange={(e) => setMatch({ ...match, team2Name: e.target.value })}
                          placeholder="Enter player name"
                          className="input-pro text-sm md:text-lg"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <Label className="text-white mb-2 block text-sm md:text-base">Court</Label>
                        <Select value={match.courtNumber.toString()} onValueChange={(v) => setMatch({ ...match, courtNumber: parseInt(v) })}>
                          <SelectTrigger className="input-pro text-sm md:text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <SelectItem key={n} value={n.toString()}>Court {n}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white mb-2 block text-sm md:text-base">Match Format</Label>
                        <Select value={match.matchType} onValueChange={(v) => setMatch({ ...match, matchType: v as 'singles' | 'doubles' })}>
                          <SelectTrigger className="input-pro text-sm md:text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="singles">Singles</SelectItem>
                            <SelectItem value="doubles">Doubles</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-white mb-3 block text-sm md:text-base">Best Of</Label>
                      <div className="flex gap-2 flex-wrap">
                        {[1, 3].map((num) => (
                          <button key={num} onClick={() => setMatch({ ...match, bestOf: num as 1 | 3 })} className={`py-2 px-3 md:py-3 md:px-4 rounded-lg font-semibold text-xs md:text-sm transition-all ${match.bestOf === num ? 'bg-volt-400 text-navy-900' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                            BEST OF-{num}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-white mb-3 block text-sm md:text-base">Scoring Type</Label>
                      <div className="flex gap-2 flex-wrap">
                        <button onClick={() => setMatch({ ...match, scoringType: 'standard' })} className={`py-2 px-3 md:py-3 md:px-4 rounded-lg font-semibold text-xs md:text-sm transition-all ${match.scoringType === 'standard' ? 'bg-cyan-400 text-navy-900' : 'bg-navy-800 text-white/70 hover:bg-navy-700'}`}>Standard (21)</button>
                        <button onClick={() => setMatch({ ...match, scoringType: 'custom', customPointLimit: match.bestOf === 1 ? 31 : 15, customChangeSidesAt: match.bestOf === 1 ? 16 : null })} className={`py-2 px-3 md:py-3 md:px-4 rounded-lg font-semibold text-xs md:text-sm transition-all ${match.scoringType === 'custom' ? 'bg-cyan-400 text-navy-900' : 'bg-navy-800 text-white/70 hover:bg-navy-700'}`}>Custom</button>
                      </div>
                      {match.scoringType === 'custom' && (
                        <div className="mt-3 p-3 rounded-lg bg-navy-800/50 border border-court-500/20">
                          <Label className="text-white mb-2 block text-xs md:text-sm">Points Per Set: {match.customPointLimit}</Label>
                          <Input type="number" min="11" max="31" value={match.customPointLimit || 15} onChange={(e) => setMatch({ ...match, customPointLimit: parseInt(e.target.value) })} className="input-pro text-sm" />
                        </div>
                      )}
                    </div>

                    {!user && (
                      <div className="p-3 md:p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 text-xs md:text-sm text-blue-400">Sign in to broadcast your match live</div>
                    )}

                    <Button onClick={startMatch} className="w-full bg-volt-400 hover:bg-volt-500 text-navy-900 font-bold text-base md:text-lg py-5 md:py-6 rounded-lg">
                      <Play className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                      START MATCH
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center justify-between bg-navy-800/50 p-3 md:p-4 rounded-lg border border-court-500/10 flex-wrap gap-3">
                <div className="flex items-center gap-2 text-xs md:text-sm">
                  <div className={`flex items-center gap-2 px-2 md:px-3 py-1 md:py-2 rounded-lg ${isBroadcasting ? 'bg-volt-400/20 text-volt-400' : 'bg-white/10 text-white/60'}`}>
                    {isBroadcasting ? (<><Wifi className="h-3 w-3 md:h-4 md:w-4 animate-pulse" /><span className="font-medium">LIVE</span></>) : (<><WifiOff className="h-3 w-3 md:h-4 md:w-4" /><span className="font-medium">Local</span></>)}
                  </div>
                  {broadcastError && (<div className="flex items-center gap-1 text-red-400"><AlertCircle className="h-3 w-3" /><span className="text-[10px] md:text-xs">{broadcastError}</span></div>)}
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                  <div className="font-mono text-white text-sm md:text-lg font-bold">{formatTime(elapsedTime)}</div>
                  <Button variant="ghost" size="sm" onClick={() => setIsTimerRunning(!isTimerRunning)} className="text-white hover:bg-white/10 h-8 w-8 md:h-9 md:w-9 p-0">
                    {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </div>

                <Switch checked={isBroadcasting} onCheckedChange={toggleBroadcast} disabled={!user && !isBroadcasting} />
              </div>

              <div className="grid grid-cols-4 gap-2 md:gap-3 text-center">
                <div className="bg-navy-800/50 p-2 md:p-3 rounded-lg border border-court-500/10">
                  <p className="text-white/50 text-[10px] md:text-xs mb-1">GAME</p>
                  <p className="text-white font-bold text-sm md:text-lg">{match.currentGame + 1}</p>
                </div>
                <div className="bg-navy-800/50 p-2 md:p-3 rounded-lg border border-court-500/10">
                  <p className="text-white/50 text-[10px] md:text-xs mb-1">COURT</p>
                  <p className="text-white font-bold text-sm md:text-lg">{match.courtNumber}</p>
                </div>
                <div className="bg-navy-800/50 p-2 md:p-3 rounded-lg border border-court-500/10">
                  <p className="text-white/50 text-[10px] md:text-xs mb-1">TO WIN</p>
                  <p className="text-white font-bold text-sm md:text-lg">{pointLimit}</p>
                </div>
                <div className="bg-navy-800/50 p-2 md:p-3 rounded-lg border border-court-500/10">
                  <p className="text-white/50 text-[10px] md:text-xs mb-1">FORMAT</p>
                  <p className="text-white font-bold text-sm md:text-lg uppercase">{match.matchType[0]}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div className="text-center">
                  <p className="text-white/60 text-xs md:text-sm mb-2">Games</p>
                  <p className="text-4xl md:text-5xl font-bold text-volt-400">{gamesWonTeam1}</p>
                </div>
                <div className="text-center flex items-center justify-center">
                  <p className="text-white/40 text-[10px] md:text-xs font-mono">BEST OF {match.bestOf}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-xs md:text-sm mb-2">Games</p>
                  <p className="text-4xl md:text-5xl font-bold text-cyan-400">{gamesWonTeam2}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3 md:gap-6">
                <div className={`rounded-lg p-4 md:p-6 border-2 transition-all ${match.servingTeam === 'team1' ? 'bg-volt-400/10 border-volt-400' : 'bg-navy-800/30 border-navy-700'}`}>
                  <div className="text-center mb-4 md:mb-8">
                    <h2 className="text-base md:text-2xl font-bold text-white mb-2 truncate">{match.team1Name}</h2>
                    {match.servingTeam === 'team1' && (<div className="inline-block px-2 md:px-3 py-1 rounded-full bg-volt-400/20 border border-volt-400 text-volt-400 text-[10px] md:text-xs font-bold">SERVING</div>)}
                  </div>
                  <div className="text-center mb-4 md:mb-8">
                    <p className="text-6xl md:text-9xl font-bold text-volt-400 leading-none">{currentGame.team1}</p>
                  </div>
                  <div className="flex gap-2 md:gap-3 justify-center">
                    <Button onClick={() => addPoint('team1')} disabled={match.isMatchOver} className="flex-1 bg-volt-400 hover:bg-volt-500 text-navy-900 font-bold h-12 md:h-16 text-lg md:text-xl rounded-lg">
                      <Plus className="h-4 w-4 md:h-6 md:w-6 mr-2" />
                      POINT
                    </Button>
                    <Button onClick={() => subtractPoint('team1')} disabled={match.isMatchOver} variant="outline" className="flex-1 border-volt-400/30 text-volt-400 hover:bg-volt-400/10 font-bold h-12 md:h-16 text-base md:text-xl rounded-lg">
                      <Minus className="h-4 w-4 md:h-6 md:w-6" />
                    </Button>
                  </div>
                </div>

                <div className={`rounded-lg p-4 md:p-6 border-2 transition-all ${match.servingTeam === 'team2' ? 'bg-cyan-400/10 border-cyan-400' : 'bg-navy-800/30 border-navy-700'}`}>
                  <div className="text-center mb-4 md:mb-8">
                    <h2 className="text-base md:text-2xl font-bold text-white mb-2 truncate">{match.team2Name}</h2>
                    {match.servingTeam === 'team2' && (<div className="inline-block px-2 md:px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-400 text-cyan-400 text-[10px] md:text-xs font-bold">SERVING</div>)}
                  </div>
                  <div className="text-center mb-4 md:mb-8">
                    <p className="text-6xl md:text-9xl font-bold text-cyan-400 leading-none">{currentGame.team2}</p>
                  </div>
                  <div className="flex gap-2 md:gap-3 justify-center">
                    <Button onClick={() => addPoint('team2')} disabled={match.isMatchOver} className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-navy-900 font-bold h-12 md:h-16 text-lg md:text-xl rounded-lg">
                      <Plus className="h-4 w-4 md:h-6 md:w-6 mr-2" />
                      POINT
                    </Button>
                    <Button onClick={() => subtractPoint('team2')} disabled={match.isMatchOver} variant="outline" className="flex-1 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 font-bold h-12 md:h-16 text-base md:text-xl rounded-lg">
                      <Minus className="h-4 w-4 md:h-6 md:w-6" />
                    </Button>
                  </div>
                </div>
              </div>

              {match.isMatchOver && (
                <div className="text-center p-6 md:p-8 rounded-lg bg-volt-400/10 border border-volt-400/30">
                  <h3 className="text-2xl md:text-3xl font-bold text-volt-400 mb-2">{match.winner === 'team1' ? match.team1Name : match.team2Name} Wins!</h3>
                  <p className="text-white/60 mb-4 md:mb-6 text-sm md:text-base">Match completed</p>
                  <Button onClick={resetMatch} className="bg-volt-400 hover:bg-volt-500 text-navy-900 font-bold px-6 md:px-8 py-2 rounded-lg text-sm md:text-base">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    New Match
                  </Button>
                </div>
              )}

              {!match.isMatchOver && (
                <Button onClick={resetMatch} variant="outline" className="w-full border-court-500/20 text-white/60 hover:bg-white/10 rounded-lg text-sm md:text-base">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  New Match
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}