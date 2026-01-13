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
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-volt-400/30 bg-volt-400/10 px-4 py-1.5 text-sm">
              <span className="mr-2">🏸</span>
              <span className="text-volt-400 font-medium uppercase tracking-wider">Welcome to the arena</span>
            </div>
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl font-display">
              YOUR GAME,{' '}
              <span className="text-gradient-animated">
                ELEVATED
              </span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
              Jones Badminton Club is your all-in-one platform for court bookings, live scoring, 
              player matchmaking, and more. Join our community today!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="btn-volt px-8 py-6 text-lg">
                  GET STARTED
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/bookings/new">
                <Button size="lg" variant="outline" className="btn-ghost-cyan px-8 py-6 text-lg">
                  BOOK A COURT
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-white/10 bg-arena-deep/50 backdrop-blur-sm py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-36">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 font-display">
              EVERYTHING YOU NEED
            </h2>
            <p className="text-muted-foreground text-lg">
              From booking courts to tracking your ranking, we&apos;ve got all the tools to enhance your badminton experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="glass-card border-white/10 hover:border-volt-400/30 transition-all duration-300 hover:translate-y-[-4px]">
                <CardHeader>
                  <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-volt-400/10 border border-volt-400/20">
                    <feature.icon className="h-6 w-6 text-volt-400" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-volt-400 py-20 relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, #020617 25%, transparent 25%), linear-gradient(-45deg, #020617 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #020617 75%), linear-gradient(-45deg, transparent 75%, #020617 75%)`,
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
          }} />
        </div>
        <div className="container relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 font-display text-arena-abyss">
              READY TO PLAY?
            </h2>
            <p className="mb-8 text-arena-deep/80 text-lg">
              Join Jones Badminton Club today and start booking courts, joining tournaments, 
              and connecting with other players.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-arena-abyss text-volt-400 hover:bg-arena-deep px-8 py-6 uppercase tracking-wider font-bold">
                  Create Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/membership">
                <Button size="lg" variant="outline" className="border-arena-abyss/30 text-arena-abyss hover:bg-arena-abyss/10 px-8 py-6 uppercase tracking-wider">
                  View Memberships
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Section Teaser */}
      <section className="py-24 md:py-36">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-volt-400/30 bg-volt-400/10 px-4 py-1.5 text-sm">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-volt-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-volt-400"></span>
                </span>
                <span className="text-volt-400 font-medium uppercase tracking-wider">Live Now</span>
              </div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 font-display">
                REAL-TIME UPDATES
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Stay connected with what&apos;s happening at the club. View live match scores, 
                check the queue, and see court availability—all updated in real-time.
              </p>
              <Link href="/live">
                <Button variant="outline" className="btn-ghost-volt">
                  VIEW LIVE BOARD
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="glass-card-neon aspect-video p-6">
                <div className="h-full rounded-lg bg-arena-abyss/80 backdrop-blur p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">Court 1</span>
                      <span className="badge-volt">● LIVE</span>
                    </div>
                    <div className="flex items-center justify-between text-3xl md:text-4xl font-bold font-display">
                      <span className="text-foreground">Team A</span>
                      <span className="text-volt-400 neon-glow">21 - 18</span>
                      <span className="text-muted-foreground">Team B</span>
                    </div>
                    <div className="text-sm text-cyan-400 text-center uppercase tracking-wider">Set 2</div>
                  </div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-volt-400/10 blur-3xl rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
