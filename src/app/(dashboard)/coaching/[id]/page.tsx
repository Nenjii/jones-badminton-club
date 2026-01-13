'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { format, addDays, isSameDay } from 'date-fns'
import {
  ArrowLeft,
  Award,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageSquare,
  Star,
  Trophy,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'

// Mock coach data (in production, fetch by ID)
const coach = {
  id: '1',
  name: 'Coach Marcus Chen',
  avatar: '/placeholder-avatar.jpg',
  title: 'Head Coach',
  specialties: ['Singles', 'Footwork', 'Smash Technique', 'Competition Prep'],
  experience: 15,
  rating: 4.9,
  totalSessions: 1250,
  totalReviews: 328,
  bio: 'Former national team player with extensive experience in developing competitive players. Specializes in singles strategy and advanced footwork techniques that helped numerous players reach their competitive goals.',
  fullBio: `With over 15 years of coaching experience, I've dedicated my career to developing well-rounded badminton players. My background as a former national team player gives me unique insights into high-level competition and what it takes to succeed.

My coaching philosophy centers on building strong fundamentals while developing game awareness and strategic thinking. I believe every player has unique strengths that can be enhanced and weaknesses that can be improved through targeted training.

Whether you're a beginner looking to learn the basics or an advanced player preparing for competitions, I tailor my sessions to meet your specific goals and skill level.`,
  certifications: ['BWF Level 3 Coach', 'PATBA Master Coach', 'Sports Psychology Certificate'],
  achievements: [
    'National Team Coach 2015-2020',
    'Trained 5 National Champions',
    'Asian Games Bronze Medalist (Player)',
    'SEA Games Gold Medalist (Player)',
  ],
  pricePerHour: 1500,
  availability: {
    Mon: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    Tue: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    Wed: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    Thu: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    Fri: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    Sat: [],
    Sun: [],
  },
  reviews: [
    {
      id: '1',
      author: 'Juan D.',
      rating: 5,
      date: '2024-01-15',
      comment: 'Excellent coach! Really improved my footwork and game strategy. Highly recommended for anyone serious about improving.',
    },
    {
      id: '2',
      author: 'Maria S.',
      rating: 5,
      date: '2024-01-10',
      comment: 'Coach Marcus has a great teaching style. Very patient and explains techniques clearly.',
    },
    {
      id: '3',
      author: 'Carlos R.',
      rating: 4,
      date: '2024-01-05',
      comment: 'Good session. Learned a lot about singles positioning and shot selection.',
    },
  ],
}

type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'

export default function CoachDetailPage() {
  const params = useParams()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [weekStart, setWeekStart] = useState<Date>(new Date())
  const [showBookingDialog, setShowBookingDialog] = useState(false)
  const [isBooking, setIsBooking] = useState(false)

  // Generate week days
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const getDayOfWeek = (date: Date): DayOfWeek => {
    const days: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    return days[date.getDay()]
  }

  const getAvailableSlots = (date: Date) => {
    const day = getDayOfWeek(date)
    return coach.availability[day] || []
  }

  const handlePrevWeek = () => {
    setWeekStart(addDays(weekStart, -7))
  }

  const handleNextWeek = () => {
    setWeekStart(addDays(weekStart, 7))
  }

  const handleBookSession = async () => {
    setIsBooking(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    toast.success('Session booked!', {
      description: `Your coaching session with ${coach.name} has been confirmed.`,
    })
    setShowBookingDialog(false)
    setIsBooking(false)
    setSelectedTime(null)
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        href="/coaching"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to coaches
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Coach Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative h-32 w-32 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                  <Users className="h-12 w-12 text-muted-foreground/50" />
                  <Badge className="absolute -top-2 -right-2 bg-yellow-500">
                    <Star className="h-3 w-3 fill-current" />
                  </Badge>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-2xl font-bold">{coach.name}</h1>
                  <p className="text-muted-foreground mb-3">{coach.title}</p>
                  
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
                    {coach.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium">{coach.rating}</span>
                      <span className="text-muted-foreground">
                        ({coach.totalReviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="h-4 w-4 text-muted-foreground" />
                      <span>{coach.totalSessions} sessions</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{coach.experience} years exp</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="about" className="space-y-4">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-6">
              {/* Bio */}
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {coach.fullBio}
                  </p>
                </CardContent>
              </Card>

              {/* Certifications & Achievements */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Certifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {coach.certifications.map((cert, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500" />
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Trophy className="h-4 w-4" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {coach.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              {/* Rating Summary */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-4xl font-bold">{coach.rating}</p>
                      <div className="flex gap-0.5 justify-center my-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(coach.rating)
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-muted'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {coach.totalReviews} reviews
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reviews List */}
              {coach.reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{review.author}</p>
                        <div className="flex gap-0.5 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < review.rating
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-muted'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {format(new Date(review.date), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {review.comment}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar - Booking */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Book a Session</CardTitle>
              <CardDescription>
                ₱{coach.pricePerHour}/hour • 1-hour sessions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Week Navigation */}
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" onClick={handlePrevWeek}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">
                  {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
                </span>
                <Button variant="ghost" size="icon" onClick={handleNextWeek}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Date Selection */}
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((date) => {
                  const day = getDayOfWeek(date)
                  const hasSlots = getAvailableSlots(date).length > 0
                  const isSelected = isSameDay(date, selectedDate)
                  
                  return (
                    <button
                      key={date.toISOString()}
                      onClick={() => {
                        setSelectedDate(date)
                        setSelectedTime(null)
                      }}
                      disabled={!hasSlots}
                      className={`
                        flex flex-col items-center p-2 rounded-lg text-xs transition-colors
                        ${isSelected 
                          ? 'bg-primary text-primary-foreground' 
                          : hasSlots 
                            ? 'hover:bg-muted' 
                            : 'text-muted-foreground opacity-50 cursor-not-allowed'
                        }
                      `}
                    >
                      <span className="font-medium">{day}</span>
                      <span className={isSelected ? 'text-primary-foreground' : 'text-muted-foreground'}>
                        {format(date, 'd')}
                      </span>
                    </button>
                  )
                })}
              </div>

              <Separator />

              {/* Time Slots */}
              <div>
                <p className="text-sm font-medium mb-2">
                  Available times on {format(selectedDate, 'EEEE, MMM d')}
                </p>
                {getAvailableSlots(selectedDate).length > 0 ? (
                  <div className="grid grid-cols-3 gap-2">
                    {getAvailableSlots(selectedDate).map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No available slots on this day
                  </p>
                )}
              </div>

              <Separator />

              {/* Booking Summary */}
              {selectedTime && (
                <div className="rounded-lg bg-muted p-3 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span>{format(selectedDate, 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time</span>
                    <span>{selectedTime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span>1 hour</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>₱{coach.pricePerHour}</span>
                  </div>
                </div>
              )}

              <Button
                className="w-full"
                disabled={!selectedTime}
                onClick={() => setShowBookingDialog(true)}
              >
                {selectedTime ? 'Book Session' : 'Select a time slot'}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Free cancellation up to 24 hours before
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardContent className="pt-6">
              <Button variant="outline" className="w-full">
                <MessageSquare className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Confirmation Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Booking</DialogTitle>
            <DialogDescription>
              Review your coaching session details
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <Users className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">{coach.name}</p>
                <p className="text-sm text-muted-foreground">{coach.title}</p>
              </div>
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span>{selectedTime} (1 hour)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location</span>
                <span>Jones Badminton Club</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>₱{coach.pricePerHour}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowBookingDialog(false)}
              disabled={isBooking}
            >
              Cancel
            </Button>
            <Button onClick={handleBookSession} disabled={isBooking}>
              {isBooking ? 'Processing...' : 'Confirm & Pay'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
