'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowRight,
  Bell,
  ChevronRight,
  Clock,
  LogOut,
  MapPin,
  Play,
  RefreshCw,
  Users,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { toast } from 'sonner'
import { useAuth } from '@/components/providers/auth-provider'
import type { QueueEntry, QueueStats, Court } from '@/types/queue'

const statusColors: Record<string, string> = {
  waiting: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  called: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  playing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
}

const courtStatusColors: Record<string, string> = {
  available: 'bg-green-500',
  occupied: 'bg-red-500',
  maintenance: 'bg-gray-500',
  reserved: 'bg-yellow-500',
}

export default function QueuePage() {
  const { user } = useAuth()
  const [queueStats, setQueueStats] = useState<QueueStats>({
    totalInQueue: 0,
    averageWaitTime: 0,
    courtsAvailable: 0,
    courtsInUse: 0,
    estimatedWaitForNew: 0,
  })
  const [courts, setCourts] = useState<Court[]>([])
  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>([])
  const [userQueueEntry, setUserQueueEntry] = useState<QueueEntry | null>(null)
  const [showJoinDialog, setShowJoinDialog] = useState(false)
  const [showLeaveDialog, setShowLeaveDialog] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)
  const [joinForm, setJoinForm] = useState({
    partySize: '2',
    preferredCourtType: 'any' as 'any' | 'singles' | 'doubles',
  })
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize on client-side only to prevent hydration mismatch
  useEffect(() => {
    setLastRefresh(new Date())
    setIsHydrated(true)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    if (!isHydrated) return
    
    const interval = setInterval(() => {
      setLastRefresh(new Date())
      // In production, this would be a WebSocket or Supabase realtime subscription
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [isHydrated])

  const handleJoinQueue = async () => {
    setIsJoining(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    const newEntry: QueueEntry = {
      id: 'new-entry',
      courtId: null,
      userId: user?.id || 'current-user',
      position: queueEntries.length + 1,
      status: 'waiting',
      partySize: parseInt(joinForm.partySize),
      preferredCourtType: joinForm.preferredCourtType,
      estimatedWaitTime: queueStats.estimatedWaitForNew,
      calledAt: null,
      startedAt: null,
      completedAt: null,
      createdAt: new Date(),
      user: {
        id: user?.id || 'current-user',
        firstName: 'You',
        lastName: '',
        avatarUrl: null,
        membershipTier: 'regular',
      },
    }
    
    setUserQueueEntry(newEntry)
    setQueueEntries([...queueEntries, newEntry])
    setQueueStats({ ...queueStats, totalInQueue: queueStats.totalInQueue + 1 })
    
    toast.success('Joined the queue!', {
      description: `You are #${newEntry.position} in line. Estimated wait: ${newEntry.estimatedWaitTime} mins`,
    })
    
    setShowJoinDialog(false)
    setIsJoining(false)
  }

  const handleLeaveQueue = async () => {
    setIsLeaving(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setQueueEntries(queueEntries.filter((e) => e.id !== userQueueEntry?.id))
    setQueueStats({ ...queueStats, totalInQueue: queueStats.totalInQueue - 1 })
    setUserQueueEntry(null)
    
    toast.success('Left the queue', {
      description: 'You have been removed from the queue.',
    })
    
    setShowLeaveDialog(false)
    setIsLeaving(false)
  }

  const handleRefresh = useCallback(() => {
    setLastRefresh(new Date())
    toast.success('Queue refreshed')
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Court Queue</h1>
          <p className="text-muted-foreground">
            Join the queue and get notified when a court is ready
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            Last updated: {lastRefresh ? lastRefresh.toLocaleTimeString() : 'Loading...'}
          </span>
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
        </div>
      </div>

      {/* User Queue Status */}
      {userQueueEntry && (
        <Alert className={userQueueEntry.status === 'called' ? 'border-green-500 bg-green-50 dark:bg-green-950' : ''}>
          {userQueueEntry.status === 'called' ? (
            <Bell className="h-4 w-4 text-green-600" />
          ) : (
            <Clock className="h-4 w-4" />
          )}
          <AlertTitle>
            {userQueueEntry.status === 'called' 
              ? "It's your turn!" 
              : `You're #${userQueueEntry.position} in the queue`}
          </AlertTitle>
          <AlertDescription>
            {userQueueEntry.status === 'called' ? (
              <div className="mt-2">
                <p className="mb-3">Please proceed to the counter to claim your court within 5 minutes.</p>
                <div className="flex gap-2">
                  <Button size="sm">
                    <Play className="mr-1 h-4 w-4" />
                    Start Playing
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowLeaveDialog(true)}>
                    Skip Turn
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-2">
                <p className="mb-2">
                  Estimated wait time: <strong>{userQueueEntry.estimatedWaitTime} minutes</strong>
                </p>
                <Progress value={(1 / userQueueEntry.position) * 100} className="h-2 mb-3" />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-red-600"
                  onClick={() => setShowLeaveDialog(true)}
                >
                  <LogOut className="mr-1 h-4 w-4" />
                  Leave Queue
                </Button>
              </div>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Queue</p>
                <p className="text-2xl font-bold">{queueStats.totalInQueue}</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Wait</p>
                <p className="text-2xl font-bold">{queueStats.averageWaitTime}m</p>
              </div>
              <Clock className="h-8 w-8 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Courts Available</p>
                <p className="text-2xl font-bold text-green-600">{queueStats.courtsAvailable}</p>
              </div>
              <MapPin className="h-8 w-8 text-green-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Courts In Use</p>
                <p className="text-2xl font-bold text-orange-600">{queueStats.courtsInUse}</p>
              </div>
              <Play className="h-8 w-8 text-orange-500/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Queue List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Current Queue</h2>
            {!userQueueEntry && (
              <Button onClick={() => setShowJoinDialog(true)}>
                <Zap className="mr-2 h-4 w-4" />
                Join Queue
              </Button>
            )}
          </div>

          {queueEntries.length > 0 ? (
            <div className="space-y-3">
              {queueEntries.map((entry) => (
                <Card 
                  key={entry.id} 
                  className={entry.id === userQueueEntry?.id ? 'border-primary ring-1 ring-primary' : ''}
                >
                  <CardContent className="py-4">
                    <div className="flex items-center gap-4">
                      {/* Position */}
                      <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">
                          {entry.position}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium truncate">
                            {entry.user.firstName} {entry.user.lastName}
                            {entry.id === userQueueEntry?.id && (
                              <span className="text-primary ml-1">(You)</span>
                            )}
                          </p>
                          <Badge className={statusColors[entry.status]}>
                            {entry.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            {entry.partySize} players
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {entry.estimatedWaitTime !== null 
                              ? `~${entry.estimatedWaitTime}m wait`
                              : 'Ready now'}
                          </span>
                        </div>
                      </div>

                      {/* Badge */}
                      {entry.user.membershipTier !== 'casual' && (
                        <Badge variant="secondary" className="flex-shrink-0">
                          {entry.user.membershipTier}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No one in the queue</p>
                <Button onClick={() => setShowJoinDialog(true)}>
                  Be the first to join!
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Court Status */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Court Status</h2>
            <Link href="/live">
              <Button variant="ghost" size="sm">
                View Live
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-3">
            {courts.map((court) => (
              <Card key={court.id}>
                <CardContent className="py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`h-3 w-3 rounded-full ${courtStatusColors[court.status]}`} />
                      <div>
                        <p className="font-medium">{court.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {court.courtType} • {court.status}
                        </p>
                      </div>
                    </div>
                    {court.status === 'occupied' && (
                      <Link href={`/live?court=${court.id}`}>
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
              Available
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
              Occupied
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
              Reserved
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-gray-500" />
              Maintenance
            </div>
          </div>
        </div>
      </div>

      {/* Join Queue Dialog */}
      <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join the Queue</DialogTitle>
            <DialogDescription>
              Tell us about your group to help us find the best court for you.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Party Size</label>
              <Select
                value={joinForm.partySize}
                onValueChange={(value) => setJoinForm({ ...joinForm, partySize: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Players (Singles)</SelectItem>
                  <SelectItem value="4">4 Players (Doubles)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Preferred Court Type</label>
              <Select
                value={joinForm.preferredCourtType}
                onValueChange={(value: 'any' | 'singles' | 'doubles') => 
                  setJoinForm({ ...joinForm, preferredCourtType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Available Court</SelectItem>
                  <SelectItem value="singles">Standard Court</SelectItem>
                  <SelectItem value="doubles">Premium Court</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Current queue</span>
                <span>{queueStats.totalInQueue} people</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated wait</span>
                <span className="font-medium">~{queueStats.estimatedWaitForNew} minutes</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowJoinDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleJoinQueue} disabled={isJoining}>
              {isJoining ? 'Joining...' : 'Join Queue'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Leave Queue Dialog */}
      <Dialog open={showLeaveDialog} onOpenChange={setShowLeaveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave Queue?</DialogTitle>
            <DialogDescription>
              Are you sure you want to leave the queue? You&apos;ll lose your position.
            </DialogDescription>
          </DialogHeader>
          {userQueueEntry && (
            <div className="py-4">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm">
                  You are currently <strong>#{userQueueEntry.position}</strong> in line with an 
                  estimated wait of <strong>{userQueueEntry.estimatedWaitTime} minutes</strong>.
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLeaveDialog(false)}>
              Stay in Queue
            </Button>
            <Button variant="destructive" onClick={handleLeaveQueue} disabled={isLeaving}>
              {isLeaving ? 'Leaving...' : 'Leave Queue'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
