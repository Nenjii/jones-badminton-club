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
  Menu,
  Home,
  Settings,
  LogOut,
  Activity,
  CalendarDays,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'
import { useAuth } from '@/components/providers/auth-provider'

const sidebarRoutes = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/bookings/new', label: 'Book Court', icon: Calendar },
  { href: '/coaching', label: 'Book Lesson', icon: GraduationCap },
  { href: '/bookings', label: 'My Bookings', icon: CalendarDays },
  { href: '/court-status', label: 'Court Status', icon: Activity },
  { href: '/profile', label: 'Profile', icon: User },
]

export function MobileDashboardNav() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  
  const isAdmin = profile?.role === 'admin' || profile?.role === 'officer'
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="md:hidden flex items-center justify-between border-b bg-background px-4 h-14">
      <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
        <span className="text-xl">🏸</span>
        <span>Jones Club</span>
      </Link>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="flex items-center gap-2">
              <span className="text-xl">🏸</span>
              Jones Club
            </SheetTitle>
          </SheetHeader>
          
          {/* User Info */}
          {user && profile && (
            <div className="p-4 bg-muted/50">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={profile.avatar_url || ''} alt={profile.full_name || ''} />
                  <AvatarFallback>
                    {profile.full_name ? getInitials(profile.full_name) : 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{profile.full_name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  {profile.role && profile.role !== 'guest' && (
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {profile.role.charAt(0).toUpperCase() + profile.role.slice(1)}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          )}
          
          <nav className="flex flex-col gap-1 p-4">
            {sidebarRoutes.map((route) => {
              const isActive = pathname === route.href || pathname.startsWith(route.href + '/')
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <route.icon className="h-4 w-4" />
                  <span>{route.label}</span>
                </Link>
              )
            })}
            
            {/* Admin Link */}
            {isAdmin && (
              <>
                <Separator className="my-2" />
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-cyan-400 hover:bg-cyan-400/10"
                >
                  <Settings className="h-4 w-4" />
                  <span>CMS Admin</span>
                  <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0 h-5 bg-cyan-500/20 text-cyan-400 border-0">
                    Admin
                  </Badge>
                </Link>
              </>
            )}
            
            <Separator className="my-2" />
            
            {/* Back to Home */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Home className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            
            {/* Sign Out */}
            <button
              onClick={() => {
                signOut()
                setIsOpen(false)
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
