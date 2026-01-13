'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Info,
  MapPin,
  Share2,
  Trophy,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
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
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { ClubEvent, Tournament, TournamentBracket, TournamentCategory, EventType } from '@/types/admin'

const eventTypeColors: Record<EventType, string> = {
  tournament: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  social: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  clinic: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  league: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  workshop: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
}

interface BracketMatchType {
  id: number
  team1: string
  team2: string
  score1: number | null
  score2: number | null
  winner: string | null
}

function BracketMatch({ match }: { match: BracketMatchType }) {
  const isCompleted = match.winner !== null
  
  return (
    <div className="bg-background border rounded-lg p-2 w-48 text-sm">
      <div className={`flex items-center justify-between p-1.5 rounded ${
        match.winner === match.team1 ? 'bg-green-100 dark:bg-green-900' : ''
      }`}>
        <span className={match.winner === match.team1 ? 'font-semibold' : ''}>
          {match.team1}
        </span>
        {match.score1 !== null && <span className="font-mono">{match.score1}</span>}
      </div>
      <div className={`flex items-center justify-between p-1.5 rounded ${
        match.winner === match.team2 ? 'bg-green-100 dark:bg-green-900' : ''
      }`}>
        <span className={match.winner === match.team2 ? 'font-semibold' : ''}>
          {match.team2}
        </span>
        {match.score2 !== null && <span className="font-mono">{match.score2}</span>}
      </div>
    </div>
  )
}

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const eventId = params.id as string
  
  const [showRegisterDialog, setShowRegisterDialog] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [event, setEvent] = useState<Tournament | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load event data
  useEffect(() => {
    // TODO: Fetch event from Supabase using eventId
    setIsLoading(false)
  }, [eventId])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading event...</div>
  }

  if (!event) {
    return <div className="flex items-center justify-center min-h-screen">Event not found</div>
  }

  const spotsLeft = event.maxParticipants - event.currentParticipants
  const registrationProgress = (event.currentParticipants / event.maxParticipants) * 100
  const daysUntilEvent = Math.ceil((event.startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const daysUntilDeadline = Math.ceil((event.registrationDeadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  const handleRegister = async () => {
    setIsRegistering(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsRegistering(false)
    setShowRegisterDialog(false)
    // Show success toast
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Badge className={eventTypeColors[event.eventType]}>Tournament</Badge>
            <Badge variant="outline" className="bg-green-100 text-green-800">
              Registration Open
            </Badge>
          </div>
          <h1 className="text-2xl font-bold">{event.title}</h1>
        </div>
        <Button variant="outline" size="icon">
          <Share2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="brackets">Brackets</TabsTrigger>
              <TabsTrigger value="participants">Participants</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-6 mt-6">
              {/* Hero Image Placeholder */}
              <div className="h-64 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Trophy className="h-20 w-20 text-primary/40" />
              </div>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About This Event</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </CardContent>
              </Card>

              {/* Categories */}
              {event.categories && (
                <Card>
                  <CardHeader>
                    <CardTitle>Categories</CardTitle>
                    <CardDescription>Choose your category when registering</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {event.categories.map((category) => (
                        <div 
                          key={category.id}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{category.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {category.matchType === 'singles' ? 'Singles' : 
                               category.matchType === 'doubles' ? 'Doubles' : 'Mixed Doubles'} • {category.skillLevel}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{category.currentTeams}/{category.maxTeams}</p>
                            <p className="text-xs text-muted-foreground">registered</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Rules */}
              {event.rules && (
                <Card>
                  <CardHeader>
                    <CardTitle>Rules & Guidelines</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <pre className="whitespace-pre-wrap font-sans text-muted-foreground">
                        {event.rules}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Prizes */}
              {event.prizes && event.prizes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Prizes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      {event.prizes.map((prize) => (
                        <div 
                          key={prize.position}
                          className={`p-4 rounded-lg text-center ${
                            prize.position === 1 ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                            prize.position === 2 ? 'bg-gray-100 dark:bg-gray-800' :
                            'bg-orange-100 dark:bg-orange-900/30'
                          }`}
                        >
                          <Trophy className={`h-8 w-8 mx-auto mb-2 ${
                            prize.position === 1 ? 'text-yellow-600' :
                            prize.position === 2 ? 'text-gray-500' :
                            'text-orange-600'
                          }`} />
                          <p className="font-semibold">{prize.title}</p>
                          <p className="text-2xl font-bold">${prize.value}</p>
                          <p className="text-xs text-muted-foreground">{prize.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="brackets" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tournament Bracket</CardTitle>
                  <CardDescription>Men&apos;s Singles - Open Category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center py-12 text-muted-foreground">
                    <p>Tournament bracket data will be available once matches begin</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="participants" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Registered Participants</CardTitle>
                  <CardDescription>
                    {event.currentParticipants} of {event.maxParticipants} spots filled
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 md:grid-cols-2">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                          {String.fromCharCode(65 + i)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">Player {String.fromCharCode(65 + i)}</p>
                          <p className="text-xs text-muted-foreground">1450 ELO</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {event.currentParticipants > 10 && (
                    <Button variant="outline" className="w-full mt-4">
                      View All {event.currentParticipants} Participants
                    </Button>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Registration Card */}
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Registration</span>
                <span className="text-2xl">${event.entryFee}</span>
              </CardTitle>
              {event.memberDiscount > 0 && (
                <CardDescription>
                  Members save {event.memberDiscount}% (${Math.round(event.entryFee * event.memberDiscount / 100)})
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Spots filled</span>
                  <span>{event.currentParticipants}/{event.maxParticipants}</span>
                </div>
                <Progress value={registrationProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {spotsLeft} spots remaining
                </p>
              </div>

              <Separator />

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {event.startDate.toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Starts at 9:00 AM</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{event.location}</span>
                </div>
              </div>

              <Separator />

              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <p className="text-sm font-medium flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Registration closes in {daysUntilDeadline} days
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Deadline: {event.registrationDeadline.toLocaleDateString()}
                </p>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={() => setShowRegisterDialog(true)}
              >
                Register Now
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Registration Dialog */}
      <Dialog open={showRegisterDialog} onOpenChange={setShowRegisterDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register for {event.title}</DialogTitle>
            <DialogDescription>
              Complete your registration for this tournament
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Category *</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  {event.categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name} ({cat.maxTeams - cat.currentTeams} spots left)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="p-4 bg-muted rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>Entry Fee</span>
                <span>${event.entryFee}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600">
                <span>Member Discount (20%)</span>
                <span>-${Math.round(event.entryFee * 0.2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${event.entryFee - Math.round(event.entryFee * 0.2)}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 mt-0.5 text-green-600" />
              <span>I agree to the tournament rules and guidelines</span>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRegisterDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRegister} disabled={!selectedCategory || isRegistering}>
              <CreditCard className="mr-2 h-4 w-4" />
              {isRegistering ? 'Processing...' : 'Pay & Register'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
