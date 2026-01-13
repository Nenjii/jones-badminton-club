import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Sample news data - would come from database
const newsItems = [
  {
    id: '1',
    title: '2026 League of Smashers Season Announced',
    excerpt: 'Mark your calendars! The new season kicks off in February with exciting new divisions and prize pools.',
    date: '2026-01-10',
    category: 'Announcements',
    image: null,
  },
  {
    id: '2',
    title: 'New Digital Umpire Features Released',
    excerpt: 'Our scoring system now includes match statistics, player analytics, and spectator chat functionality.',
    date: '2026-01-05',
    category: 'Updates',
    image: null,
  },
  {
    id: '3',
    title: 'Holiday Tournament Results',
    excerpt: 'Congratulations to all winners of our Christmas Cup tournament! Check out the full results and highlights.',
    date: '2025-12-28',
    category: 'Results',
    image: null,
  },
  {
    id: '4',
    title: 'New Coaching Programs for 2026',
    excerpt: 'We\'re introducing beginner, intermediate, and competitive coaching tracks starting next month.',
    date: '2025-12-20',
    category: 'Programs',
    image: null,
  },
  {
    id: '5',
    title: 'Court Maintenance Schedule',
    excerpt: 'Courts 3 and 4 will undergo maintenance from January 15-17. Plan your bookings accordingly.',
    date: '2025-12-15',
    category: 'Notice',
    image: null,
  },
]

const categories = ['All', 'Announcements', 'Updates', 'Results', 'Programs', 'Notice']

export default function NewsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              News & Updates
            </h1>
            <p className="text-lg text-white/60">
              Stay updated with latest announcements and updates.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-court-500/10 bg-navy-900/30">
        <div className="container">
          <div className="flex gap-2 overflow-x-auto py-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  category === 'All' 
                    ? 'bg-volt-400 text-navy-900' 
                    : 'bg-white/10 text-white/70 hover:bg-court-500/15 hover:text-court-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Bento Grid */}
      <section className="py-6 md:py-8">
        <div className="container">
          {/* Smart Grid with orphan handling */}
          {(() => {
            const columns = 3
            const totalItems = newsItems.length
            const remainder = totalItems % columns
            const fullRowItems = totalItems - remainder
            
            return (
              <>
                {/* Full rows - standard 3 column grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {newsItems.slice(0, fullRowItems).map((item) => (
                    <article key={item.id} className="glass-card overflow-hidden hover:border-court-500/50 transition-all duration-300">
                      <div className="h-48 bg-navy-800/50 flex items-center justify-center">
                        <span className="text-5xl">🏸</span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="badge-court">{item.category}</span>
                          <span className="text-white/50 text-sm flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(item.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-white mb-2 line-clamp-2">
                          {item.title}
                        </h2>
                        <p className="text-white/60 text-sm mb-4 line-clamp-3">
                          {item.excerpt}
                        </p>
                        <Link 
                          href={`/news/${item.id}`}
                          className="text-court-400 hover:text-court-300 font-medium text-sm inline-flex items-center gap-1"
                        >
                          Read More
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
                
                {/* Orphan row - items expand to fill width */}
                {remainder > 0 && (
                  <div 
                    className="grid gap-6 mt-6"
                    style={{
                      gridTemplateColumns: `repeat(${remainder}, 1fr)`
                    }}
                  >
                    {newsItems.slice(fullRowItems).map((item) => (
                      <article key={item.id} className="glass-card overflow-hidden hover:border-court-500/50 transition-all duration-300">
                        <div className="h-48 bg-navy-800/50 flex items-center justify-center">
                          <span className="text-5xl">🏸</span>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="badge-court">{item.category}</span>
                            <span className="text-white/50 text-sm flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(item.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <h2 className="text-lg font-bold text-white mb-2 line-clamp-2">
                            {item.title}
                          </h2>
                          <p className="text-white/60 text-sm mb-4 line-clamp-3">
                            {item.excerpt}
                          </p>
                          <Link 
                            href={`/news/${item.id}`}
                            className="text-court-400 hover:text-court-300 font-medium text-sm inline-flex items-center gap-1"
                          >
                            Read More
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )
          })()}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" className="btn-ghost-white">
              Load More News
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-6 md:py-8 bg-navy-900/30">
        <div className="container">
          <div className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Stay in the Loop
            </h2>
            <p className="text-white/60 mb-6">
              Subscribe to our newsletter to receive the latest news, tournament updates, 
              and exclusive offers directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-pro flex-1"
              />
              <Button className="btn-volt rounded-lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
