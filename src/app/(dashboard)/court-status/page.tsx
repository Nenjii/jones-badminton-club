'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Calendar, Clock, Users, MapPin, Building2, Dumbbell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'

// Court type definitions
interface Court {
  id: string
  court_number: number
  name: string
  court_type: 'match' | 'training' | 'warmup'
  description: string | null
  is_available: boolean
  current_session_id: string | null
}

interface QueueEntry {
  id: string
  player_name: string
  match_type: 'singles' | 'doubles'
  partner_name: string | null
  position: number
  status: 'waiting' | 'ready' | 'playing'
  joined_at: string
}

// Default indoor courts (fallback if DB not connected)
const defaultCourts: Court[] = [
  { id: '1', court_number: 1, name: 'Court 1', court_type: 'match', description: 'Standard match court', is_available: true, current_session_id: null },
  { id: '2', court_number: 2, name: 'Court 2', court_type: 'match', description: 'Standard match court', is_available: true, current_session_id: null },
  { id: '3', court_number: 3, name: 'Court 3', court_type: 'match', description: 'Standard match court', is_available: true, current_session_id: null },
  { id: '4', court_number: 4, name: 'Court 4', court_type: 'match', description: 'Standard match court', is_available: true, current_session_id: null },
  { id: '5', court_number: 5, name: 'Court 5', court_type: 'match', description: 'Standard match court', is_available: true, current_session_id: null },
  { id: '6', court_number: 6, name: 'Warm-up / Training', court_type: 'training', description: 'Training area adjacent to Club House', is_available: true, current_session_id: null },
]

