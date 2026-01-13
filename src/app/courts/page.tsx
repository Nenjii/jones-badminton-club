'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Calendar, Clock, Users, MapPin, Building2, Dumbbell, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { createClient } from '@/lib/supabase/client'

// Court type definitions
interface Court {
  id: string
  court_number: number
  name: string
  court_type: 'match' | 'training' | 'warmup'
  description: string | null
  is_available: boolean
}

interface QueueEntry {
  id: string
  player_name: string
  match_type: 'singles' | 'doubles'
  partner_name: string | null
  position: number
  status: 'waiting' | 'ready' | 'playing'
}

// Default indoor courts
const defaultCourts: Court[] = [
  { id: '1', court_number: 1, name: 'Court 1', court_type: 'match', description: 'Standard match court', is_available: true },
  { id: '2', court_number: 2, name: 'Court 2', court_type: 'match', description: 'Standard match court', is_available: true },
  { id: '3', court_number: 3, name: 'Court 3', court_type: 'match', description: 'Standard match court', is_available: true },
  { id: '4', court_number: 4, name: 'Court 4', court_type: 'match', description: 'Standard match court', is_available: true },
  { id: '5', court_number: 5, name: 'Court 5', court_type: 'match', description: 'Standard match court', is_available: true },
  { id: '6', court_number: 6, name: 'Warm-up / Training', court_type: 'training', description: 'Training area adjacent to Club House', is_available: true },
]

export default function PublicCourtStatusPage() {
  const router = useRouter()
  const [courts, setCourts] = useState<Court[]>(defaultCourts)
  const [queue, setQueue] = useState<QueueEntry[]>([])
  const [currentTime, setCurrentTime] = useState('')

  const supabase = createClient()

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: courtsData } = await supabase
          .from('courts')
          .select('*')
          .order('court_number')
        
        if (courtsData && courtsData.length > 0) {
          setCourts(courtsData)
        }

        const { data: queueData } = await supabase
          .from('queue_entries')
          .select('*')
          .in('status', ['waiting', 'ready'])
          .order('position')
        
        if (queueData) {
          setQueue(queueData)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()

    // Subscribe to realtime
    const subscription = supabase
      .channel('public-courts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'courts' }, () => fetchData())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'queue_entries' }, () => fetchData())
      .subscribe()

    return () => { subscription.unsubscribe() }
  }, [])

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }))
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  const handleAction = () => {
    router.push('/login?redirect=/court-status')
  }

  const availableCourts = courts.filter(c => c.is_available).length

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-volt-400/20 text-volt-400 border-volt-400/30">
              Live Status
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Indoor <span className="text-volt-400">Arena</span>
            </h1>
            <p className="text-muted-foreground">
              Real-time court availability • {currentTime}
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="bg-volt-400/10 border-volt-400/30">
              <CardContent className="p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold text-volt-400">{availableCourts}</p>
                <p className="text-xs text-muted-foreground">Available</p>
              </CardContent>
            </Card>
            <Card className="bg-cyan-400/10 border-cyan-400/30">
              <CardContent className="p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold text-cyan-400">{queue.length}</p>
                <p className="text-xs text-muted-foreground">In Queue</p>
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold">6</p>
                <p className="text-xs text-muted-foreground">Total Courts</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Court Grid */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-cyan-400" />
                Court Overview
              </h2>
              
              {/* 3-Column Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {courts.map((court) => {
                  const isTraining = court.court_type === 'training'
                  return (
                    <Card 
                      key={court.id}
                      className={`relative ${
                        court.is_available 
                          ? 'border-volt-400/30 bg-volt-400/5' 
                          : 'border-red-400/30 bg-red-400/5'
                      }`}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            {isTraining ? (
                              <Dumbbell className="h-4 w-4 text-cyan-400" />
                            ) : (
                              <MapPin className="h-4 w-4 text-volt-400" />
                            )}
                            <span className="text-sm font-medium">{court.name}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${court.is_available ? 'bg-volt-400' : 'bg-red-400'}`} />
                          <span className="text-xs text-muted-foreground">
                            {court.is_available ? 'Available' : 'Occupied'}
                          </span>
                        </div>
                        {isTraining && (
                          <p className="text-[10px] text-muted-foreground mt-1">Adjacent to Club House</p>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Club House */}
              <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
                <Building2 className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-sm font-medium">Club House & Office</p>
                  <p className="text-xs text-muted-foreground">Reception • Pro Shop • Lounge</p>
                </div>
              </div>
            </div>

            {/* Queue Board */}
            <div>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-volt-400" />
                    Queue Master
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {queue.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground">
                      <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No players in queue</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {queue.slice(0, 6).map((entry, index) => (
                        <div 
                          key={entry.id}
                          className={`flex items-center justify-between p-2 rounded-lg ${
                            index === 0 ? 'bg-volt-400/10 border border-volt-400/30' : 'bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                              index === 0 ? 'bg-volt-400 text-arena-abyss' : 'bg-white/10'
                            }`}>
                              {entry.position}
                            </span>
                            <span className="text-sm">
                              {entry.player_name}
                              {entry.partner_name && ` & ${entry.partner_name}`}
                            </span>
                          </div>
                          {index === 0 && (
                            <Badge className="bg-volt-400 text-arena-abyss text-[10px]">Next</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <Button className="w-full" onClick={handleAction}>
                      Login to Join Queue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="mt-4 bg-gradient-to-br from-volt-400/20 to-cyan-400/10 border-volt-400/30">
                <CardContent className="p-4 text-center">
                  <p className="text-sm font-medium mb-2">Want to book a court?</p>
                  <Button variant="outline" size="sm" onClick={handleAction}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Login to Book
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
