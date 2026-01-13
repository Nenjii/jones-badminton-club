import Link from 'next/link'
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig } from '@/constants/config'

const footerLinks = {
  club: [
    { href: '/about', label: 'About Us' },
    { href: '/officers', label: 'Officers' },
    { href: '/membership', label: 'Membership' },
  ],
  play: [
    { href: '/bookings/new', label: 'Book a Court' },
    { href: '/tournaments', label: 'Tournaments' },
    { href: '/coaching', label: 'Coaching' },
  ],
  resources: [
    { href: '/news', label: 'News' },
    { href: '/live', label: 'Digital Umpire' },
    { href: '/queue', label: 'Queue System' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-court-500/10 bg-navy-950/90 backdrop-blur-xl relative z-10">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4 group">
              <span className="text-3xl">🏸</span>
              <div>
                <span className="font-bold text-xl text-white font-display tracking-wide">JONES</span>
                <span className="text-court-500 font-display text-sm ml-1">BADMINTON</span>
              </div>
            </Link>
            <p className="text-sm text-white/60 mb-2">
              League of Smashers
            </p>
            <p className="text-sm text-white/60 mb-4">
              Est. 2022 — Where passion meets precision.
            </p>
            <div className="flex space-x-4">
              <a
                href={siteConfig.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-court-400 transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-court-400 transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          {/* Club Links */}
          <div>
            <h3 className="font-semibold mb-4 text-court-500 uppercase tracking-wider text-sm">Club</h3>
            <ul className="space-y-2">
              {footerLinks.club.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-court-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Play Links */}
          <div>
            <h3 className="font-semibold mb-4 text-court-500 uppercase tracking-wider text-sm">Play</h3>
            <ul className="space-y-2">
              {footerLinks.play.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-court-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-court-500 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-court-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/60">
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-court-500" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-sm text-white/60 hover:text-court-400 transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-court-500" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-white/60 hover:text-court-400 transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-court-500/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-white/50">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-sm text-white/50 hover:text-court-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-white/50 hover:text-court-400 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
