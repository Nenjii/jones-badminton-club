'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Trophy, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  MoreHorizontal,
  ThumbsUp,
  ThumbsDown,
  Shield,
  Loader2,
  TrendingUp,
  TrendingDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'

interface MatchRecord {
  id: string
  match_type: 'singles' | 'doubles'
  winner_id: string
  loser_id: string
  winner_name: string
  loser_name: string
  winner_score_g1: number
  loser_score_g1: number
  winner_score_g2: number
  loser_score_g2: number
  winner_score_g3: number | null
  loser_score_g3: number | null
  winner_elo_before: number
  loser_elo_before: number
  elo_change: number
  verification_status: 'pending' | 'verified' | 'disputed' | 'rejected' | 'auto_verified'
  verified_by: string | null
  played_at: string
  created_at: string
}

const statusConfig = {
  pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: Clock, label: 'Pending' },
  verified: { color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: CheckCircle, label: 'Verified' },
  disputed: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: AlertTriangle, label: 'Disputed' },
  rejected: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: XCircle, label: 'Rejected' },
  auto_verified: { color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', icon: Shield, label: 'Auto-Verified' },
}

export default function MatchHistoryPage() {
  const { user } = useAuth()
  const supabase = createClient()
  
  const [matches, setMatches] = useState<MatchRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState<MatchRecord | null>(null)
  const [showVerifyDialog, setShowVerifyDialog] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchMatches()
  }, [user])

  async function fetchMatches() {
    try {
      setLoading(true)
      
      // Fetch matches where user is winner or loser
      let query = supabase
        .from('match_records')
        .select('*')
        .order('played_at', { ascending: false })
        .limit(50)

      if (user) {
        query = query.or(`winner_id.eq.${user.id},loser_id.eq.${user.id}`)
      }

      const { data, error } = await query

      if (error) throw error
      setMatches(data || [])
    } catch (err) {
      console.error('Error fetching matches:', err)
    } finally {
      setLoading(false)
    }
  }

  async function verifyMatch(matchId: string, approve: boolean) {
    if (!user) return
    
    try {
      setIsSubmitting(true)
      
      const newStatus = approve ? 'verified' : 'disputed'
      
      const { error } = await (supabase
        .from('match_records') as any)
        .update({
          verification_status: newStatus,
          verified_by: user.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', matchId)

      if (error) throw error

      // If verified, apply ELO changes
      if (approve && selectedMatch) {
        // Update winner ELO
        await (supabase
          .from('profiles') as any)
          .update({ 
            elo_rating: selectedMatch.winner_elo_before + selectedMatch.elo_change,
            updated_at: new Date().toISOString(),
          })
          .eq('id', selectedMatch.winner_id)

        // Update loser ELO
        await (supabase
          .from('profiles') as any)
          .update({ 
            elo_rating: selectedMatch.loser_elo_before - selectedMatch.elo_change,
            updated_at: new Date().toISOString(),
          })
          .eq('id', selectedMatch.loser_id)
      }

      await fetchMatches()
      setShowVerifyDialog(false)
      setSelectedMatch(null)
    } catch (err) {
      console.error('Error verifying match:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatScore = (match: MatchRecord) => {
    const games = [
      `${match.winner_score_g1}-${match.loser_score_g1}`,
      `${match.winner_score_g2}-${match.loser_score_g2}`,
    ]
    if (match.winner_score_g3 !== null && match.loser_score_g3 !== null) {
      games.push(`${match.winner_score_g3}-${match.loser_score_g3}`)
    }
    return games.join(', ')
  }

  const canVerify = (match: MatchRecord) => {
    if (!user) return false
    if (match.verification_status !== 'pending') return false
    // Loser can verify the match
    return match.loser_id === user.id
  }

  const pendingCount = matches.filter(m => m.verification_status === 'pending' && canVerify(m)).length

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container max-w-5xl mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Match <span className="text-volt-400">History</span>
              </h1>
              <p className="text-muted-foreground">
                View and verify your match results
              </p>
            </div>
            {pendingCount > 0 && (
              <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 w-fit">
                <Clock className="h-3 w-3 mr-1" />
                {pendingCount} pending verification
              </Badge>
            )}
          </div>

          {/* Info Card */}
          <Card className="mb-6 bg-volt-400/5 border-volt-400/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-volt-400 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">ELO Anti-Cheat System</p>
                  <p className="text-xs text-muted-foreground">
                    Match results are set to "pending" until verified by the losing player or a club officer. 
                    This prevents fraudulent ELO manipulation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Match Table */}
          <Card>
            <CardHeader>
              <CardTitle>Your Matches</CardTitle>
              <CardDescription>Recent match results and verification status</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-[300px] flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-volt-400" />
                </div>
              ) : !user ? (
                <div className="h-[300px] flex items-center justify-center">
                  <div className="text-center">
                    <Trophy className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                    <p className="text-muted-foreground mb-4">Login to view your match history</p>
                    <Button asChild>
                      <Link href="/login?redirect=/matches">Login</Link>
                    </Button>
                  </div>
                </div>
              ) : matches.length === 0 ? (
                <div className="h-[300px] flex items-center justify-center">
                  <div className="text-center">
                    <Trophy className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                    <p className="text-muted-foreground">No matches recorded yet</p>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Players</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>ELO</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {matches.map((match) => {
                        const isWinner = match.winner_id === user?.id
                        const StatusIcon = statusConfig[match.verification_status].icon
                        
                        return (
                          <TableRow key={match.id}>
                            <TableCell className="text-sm text-muted-foreground">
                              {new Date(match.played_at).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {match.match_type}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col gap-1">
                                <span className={`text-sm ${isWinner ? 'text-volt-400 font-medium' : ''}`}>
                                  {match.winner_name} {isWinner && '(You)'}
                                </span>
                                <span className={`text-sm ${!isWinner ? 'text-cyan-400 font-medium' : 'text-muted-foreground'}`}>
                                  {match.loser_name} {!isWinner && '(You)'}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-mono text-sm">{formatScore(match)}</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                {isWinner ? (
                                  <TrendingUp className="h-3 w-3 text-green-400" />
                                ) : (
                                  <TrendingDown className="h-3 w-3 text-red-400" />
                                )}
                                <span className={`text-sm font-mono ${isWinner ? 'text-green-400' : 'text-red-400'}`}>
                                  {isWinner ? '+' : '-'}{match.elo_change}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={statusConfig[match.verification_status].color}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {statusConfig[match.verification_status].label}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {canVerify(match) && (
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => {
                                      setSelectedMatch(match)
                                      setShowVerifyDialog(true)
                                    }}>
                                      <CheckCircle className="mr-2 h-4 w-4" />
                                      Verify Result
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              )}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />

      {/* Verification Dialog */}
      <Dialog open={showVerifyDialog} onOpenChange={setShowVerifyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Match Result</DialogTitle>
            <DialogDescription>
              Please confirm that this match result is accurate. Your verification prevents ELO manipulation.
            </DialogDescription>
          </DialogHeader>
          
          {selectedMatch && (
            <div className="py-4 space-y-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-muted-foreground">Winner</span>
                  <Badge className="bg-volt-400/20 text-volt-400">+{selectedMatch.elo_change} ELO</Badge>
                </div>
                <p className="font-medium text-lg">{selectedMatch.winner_name}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-muted-foreground">Loser (You)</span>
                  <Badge className="bg-red-400/20 text-red-400">-{selectedMatch.elo_change} ELO</Badge>
                </div>
                <p className="font-medium text-lg">{selectedMatch.loser_name}</p>
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">Score</p>
                <p className="text-xl font-mono">{formatScore(selectedMatch)}</p>
              </div>
            </div>
          )}

          <DialogFooter className="flex gap-2">
            <Button 
              variant="destructive" 
              onClick={() => selectedMatch && verifyMatch(selectedMatch.id, false)}
              disabled={isSubmitting}
              className="flex-1"
            >
              <ThumbsDown className="mr-2 h-4 w-4" />
              Dispute
            </Button>
            <Button 
              onClick={() => selectedMatch && verifyMatch(selectedMatch.id, true)}
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ThumbsUp className="mr-2 h-4 w-4" />
              )}
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
