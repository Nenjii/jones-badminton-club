import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-12 md:py-16 lg:py-20">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center rounded-full bg-court-500/15 border border-court-500/30 px-4 py-1.5 text-sm">
              <span className="text-court-400 font-medium uppercase tracking-wider">
                Welcome
              </span>
            </div>
            
            {/* Main Title */}
            <h1 className="hero-title font-display mb-4">
              WHERE CHAMPIONS
              <span className="block text-gradient-court">PLAY</span>
            </h1>
            
            {/* Tagline */}
            <p className="mb-4 text-white/80 text-lg font-medium">
              League of Smashers
            </p>
            
            {/* Description */}
            <p className="mb-10 text-lg text-white/60 md:text-xl max-w-2xl mx-auto">
              Your badminton club management platform
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="btn-volt px-8 py-6 text-lg rounded-lg">
                  Become a Member
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/bookings/new">
                <Button size="lg" variant="outline" className="btn-ghost-court px-8 py-6 text-lg rounded-lg">
                  Book a Court
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Matches Section */}
      <section className="py-8 md:py-10">
        <div className="container">
          <div className="glass-card p-8 md:p-12 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="live-dot"></span>
              <span className="text-volt-400 font-semibold uppercase tracking-wider text-sm">Live</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
              No Live Matches Right Now
            </h2>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              Ready to get a match going? Use our Digital Umpire to score your next game in real-time!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/live">
                <Button className="btn-volt rounded-lg">
                  Start Scoring a Match
                </Button>
              </Link>
              <Link href="/bookings/new">
                <Button variant="outline" className="btn-ghost-court rounded-lg">
                  Book a Court
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Court Availability Preview */}
      <section className="py-8 md:py-10 bg-navy-900/30">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Court Availability
            </h2>
            <p className="text-white/60">
              Check which courts are open right now
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-3xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((court) => {
              const isAvailable = [1, 3, 5].includes(court) // Mock availability
              return (
                <div 
                  key={court}
                  className={`p-4 rounded-lg text-center border transition-all ${
                    isAvailable 
                      ? 'bg-green-500/10 border-green-500/30 text-green-400' 
                      : 'bg-red-500/10 border-red-500/30 text-red-400'
                  }`}
                >
                  <p className="text-xs text-white/50 mb-1">Court</p>
                  <p className="text-2xl font-bold">{court}</p>
                  <p className="text-xs mt-1">{isAvailable ? 'Open' : 'In Use'}</p>
                </div>
              )
            })}
          </div>
          <div className="text-center mt-6">
            <Link href="/bookings/new">
              <Button className="btn-volt rounded-lg">
                Book a Court Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
