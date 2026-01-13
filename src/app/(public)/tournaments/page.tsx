import Link from 'next/link'
import { Calendar, MapPin, Users, Trophy, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Sample tournament data - would come from database
const upcomingTournaments = [
  {
    id: '1',
    name: 'League of Smashers 2026 - Season Opener',
    date: '2026-02-15',
    endDate: '2026-02-16',
    location: 'Jones Badminton Club',
    categories: ['Men\'s Singles', 'Women\'s Singles', 'Men\'s Doubles', 'Women\'s Doubles', 'Mixed Doubles'],
    registrationDeadline: '2026-02-10',
    maxParticipants: 64,
    currentParticipants: 42,
    entryFee: 500,
    status: 'registration_open',
  },
  {
    id: '2',
    name: 'Valentine\'s Doubles Tournament',
    date: '2026-02-14',
    location: 'Jones Badminton Club',
    categories: ['Mixed Doubles'],
    registrationDeadline: '2026-02-12',
    maxParticipants: 32,
    currentParticipants: 28,
    entryFee: 400,
    status: 'registration_open',
  },
  {
    id: '3',
    name: 'Youth Development Cup',
    date: '2026-03-01',
    endDate: '2026-03-02',
    location: 'Jones Badminton Club',
    categories: ['U12 Singles', 'U15 Singles', 'U18 Singles'],
    registrationDeadline: '2026-02-25',
    maxParticipants: 48,
    currentParticipants: 15,
    entryFee: 300,
    status: 'registration_open',
  },
]

const pastResults = [
  {
    id: '101',
    name: 'Christmas Cup 2025',
    date: '2025-12-23',
    winner: 'Juan dela Cruz',
    category: 'Men\'s Singles',
  },
  {
    id: '102',
    name: 'Year-End Championship',
    date: '2025-12-15',
    winner: 'Maria Santos / Pedro Garcia',
    category: 'Mixed Doubles',
  },
  {
    id: '103',
    name: 'November League Finals',
    date: '2025-11-30',
    winner: 'Team Alpha',
    category: 'Team Event',
  },
]

export default function TournamentsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Tournaments
            </h1>
            <p className="text-lg text-white/60">
              Compete in club tournaments and test your skills.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-6 md:py-8">
        <div className="container">
          <h2 className="text-2xl font-display font-bold text-white mb-8">
            Upcoming Tournaments
          </h2>
          <div className="space-y-6">
            {upcomingTournaments.map((tournament) => (
              <div key={tournament.id} className="glass-card p-6 md:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Tournament Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="badge-court">
                        {tournament.status === 'registration_open' ? 'Registration Open' : 'Coming Soon'}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {tournament.name}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-white/60 text-sm mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-court-400" />
                        {new Date(tournament.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                        {tournament.endDate && ` - ${new Date(tournament.endDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                        })}`}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-court-400" />
                        {tournament.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-court-400" />
                        {tournament.currentParticipants}/{tournament.maxParticipants} participants
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tournament.categories.map((category) => (
                        <span key={category} className="px-2 py-1 bg-white/10 rounded text-xs text-white/70">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Registration Box */}
                  <div className="lg:w-64 p-4 bg-white/5 rounded-lg">
                    <div className="text-center mb-4">
                      <p className="text-white/60 text-sm mb-1">Entry Fee</p>
                      <p className="text-2xl font-bold text-white">₱{tournament.entryFee}</p>
                    </div>
                    <div className="text-center mb-4">
                      <p className="text-white/60 text-xs">Registration Deadline</p>
                      <p className="text-white text-sm">
                        {new Date(tournament.registrationDeadline).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <Link href={`/tournaments/${tournament.id}`}>
                      <Button className="btn-volt w-full rounded-lg">
                        Register Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Results */}
      <section className="py-6 md:py-8 bg-navy-900/30">
        <div className="container">
          <h2 className="text-2xl font-display font-bold text-white mb-8">
            Recent Results
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pastResults.map((result) => (
              <div key={result.id} className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-court-500/15 flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-court-400" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">{result.category}</p>
                    <h3 className="font-bold text-white mb-1">{result.name}</h3>
                    <p className="text-volt-400 font-medium">{result.winner}</p>
                    <p className="text-white/50 text-sm mt-2">
                      {new Date(result.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/tournaments/results" className="text-court-400 hover:text-court-300 font-medium inline-flex items-center gap-2">
              View All Results
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-6 md:py-8">
        <div className="container">
          <div className="glass-card-accent p-8 md:p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Want to Host a Tournament?
            </h2>
            <p className="text-white/60 mb-6">
              We welcome tournament organizers! Contact us to discuss hosting your event 
              at Jones Badminton Club.
            </p>
            <Link href="/contact">
              <Button className="btn-volt rounded-lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
