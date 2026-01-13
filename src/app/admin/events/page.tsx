'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  ChevronDown,
  Edit,
  Eye,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { ClubEvent, EventStatus, EventType } from '@/types/admin'

// Mock events data
const mockEvents: ClubEvent[] = [
  {
    id: '1',
    title: 'Summer Singles Championship',
    slug: 'summer-singles-championship-2026',
    description: 'Annual singles tournament for all skill levels',
    eventType: 'tournament',
    status: 'registration_open',
    startDate: new Date('2026-01-24'),
    endDate: new Date('2026-01-26'),
    registrationDeadline: new Date('2026-01-20'),
    location: 'Jones Badminton Club - All Courts',
    maxParticipants: 64,
    currentParticipants: 42,
    entryFee: 50,
    memberDiscount: 20,
    imageUrl: null,
    rules: null,
    prizes: [
      { position: 1, title: 'Champion', description: 'Trophy + Prize', value: 500 },
      { position: 2, title: 'Runner-up', description: 'Trophy', value: 250 },
    ],
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-10'),
  },
  {
    id: '2',
    title: 'Beginner Skills Clinic',
    slug: 'beginner-skills-clinic-jan-2026',
    description: 'Learn the fundamentals of badminton',
    eventType: 'clinic',
    status: 'registration_open',
    startDate: new Date('2026-01-18'),
    endDate: new Date('2026-01-18'),
    registrationDeadline: new Date('2026-01-16'),
    location: 'Courts 1-2',
    maxParticipants: 16,
    currentParticipants: 12,
    entryFee: 35,
    memberDiscount: 10,
    imageUrl: null,
    rules: null,
    prizes: null,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-01-08'),
  },
  {
    id: '3',
    title: 'Mixed Doubles League - Season 1',
    slug: 'mixed-doubles-league-s1-2026',
    description: 'Weekly league play for mixed doubles teams',
    eventType: 'league',
    status: 'published',
    startDate: new Date('2026-02-01'),
    endDate: new Date('2026-03-31'),
    registrationDeadline: new Date('2026-01-28'),
    location: 'Jones Badminton Club',
    maxParticipants: 32,
    currentParticipants: 18,
    entryFee: 100,
    memberDiscount: 25,
    imageUrl: null,
    rules: null,
    prizes: null,
    createdAt: new Date('2026-01-05'),
    updatedAt: new Date('2026-01-10'),
  },
  {
    id: '4',
    title: 'Social Night - January',
    slug: 'social-night-jan-2026',
    description: 'Fun games, food, and networking',
    eventType: 'social',
    status: 'completed',
    startDate: new Date('2026-01-10'),
    endDate: new Date('2026-01-10'),
    registrationDeadline: new Date('2026-01-08'),
    location: 'Club Lounge',
    maxParticipants: 50,
    currentParticipants: 45,
    entryFee: 15,
    memberDiscount: 5,
    imageUrl: null,
    rules: null,
    prizes: null,
    createdAt: new Date('2025-12-20'),
    updatedAt: new Date('2026-01-10'),
  },
  {
    id: '5',
    title: 'Advanced Footwork Workshop',
    slug: 'advanced-footwork-workshop-2026',
    description: 'Master advanced movement techniques',
    eventType: 'workshop',
    status: 'draft',
    startDate: new Date('2026-02-15'),
    endDate: new Date('2026-02-15'),
    registrationDeadline: new Date('2026-02-12'),
    location: 'Court 5',
    maxParticipants: 12,
    currentParticipants: 0,
    entryFee: 75,
    memberDiscount: 15,
    imageUrl: null,
    rules: null,
    prizes: null,
    createdAt: new Date('2026-01-11'),
    updatedAt: new Date('2026-01-11'),
  },
]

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

const statusLabels: Record<EventStatus, string> = {
  draft: 'Draft',
  published: 'Published',
  registration_open: 'Registration Open',
  registration_closed: 'Registration Closed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

const statusColors: Record<EventStatus, string> = {
  draft: 'bg-gray-100 text-gray-800',
  published: 'bg-blue-100 text-blue-800',
  registration_open: 'bg-green-100 text-green-800',
  registration_closed: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed: 'bg-gray-100 text-gray-800',
  cancelled: 'bg-red-100 text-red-800',
}

function EventCard({ event }: { event: ClubEvent }) {
  const registrationPercent = (event.currentParticipants / event.maxParticipants) * 100
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className={eventTypeColors[event.eventType]}>
                {eventTypeLabels[event.eventType]}
              </Badge>
              <Badge variant="outline" className={statusColors[event.status]}>
                {statusLabels[event.status]}
              </Badge>
            </div>
            <CardTitle className="text-lg">{event.title}</CardTitle>
            <CardDescription className="line-clamp-2">{event.description}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Eye className="mr-2 h-4 w-4" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {event.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              {event.startDate.getTime() !== event.endDate.getTime() && (
                <> - {event.endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {event.currentParticipants}/{event.maxParticipants}
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Registration Progress</span>
              <span>{registrationPercent.toFixed(0)}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  registrationPercent >= 100 ? 'bg-red-500' :
                  registrationPercent >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(registrationPercent, 100)}%` }}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="text-sm">
              <span className="font-semibold">${event.entryFee}</span>
              <span className="text-muted-foreground ml-1">entry fee</span>
            </div>
            <Link href={`/admin/events/${event.id}`}>
              <Button size="sm">Manage</Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminEventsPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [view, setView] = useState<'grid' | 'table'>('grid')

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase())
    const matchesType = typeFilter === 'all' || event.eventType === typeFilter
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const stats = {
    total: mockEvents.length,
    upcoming: mockEvents.filter(e => e.status === 'registration_open' || e.status === 'published').length,
    inProgress: mockEvents.filter(e => e.status === 'in_progress').length,
    completed: mockEvents.filter(e => e.status === 'completed').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Events Management</h1>
          <p className="text-muted-foreground">
            Create and manage club events, tournaments, and activities
          </p>
        </div>
        <Link href="/admin/events/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Events</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.upcoming}</p>
                <p className="text-xs text-muted-foreground">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.inProgress}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.completed}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
          <SelectTrigger className="w-40">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="tournament">Tournament</SelectItem>
            <SelectItem value="league">League</SelectItem>
            <SelectItem value="clinic">Clinic</SelectItem>
            <SelectItem value="workshop">Workshop</SelectItem>
            <SelectItem value="social">Social</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="registration_open">Registration Open</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Trophy className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">No events found</p>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or create a new event
            </p>
            <Link href="/admin/events/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Event
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
