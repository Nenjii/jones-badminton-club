import { Trophy, Users, Calendar, Target } from 'lucide-react'

const milestones = [
  { year: '2022', title: 'Club Founded', description: 'Jones Badminton Club was established with a vision to promote badminton in the community.' },
  { year: '2023', title: 'First Tournament', description: 'Hosted our inaugural "League of Smashers" tournament with 50+ participants.' },
  { year: '2024', title: 'Expansion', description: 'Expanded to 6 courts and introduced the Digital Umpire system.' },
  { year: '2025', title: 'Growing Community', description: 'Reached 200+ active members and hosted national-level competitions.' },
]

const values = [
  {
    icon: Trophy,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, from court maintenance to tournament organization.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building a welcoming community where players of all levels can grow and enjoy the sport.',
  },
  {
    icon: Calendar,
    title: 'Accessibility',
    description: 'Making badminton accessible through flexible booking, coaching, and membership options.',
  },
  {
    icon: Target,
    title: 'Development',
    description: 'Committed to developing players through coaching programs and competitive opportunities.',
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              About Jones Badminton Club
            </h1>
            <p className="text-lg text-white/60">
              Learn more about our club, mission, and community.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-8 md:py-10 bg-navy-900/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-6">Our Mission</h2>
              <p className="text-white/70 mb-4">
                To create a premier badminton facility that serves as a hub for players, 
                coaches, and enthusiasts. We aim to foster a love for badminton through 
                quality facilities, professional coaching, and a supportive community.
              </p>
              <p className="text-white/70">
                Whether you&apos;re picking up a racket for the first time or training 
                for competitive play, Jones Badminton Club provides the environment 
                and resources you need to excel.
              </p>
            </div>
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white mb-4">What We Offer</h3>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  6 Professional-grade courts
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  Digital Umpire for live scoring
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  Certified coaching programs
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  Regular tournaments and leagues
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  Online booking system
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-court-400">✓</span>
                  Pro shop with quality equipment
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-8 md:py-10">
        <div className="container">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="glass-card p-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-court-500/15 border border-court-500/30 mb-4">
                  <value.icon className="h-6 w-6 text-court-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-white/60 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-8 md:py-10 bg-navy-900/30">
        <div className="container">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-12">
            Our Journey
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-court-500 flex items-center justify-center text-white font-bold text-sm">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-court-500/30 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-lg font-bold text-white mb-1">{milestone.title}</h3>
                    <p className="text-white/60">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community CTA Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
              Be Part of Our Community
            </h2>
            <p className="text-white/60 mb-8">
              Connect with fellow players, get updates on tournaments, and stay in the loop with club events.
            </p>
            <a 
              href="https://facebook.com/jonesbadmintonclub" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-volt-400 hover:bg-volt-500 text-navy-900 font-bold text-lg rounded-lg transition-all duration-300 shadow-lg shadow-volt-400/25 hover:shadow-volt-400/40">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Join our Community
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
