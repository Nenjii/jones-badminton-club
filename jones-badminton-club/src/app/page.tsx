import Link from 'next/link'
import { ArrowRight, Calendar, Users, Trophy, Clock, Star, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Calendar,
    title: 'Easy Court Booking',
    description: 'Reserve courts online 24/7. Get instant confirmation and QR codes for quick check-in.',
  },
  {
    icon: Users,
    title: 'Digital Queue System',
    description: 'Join the queue from your phone. Get notified when it\'s your turn to play.',
  },
  {
    icon: Trophy,
    title: 'Live Scoring',
    description: 'Real-time match scores visible to everyone. Perfect for tournaments and club nights.',
  },
  {
    icon: Clock,
    title: 'Coaching Sessions',
    description: 'Book sessions with certified coaches. Improve your game with personalized training.',
  },
  {
    icon: Star,
    title: 'ELO Rankings',
    description: 'Track your progress on our leaderboard. Compete with other club members.',
  },
  {
    icon: Zap,
    title: 'Find Players',
    description: 'Looking for a game? Match with other players available to play right now.',
  },
]

const stats = [
  { value: '6', label: 'Courts' },
  { value: '500+', label: 'Members' },
  { value: '1000+', label: 'Monthly Games' },
  { value: '10+', label: 'Tournaments/Year' },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-yellow-50 dark:from-green-950 dark:via-background dark:to-yellow-950">
        <div className="container relative z-10 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm">
              <span className="mr-2">🏸</span>
              <span className="text-muted-foreground">Welcome to the club</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Your Game,{' '}
              <span className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
                Elevated
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Jones Badminton Club is your all-in-one platform for court bookings, live scoring, 
              player matchmaking, and more. Join our community today!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/bookings/new">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Book a Court
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute top-1/4 right-0 translate-x-1/2 h-96 w-96 rounded-full bg-yellow-200/30 blur-3xl" />
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/30 py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground">
              From booking courts to tracking your ranking, we&apos;ve got all the tools to enhance your badminton experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ready to Play?
            </h2>
            <p className="mb-8 text-primary-foreground/80">
              Join Jones Badminton Club today and start booking courts, joining tournaments, 
              and connecting with other players.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  Create Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Section Teaser */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border bg-green-100 dark:bg-green-900 px-3 py-1 text-sm text-green-700 dark:text-green-300">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Live Now
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Real-Time Updates
              </h2>
              <p className="text-muted-foreground mb-6">
                Stay connected with what&apos;s happening at the club. View live match scores, 
                check the queue, and see court availability—all updated in real-time.
              </p>
              <Link href="/live">
                <Button variant="outline">
                  View Live Board
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-green-100 to-yellow-100 dark:from-green-900 dark:to-yellow-900 p-6 shadow-lg">
                <div className="h-full rounded-lg bg-background/80 backdrop-blur p-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Court 1</span>
                      <span className="text-sm text-green-600">● Live</span>
                    </div>
                    <div className="flex items-center justify-between text-2xl font-bold">
                      <span>Team A</span>
                      <span>21 - 18</span>
                      <span>Team B</span>
                    </div>
                    <div className="text-sm text-muted-foreground text-center">Set 2</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
