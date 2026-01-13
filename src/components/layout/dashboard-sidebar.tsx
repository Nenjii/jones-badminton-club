'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Calendar,
  GraduationCap,
  Users,
  CreditCard,
  User,
  Activity,
  CalendarDays,
  Home,
  Settings,
  LogOut,
  MapPin,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/providers/auth-provider'
import { Badge } from '@/components/ui/badge'

const sidebarRoutes = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/bookings/new', label: 'Book Court', icon: Calendar },
  { href: '/coaching', label: 'Book Lesson', icon: GraduationCap },
  { href: '/coaching/hit-with-pro', label: 'Book Pro', icon: Users },
  { href: '/bookings', label: 'My Bookings', icon: CalendarDays },
  { href: '/court-status', label: 'Court Status', icon: MapPin },
  { href: '/profile', label: 'Profile', icon: User },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { profile, signOut } = useAuth()
  
  const isAdmin = profile?.role === 'admin' || profile?.role === 'officer'

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 hidden md:flex flex-col border-r border-white/10 bg-arena-deep/95 backdrop-blur-xl w-56 h-screen z-50 grain-texture'
      )}
    >
      {/* Header */}
      <div className="flex h-14 items-center border-b border-white/10 px-4 relative z-10">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-lg">🏸</span>
          <span className="text-volt-400 font-semibold text-sm tracking-wide">Jones Tennis Club</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto relative z-10">
        {sidebarRoutes.map((route) => {
          const isActive = pathname === route.href || pathname.startsWith(route.href + '/')
          return (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200',
                isActive
                  ? 'bg-volt-400/15 text-volt-400'
                  : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
              )}
            >
              <route.icon className="h-[18px] w-[18px] flex-shrink-0" />
              <span>{route.label}</span>
            </Link>
          )
        })}
        
        {/* Admin Link */}
        {isAdmin && (
          <Link
            href="/admin"
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors mt-4',
              pathname.startsWith('/admin')
                ? 'bg-cyan-400/15 text-cyan-400'
                : 'text-cyan-400 hover:bg-cyan-400/10'
            )}
          >
            <Settings className="h-[18px] w-[18px] flex-shrink-0" />
            <span>CMS Admin</span>
            <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0 h-5 bg-cyan-500/20 text-cyan-400 border-0">
              Admin
            </Badge>
          </Link>
        )}
      </nav>

      {/* Membership Badge */}
      <div className="px-3 py-3 border-t border-white/10 relative z-10">
        <div className="bg-white/5 rounded-lg p-3">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Membership</p>
          <p className="text-volt-400 font-semibold text-sm">{profile?.role === 'vip' ? 'VIP' : profile?.role === 'member' ? 'Member' : 'Basic'}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">Member since Dec 2025</p>
        </div>
      </div>
    </aside>
  )
}
