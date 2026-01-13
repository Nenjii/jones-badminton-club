'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Award,
  Calendar,
  Clock,
  Filter,
  MapPin,
  Search,
  Star,
  Trophy,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Mock coach data
const coaches = [
  {
    id: '1',
    name: 'Coach Marcus Chen',
    avatar: '/placeholder-avatar.jpg',
    title: 'Head Coach',
    specialties: ['Singles', 'Footwork', 'Smash Technique'],
    experience: 15,
    rating: 4.9,
    totalSessions: 1250,
    bio: 'Former national team player with extensive experience in developing competitive players. Specializes in singles strategy and advanced footwork.',
    certifications: ['BWF Level 3', 'PATBA Certified'],
    pricePerHour: 1500,
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    featured: true,
  },
  {
    id: '2',
    name: 'Coach Sarah Reyes',
    avatar: '/placeholder-avatar.jpg',
    title: 'Senior Coach',
    specialties: ['Doubles', 'Defense', 'Game Strategy'],
    experience: 10,
    rating: 4.8,
    totalSessions: 890,
    bio: 'Doubles specialist with a background in mixed doubles competition. Excellent at teaching defensive techniques and partner coordination.',
    certifications: ['BWF Level 2', 'Sports Science Degree'],
    pricePerHour: 1200,
    availability: ['Mon', 'Wed', 'Fri', 'Sat'],
    featured: true,
  },
  {
    id: '3',
    name: 'Coach David Santos',
    avatar: '/placeholder-avatar.jpg',
    title: 'Junior Development Coach',
    specialties: ['Beginners', 'Youth Training', 'Basic Techniques'],
    experience: 7,
    rating: 4.7,
    totalSessions: 560,
    bio: 'Patient and encouraging coach specializing in youth development and beginner players. Creates a fun learning environment.',
    certifications: ['BWF Level 2', 'Child Development Certified'],
    pricePerHour: 800,
    availability: ['Tue', 'Thu', 'Sat', 'Sun'],
    featured: false,
  },
  {
    id: '4',
    name: 'Coach Ana Martinez',
    avatar: '/placeholder-avatar.jpg',
    title: 'Fitness & Conditioning Coach',
    specialties: ['Fitness', 'Conditioning', 'Injury Prevention'],
    experience: 8,
    rating: 4.6,
    totalSessions: 420,
    bio: 'Certified fitness trainer with specialized knowledge in badminton-specific conditioning. Focuses on injury prevention and athletic performance.',
    certifications: ['ACE Certified', 'Sports Medicine Specialist'],
    pricePerHour: 1000,
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    featured: false,
  },
]

export default function CoachingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [specialtyFilter, setSpecialtyFilter] = useState('all')

  const filteredCoaches = coaches.filter((coach) => {
    const matchesSearch = coach.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coach.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesSpecialty = specialtyFilter === 'all' ||
      coach.specialties.some((s) => s.toLowerCase().includes(specialtyFilter.toLowerCase()))
    return matchesSearch && matchesSpecialty
  })

  const featuredCoaches = filteredCoaches.filter((c) => c.featured)
  const otherCoaches = filteredCoaches.filter((c) => !c.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">Coaching</h1>
        <p className="text-muted-foreground">
          Learn from our professional coaches and take your game to the next level
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{coaches.length}</p>
                <p className="text-xs text-muted-foreground">Expert Coaches</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center">
                <Star className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-xs text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">3,000+</p>
                <p className="text-xs text-muted-foreground">Sessions Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">BWF</p>
                <p className="text-xs text-muted-foreground">Certified Coaches</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search coaches by name or specialty..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Specialty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Specialties</SelectItem>
            <SelectItem value="singles">Singles</SelectItem>
            <SelectItem value="doubles">Doubles</SelectItem>
            <SelectItem value="beginners">Beginners</SelectItem>
            <SelectItem value="fitness">Fitness</SelectItem>
            <SelectItem value="footwork">Footwork</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Featured Coaches */}
      {featuredCoaches.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <h2 className="text-lg font-semibold">Featured Coaches</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredCoaches.map((coach) => (
              <Card key={coach.id} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-48 sm:h-auto bg-muted flex-shrink-0">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Users className="h-16 w-16 text-muted-foreground/50" />
                    </div>
                    {coach.featured && (
                      <Badge className="absolute top-2 left-2 bg-yellow-500">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold">{coach.name}</h3>
                        <p className="text-sm text-muted-foreground">{coach.title}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{coach.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/80 mb-3 line-clamp-2">
                      {coach.bio}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {coach.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="font-semibold">₱{coach.pricePerHour}</span>
                        <span className="text-muted-foreground">/hour</span>
                      </div>
                      <Link href={`/coaching/${coach.id}`}>
                        <Button size="sm">View Profile</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Coaches */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">All Coaches</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(otherCoaches.length > 0 ? otherCoaches : filteredCoaches).map((coach) => (
            <Card key={coach.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                        <CardTitle className="text-base font-semibold">{coach.name}</CardTitle>
                    <CardDescription className="text-foreground/70">{coach.title}</CardDescription>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{coach.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({coach.totalSessions} sessions)
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {coach.specialties.slice(0, 3).map((specialty) => (
                    <Badge key={specialty} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {coach.experience} years exp
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {coach.availability.length} days/week
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="text-sm">
                    <span className="font-semibold">₱{coach.pricePerHour}</span>
                    <span className="text-muted-foreground">/hour</span>
                  </div>
                  <Link href={`/coaching/${coach.id}`}>
                    <Button size="sm">
                      Book Session
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {filteredCoaches.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No coaches found matching your criteria</p>
          <Button
            variant="link"
            onClick={() => {
              setSearchQuery('')
              setSpecialtyFilter('all')
            }}
          >
            Clear filters
          </Button>
        </div>
      )}

      {/* CTA */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">Hit with a Pro</h3>
              <p className="text-sm opacity-90">
                Experience playing against our professional coaches. 
                Perfect for testing your skills and getting real-time feedback.
              </p>
            </div>
            <Link href="/coaching/hit-with-pro">
              <Button variant="secondary" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
