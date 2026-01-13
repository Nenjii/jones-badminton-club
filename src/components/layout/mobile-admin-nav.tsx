'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Calendar,
  FileText,
  LayoutDashboard,
  Megaphone,
  Settings,
  Trophy,
  Users,
  CreditCard,
  MapPin,
  Menu,
  ArrowLeft,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'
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

export function MobileAdminNav() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  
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
      <Link href="/admin" className="flex items-center gap-2 font-semibold">
        <span className="text-xl">⚙️</span>
        <span>Admin Panel</span>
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
              <span className="text-xl">⚙️</span>
              Admin Panel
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
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {profile.role === 'admin' ? 'Administrator' : 'Officer'}
                  </Badge>
                </div>
              </div>
            </div>
          )}
          
          <nav className="flex flex-col gap-1 p-4">
            {adminRoutes.map((route) => {
              const isActive = pathname === route.href || 
                (route.href !== '/admin' && pathname.startsWith(route.href))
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
            
            <Separator className="my-2" />
            
            {/* Back to Dashboard */}
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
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