function CourtCard({ court, onBook, isAuthenticated }: { 
  court: Court
  onBook: (courtId: string) => void
  isAuthenticated: boolean 
}) {
  const isTraining = court.court_type === 'training'
  
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 ${
      court.is_available 
        ? 'border-volt-400/30 hover:border-volt-400/50' 
        : 'border-red-400/30 bg-red-400/5'
    }`}>
      {/* Court Type Badge */}
      <div className="absolute top-3 right-3">
        <Badge 
          variant="outline" 
          className={`text-[10px] ${
            court.is_available 
              ? 'text-volt-400 border-volt-400/50' 
              : 'text-red-400 border-red-400/50'
          }`}
        >
          {court.is_available ? 'AVAILABLE' : 'OCCUPIED'}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          {isTraining ? (
            <Dumbbell className="h-5 w-5 text-cyan-400" />
          ) : (
            <MapPin className="h-5 w-5 text-volt-400" />
          )}
          <CardTitle className="text-base">{court.name}</CardTitle>
        </div>
        {isTraining && (
          <div className="flex items-center gap-1.5 mt-1">
            <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Adjacent to Club House</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-xs text-muted-foreground">
          {court.description || (isTraining ? 'Warm-up and training area' : 'Standard badminton court')}
        </p>

        <Button 
          size="sm" 
          className="w-full"
          variant={court.is_available ? 'default' : 'outline'}
          disabled={!court.is_available}
          onClick={() => onBook(court.id)}
        >
          <Calendar className="h-4 w-4 mr-2" />
          {court.is_available ? 'Book Now' : 'Occupied'}
        </Button>
      </CardContent>
    </Card>
  )
}

function QueueMasterBoard({ queue }: { queue: QueueEntry[] }) {
  if (queue.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Users className="h-10 w-10 mx-auto mb-2 opacity-50" />
        <p>No players in queue</p>
        <p className="text-xs mt-1">Join the queue to play!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {queue.slice(0, 8).map((entry, index) => (
        <div 
          key={entry.id}
          className={`flex items-center justify-between p-3 rounded-lg ${
            index === 0 
              ? 'bg-volt-400/10 border border-volt-400/30' 
              : 'bg-white/5 border border-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              index === 0 ? 'bg-volt-400 text-arena-abyss' : 'bg-white/10 text-muted-foreground'
            }`}>
              {entry.position}
            </span>
            <div>
              <p className="text-sm font-medium">
                {entry.player_name}
                {entry.partner_name && ` & ${entry.partner_name}`}
              </p>
              <p className="text-xs text-muted-foreground capitalize">{entry.match_type}</p>
            </div>
          </div>
          {index === 0 && (
            <Badge className="bg-volt-400 text-arena-abyss">Next</Badge>
          )}
        </div>
      ))}
    </div>
  )
}

export default function CourtStatusPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [courts, setCourts] = useState<Court[]>(defaultCourts)
  const [queue, setQueue] = useState<QueueEntry[]>([])
  const [currentTime, setCurrentTime] = useState('')
  const [loading, setLoading] = useState(true)

  const supabase = createClient()

  // Fetch courts and queue from Supabase
  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        // Fetch courts
        const { data: courtsData } = await supabase
          .from('courts')
          .select('*')
          .order('court_number')
        
        if (courtsData && courtsData.length > 0) {
          setCourts(courtsData)
        }

        // Fetch queue
        const { data: queueData } = await supabase
          .from('queue_entries')
          .select('*')
          .in('status', ['waiting', 'ready'])
          .order('position')
        
        if (queueData) {
          setQueue(queueData)
        }
      } catch (error) {
        console.error('Error fetching court data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    // Subscribe to realtime updates
    const courtsSubscription = supabase
      .channel('courts-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'courts' }, (payload) => {
        if (payload.eventType === 'UPDATE') {
          setCourts(prev => prev.map(c => c.id === payload.new.id ? payload.new as Court : c))
        }
      })
      .subscribe()

    const queueSubscription = supabase
      .channel('queue-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'queue_entries' }, () => {
        // Refetch queue on any change
        fetchData()
      })
      .subscribe()

    return () => {
      courtsSubscription.unsubscribe()
      queueSubscription.unsubscribe()
    }
  }, [])

  // Update time
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      }))
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  // Handle booking - redirect to login if not authenticated
  const handleBook = (courtId: string) => {
    if (!user) {
      router.push(`/login?redirect=/bookings/new?court=${courtId}`)
      return
    }
    router.push(`/bookings/new?court=${courtId}`)
  }

  // Handle join queue - redirect to login if not authenticated
  const handleJoinQueue = () => {
    if (!user) {
      router.push('/login?redirect=/queue')
      return
    }
    router.push('/queue')
  }

  const availableCourts = courts.filter(c => c.is_available).length
  const occupiedCourts = courts.filter(c => !c.is_available).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Court <span className="text-volt-400">Status</span>
          </h1>
          <p className="text-muted-foreground">
            Indoor Arena • Real-time availability
          </p>
        </div>
        <div className="flex items-center gap-2 bg-volt-400/10 border border-volt-400/30 rounded-lg px-4 py-2">
          <Clock className="h-4 w-4 text-volt-400" />
          <span className="text-sm">Current Time:</span>
          <span className="font-bold text-volt-400">{currentTime}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-volt-400/10 border-volt-400/30">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-volt-400">{availableCourts}</p>
            <p className="text-xs text-muted-foreground">Available</p>
          </CardContent>
        </Card>
        <Card className="bg-red-400/10 border-red-400/30">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-red-400">{occupiedCourts}</p>
            <p className="text-xs text-muted-foreground">Occupied</p>
          </CardContent>
        </Card>
        <Card className="bg-cyan-400/10 border-cyan-400/30">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-cyan-400">{queue.length}</p>
            <p className="text-xs text-muted-foreground">In Queue</p>
          </CardContent>
        </Card>
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-foreground">6</p>
            <p className="text-xs text-muted-foreground">Total Courts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Court Grid - 2 columns on left (takes 2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Indoor Arena</h2>
            <Badge variant="outline" className="text-cyan-400 border-cyan-400/50">
              <Building2 className="h-3 w-3 mr-1" />
              Indoor Facility
            </Badge>
          </div>

          {/* 3-Column Grid (2 rows = 6 courts) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courts.map((court) => (
              <CourtCard 
                key={court.id} 
                court={court} 
                onBook={handleBook}
                isAuthenticated={!!user}
              />
            ))}
          </div>

          {/* Club House Indicator */}
          <div className="mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-cyan-400/20 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <p className="font-medium">Club House & Office</p>
                <p className="text-xs text-muted-foreground">
                  Located adjacent to Court 6 (Warm-up Area) • Reception, Pro Shop, Lounge
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Queue Master Board - Right side */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-volt-400" />
                  Queue Master
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {queue.length} waiting
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <QueueMasterBoard queue={queue} />
              
              <div className="mt-4 pt-4 border-t border-white/10">
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={handleJoinQueue}
                >
                  <Users className="h-4 w-4 mr-2" />
                  {user ? 'Join Queue' : 'Login to Join Queue'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Legend */}
          <Card>
            <CardContent className="p-4">
              <p className="text-xs font-medium text-muted-foreground mb-3">Legend</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-volt-400" />
                  <span className="text-xs">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="text-xs">Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <Dumbbell className="h-3 w-3 text-cyan-400" />
                  <span className="text-xs">Training / Warm-up</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
