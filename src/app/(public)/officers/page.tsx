import { Mail, Phone } from 'lucide-react'

// Sample officers data - would come from database
const officers = [
  {
    id: '1',
    name: 'Juan dela Cruz',
    position: 'Club President',
    image: null,
    bio: 'Founded Jones Badminton Club in 2022 with a vision to promote badminton in the community.',
    email: 'president@jonesbadmintonclub.com',
    phone: '+63 XXX XXX XXXX',
  },
  {
    id: '2',
    name: 'Maria Santos',
    position: 'Vice President',
    image: null,
    bio: 'Former national player with 15 years of competitive experience. Oversees tournament operations.',
    email: 'vp@jonesbadmintonclub.com',
  },
  {
    id: '3',
    name: 'Pedro Garcia',
    position: 'Secretary',
    image: null,
    bio: 'Manages club administration, membership records, and communications.',
    email: 'secretary@jonesbadmintonclub.com',
  },
  {
    id: '4',
    name: 'Ana Reyes',
    position: 'Treasurer',
    image: null,
    bio: 'Handles club finances, budgeting, and financial planning.',
    email: 'treasurer@jonesbadmintonclub.com',
  },
  {
    id: '5',
    name: 'Carlos Mendoza',
    position: 'Head Coach',
    image: null,
    bio: 'Certified BWF coach with expertise in player development and competitive training.',
    email: 'coaching@jonesbadmintonclub.com',
  },
  {
    id: '6',
    name: 'Lisa Tan',
    position: 'Events Coordinator',
    image: null,
    bio: 'Organizes tournaments, social events, and community outreach programs.',
    email: 'events@jonesbadmintonclub.com',
  },
]

export default function OfficersPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Club Officers
            </h1>
            <p className="text-lg text-white/60">
              Meet the dedicated team behind Jones Badminton Club.
            </p>
          </div>
        </div>
      </section>

      {/* Officers Grid */}
      <section className="py-6 md:py-8">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {officers.map((officer) => (
              <div key={officer.id} className="glass-card p-6 text-center hover:border-court-500/50 transition-colors">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-navy-800/50 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">👤</span>
                </div>
                
                {/* Info */}
                <h3 className="text-xl font-bold text-white mb-1">{officer.name}</h3>
                <p className="text-court-400 font-medium mb-3">{officer.position}</p>
                <p className="text-white/60 text-sm mb-4">{officer.bio}</p>
                
                {/* Contact */}
                <div className="flex flex-col items-center gap-2 text-sm">
                  {officer.email && (
                    <a 
                      href={`mailto:${officer.email}`}
                      className="text-white/60 hover:text-court-400 transition-colors flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      {officer.email}
                    </a>
                  )}
                  {officer.phone && (
                    <a 
                      href={`tel:${officer.phone}`}
                      className="text-white/60 hover:text-court-400 transition-colors flex items-center gap-2"
                    >
                      <Phone className="h-4 w-4" />
                      {officer.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="py-6 md:py-8 bg-navy-900/30">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Interested in Joining the Team?
            </h2>
            <p className="text-white/60 mb-6">
              We&apos;re always looking for passionate individuals to help grow our club. 
              If you&apos;re interested in volunteering or becoming an officer, reach out to us!
            </p>
            <a 
              href="mailto:info@jonesbadmintonclub.com"
              className="inline-flex items-center gap-2 text-court-400 hover:text-court-300 font-medium"
            >
              <Mail className="h-5 w-5" />
              info@jonesbadmintonclub.com
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
