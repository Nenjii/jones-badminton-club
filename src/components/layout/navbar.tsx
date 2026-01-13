'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, LogOut, LayoutDashboard, Settings, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/components/providers/auth-provider'
import { publicRoutes } from '@/constants/config'

// Mock court availability - in production, fetch from DB
function useCourtAvailability() {
  const [available, setAvailable] = useState(3)
  const [total] = useState(6)
  
  // Mock: simulate changing availability
  useEffect(() => {
    const interval = setInterval(() => {
      setAvailable(Math.floor(Math.random() * 4) + 2) // 2-5 courts available
    }, 30000)
    return () => clearInterval(interval)
  }, [])
  
  return { available, total, isFull: available === 0 }
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, profile, signOut, isLoading } = useAuth()
  const pathname = usePathname()
  const { available, total, isFull } = useCourtAvailability()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
  
  const isAdmin = profile?.role === 'admin' || profile?.role === 'officer'
  
  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full navbar-pro">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <span className="text-2xl">🏸</span>
          <div className="hidden sm:block">
            <span className="font-bold text-xl text-white font-display tracking-wide">
              JONES
            </span>
            <span className="text-court-500 font-display text-sm ml-1">
              BADMINTON
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {publicRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={`nav-link transition-colors ${
                isActiveRoute(route.href) 
                  ? 'text-volt-400 font-semibold' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {route.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons / User Menu */}
        <div className="flex items-center space-x-4">
          {isLoading ? (
            <div className="h-8 w-8 rounded-full bg-white/20 animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-2 ring-court-500/50 hover:ring-court-500">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={profile?.avatar_url || ''} alt={profile?.full_name || ''} />
                    <AvatarFallback className="bg-navy-800 text-white">
                      {profile?.full_name ? getInitials(profile.full_name) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-navy-900/95 backdrop-blur-xl border-court-500/20" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-medium leading-none text-white">{profile?.full_name}</p>
                  <p className="text-xs leading-none text-white/60">{user.email}</p>
                </div>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer text-white hover:text-court-400">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="cursor-pointer text-white hover:text-court-400">
                      <Settings className="mr-2 h-4 w-4" />
                      Admin Panel
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer text-red-400 hover:text-red-300">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center space-x-3">
              {/* Active Court Widget */}
              <button className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isFull 
                  ? 'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25' 
                  : 'bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25'
              }`}>
                <Circle className={`h-2 w-2 fill-current ${isFull ? 'text-red-400' : 'text-green-400 animate-pulse'}`} />
                <span className="hidden md:inline">
                  {isFull ? 'Full' : `${available}/${total}`}
                </span>
              </button>
              <Link href="/register">
                <Button size="sm" className="btn-volt px-4 py-2 rounded-lg">
                  Become a Member
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] p-0 bg-navy-900/98 backdrop-blur-xl border-court-500/10">
              <SheetHeader className="p-4 border-b border-court-500/10">
                <div className="flex items-center justify-between">
                  <SheetTitle className="flex items-center gap-2 text-white">
                    <span className="text-2xl">🏸</span>
                    <span>JONES</span>
                    <span className="text-court-500 text-sm">BADMINTON</span>
                  </SheetTitle>
                </div>
              </SheetHeader>
              
              <div className="flex flex-col h-[calc(100%-65px)]">
                {/* User info section */}
                {user && profile && (
                  <div className="p-4 bg-court-500/5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 ring-2 ring-court-500/50">
                        <AvatarImage src={profile.avatar_url || ''} alt={profile.full_name || ''} />
                        <AvatarFallback className="bg-navy-800 text-white">
                          {profile.full_name ? getInitials(profile.full_name) : 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate text-white">{profile.full_name}</p>
                        <p className="text-sm text-white/60 truncate">{user.email}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-1">
                    {publicRoutes.map((route) => (
                      <Link
                        key={route.href}
                        href={route.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                          isActiveRoute(route.href)
                            ? 'bg-volt-400/15 text-volt-400 font-semibold border border-volt-400/30'
                            : 'hover:bg-court-500/10 text-white/80 hover:text-court-400'
                        }`}
                      >
                        <span className="font-medium uppercase tracking-wide text-sm">{route.label}</span>
                      </Link>
                    ))}
                    
                    {user && (
                      <>
                        <Separator className="my-3 bg-court-500/10" />
                        <Link
                          href="/dashboard"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 px-3 py-3 rounded-lg bg-volt-400 text-navy-900 font-bold"
                        >
                          <LayoutDashboard className="h-5 w-5" />
                          <span className="font-medium uppercase tracking-wide">Dashboard</span>
                        </Link>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-3 py-3 rounded-lg text-court-400 hover:bg-court-500/10"
                          >
                            <Settings className="h-5 w-5" />
                            <span className="font-medium uppercase tracking-wide">Admin Panel</span>
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                </nav>

                {/* Footer Actions */}
                <div className="p-4 border-t border-court-500/10 mt-auto">
                  {user ? (
                    <Button 
                      variant="outline" 
                      className="w-full text-red-400 border-red-400/50 hover:bg-red-400/10"
                      onClick={() => {
                        signOut()
                        setIsOpen(false)
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log Out
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <div className={`w-full p-3 rounded-lg text-sm font-medium text-center border transition-all ${
                        isFull 
                          ? 'bg-red-500/15 text-red-400 border-red-500/30' 
                          : 'bg-green-500/15 text-green-400 border-green-500/30'
                      }`}>
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <Circle className={`h-2 w-2 fill-current ${isFull ? 'text-red-400' : 'text-green-400 animate-pulse'}`} />
                          {isFull ? 'Full Capacity' : `${available}/${total} Courts`}
                        </div>
                        <span className="text-xs opacity-75">
                          {isFull ? 'All courts in use' : 'Courts available'}
                        </span>
                      </div>
                      <Link href="/register" onClick={() => setIsOpen(false)}>
                        <Button className="w-full btn-volt rounded-lg">Become a Member</Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
