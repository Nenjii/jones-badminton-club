'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Calendar,
  FileText,
  LayoutDashboard,
  Megaphone,
  Settings,
  Trophy,
  Users,
  CreditCard,
  MapPin,
  ArrowLeft,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/providers/auth-provider'

const adminRoutes = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/members', label: 'Members', icon: Users },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/courts', label: 'Courts', icon: MapPin },
  { href: '/admin/events', label: 'Events', icon: Trophy },
  { href: '/admin/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/reports', label: 'Reports', icon: FileText },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const { signOut } = useAuth()

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 hidden md:flex flex-col border-r border-white/10 bg-arena-deep/95 backdrop-blur-xl w-56 h-screen z-50 grain-texture'
      )}
    >
      {/* Header */}
      <div className="flex h-14 items-center border-b border-white/10 px-4 relative z-10">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-lg">⚙️</span>
          <span className="text-cyan-400 font-semibold text-sm tracking-wide">CMS Admin</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto relative z-10">
        {adminRoutes.map((route) => {
          const isActive = pathname === route.href || 
            (route.href !== '/admin' && pathname.startsWith(route.href))
          return (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200',
                isActive
                  ? 'bg-cyan-400/15 text-cyan-400'
                  : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
              )}
            >
              <route.icon className="h-[18px] w-[18px] flex-shrink-0" />
              <span>{route.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-white/10 p-3 space-y-1 relative z-10">
        {/* Back to Dashboard */}
        <Link
          href="/dashboard"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
            'text-volt-400 hover:bg-volt-400/10'
          )}
        >
          <ArrowLeft className="h-[18px] w-[18px] flex-shrink-0" />
          <span>Back to Dashboard</span>
        </Link>
        
        {/* Sign Out */}
        <button
          onClick={() => signOut()}
          className={cn(
            'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
            'text-red-400 hover:bg-red-400/10'
          )}
        >
          <LogOut className="h-[18px] w-[18px] flex-shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
