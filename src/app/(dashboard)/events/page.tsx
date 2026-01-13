'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Calendar,
  ChevronRight,
  Clock,
  Filter,
  MapPin,
  Search,
  Trophy,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ClubEvent, EventType } from '@/types/admin'

const eventTypeLabels: Record<EventType, string> = {
  tournament: 'Tournament',
  social: 'Social',
  clinic: 'Clinic',
  league: 'League',
  workshop: 'Workshop',
}

const eventTypeColors: Record<EventType, string> = {
  tournament: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  social: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  clinic: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  league: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  workshop: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
}

const eventTypeIcons: Record<EventType, React.ReactNode> = {
  tournament: <Trophy className="h-5 w-5" />,
  social: <Users className="h-5 w-5" />,
  clinic: <Users className="h-5 w-5" />,
  league: <Trophy className="h-5 w-5" />,
  workshop: <Users className="h-5 w-5" />,
}

function EventCard({ event }: { event: ClubEvent }) {
  const spotsLeft = event.maxParticipants - event.currentParticipants
  const isAlmostFull = spotsLeft <= 5
  const isFull = spotsLeft === 0
  const daysUntil = Math.ceil((event.startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image placeholder */}
      <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
        <div className={`h-16 w-16 rounded-full flex items-center justify-center ${eventTypeColors[event.eventType]}`}>
          {eventTypeIcons[event.eventType]}
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 mb-2">
          <Badge className={eventTypeColors[event.eventType]}>
            {eventTypeLabels[event.eventType]}
          </Badge>
          {daysUntil <= 7 && daysUntil > 0 && (
            <Badge variant="destructive">Starting Soon</Badge>
          )}
        </div>
        <CardTitle className="text-lg line-clamp-1">{event.title}</CardTitle>
        <CardDescription className="line-clamp-2">{event.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {event.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {event.startDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">${event.entryFee}</span>
                {event.memberDiscount > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {event.memberDiscount}% off for members
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {isFull ? (
                  <span className="text-red-600">Sold Out</span>
                ) : isAlmostFull ? (
                  <span className="text-orange-600">Only {spotsLeft} spots left!</span>
                ) : (
                  <span>{spotsLeft} spots available</span>
                )}
              </p>
            </div>
            <Link href={`/events/${event.id}`}>
              <Button size="sm" disabled={isFull}>
                {isFull ? 'Join Waitlist' : 'Register'}
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FeaturedEvent({ event }: { event: ClubEvent }) {
  const spotsLeft = event.maxParticipants - event.currentParticipants
  
  return (
    <Card className="overflow-hidden bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className="space-y-4">
          <Badge className="bg-yellow-500 text-yellow-950">Featured Event</Badge>
          <div>
            <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
            <p className="text-muted-foreground">{event.description}</p>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-primary" />
              {event.startDate.toLocaleDateString('en-US', { 
                weekday: 'long',
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-primary" />
              {event.location}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4 text-primary" />
              {spotsLeft} spots left
            </div>
          </div>
          
          {event.prizes && event.prizes.length > 0 && (
            <div className="p-3 bg-background/50 rounded-lg">
              <p className="text-sm font-medium mb-1">Prizes</p>
              <div className="flex gap-4 text-sm">
                {event.prizes.slice(0, 3).map((prize) => (
                  <div key={prize.position}>
                    <span className="text-muted-foreground">{prize.title}:</span>{' '}
                    <span className="font-semibold">${prize.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-4">
            <Link href={`/events/${event.id}`}>
              <Button size="lg">
                Register Now - ${event.entryFee}
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              Registration closes {event.registrationDeadline.toLocaleDateString()}
            </p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center justify-center">
          <div className="h-48 w-48 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
            <Trophy className="h-24 w-24 text-primary/60" />
          </div>
        </div>
      </div>
    </Card>
  )
}

function EventsContent() {
  const searchParams = useSearchParams()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [events, setEvents] = useState<ClubEvent[]>([])

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) ||
                         event.description.toLowerCase().includes(search.toLowerCase())
    const matchesType = typeFilter === 'all' || event.eventType === typeFilter
    return matchesSearch && matchesType
  })

  const upcomingEvents = filteredEvents.filter(e => 
    e.status === 'registration_open' || e.status === 'published'
  )
  
  const featuredEvent = upcomingEvents.find(e => e.eventType === 'tournament')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-3">Upcoming Events</h1>
        <p className="text-muted-foreground">
          Join tournaments, clinics, social events, and more. There&apos;s something for everyone at Jones Badminton Club!
        </p>
      </div>

      {/* Featured Event */}
      {featuredEvent && <FeaturedEvent event={featuredEvent} />}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-44">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="tournament">Tournaments</SelectItem>
            <SelectItem value="league">Leagues</SelectItem>
            <SelectItem value="clinic">Clinics</SelectItem>
            <SelectItem value="workshop">Workshops</SelectItem>
            <SelectItem value="social">Social Events</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Events Grid */}
      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcomingEvents.length})</TabsTrigger>
          <TabsTrigger value="my-events">My Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          {upcomingEvents.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Trophy className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No events found</p>
                <p className="text-muted-foreground">
                  Check back soon for new events or adjust your filters
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="my-events">
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">No registered events</p>
              <p className="text-muted-foreground mb-4">
                You haven&apos;t registered for any events yet
              </p>
              <Button variant="outline">Browse Events</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function EventsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <EventsContent />
    </Suspense>
  )
}
