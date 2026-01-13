'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  CreditCard,
  DollarSign,
  MoreHorizontal,
  TrendingUp,
  Trophy,
  Users,
  RefreshCw,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createClient } from '@/lib/supabase/client'

interface DashboardStats {
  totalMembers: number
  activeMembers: number
  newMembersThisMonth: number
  memberGrowthPercent: number
  totalRevenue: number
  revenueThisMonth: number
  revenueGrowthPercent: number
  totalBookings: number
  bookingsThisMonth: number
  averageCourtUtilization: number
}

function StatCard({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon,
  prefix = '',
  suffix = '',
  loading = false
}: { 
  title: string
  value: number | string
  change?: number
  changeType?: 'positive' | 'negative'
  icon: React.ElementType
  prefix?: string
  suffix?: string
  loading?: boolean
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-8 w-24 bg-muted animate-pulse rounded" />
        ) : (
          <>
            <div className="text-2xl font-bold">
              {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
            </div>
            {change !== undefined && (
              <p className={`text-xs flex items-center gap-1 ${
                changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {changeType === 'positive' ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {change}% from last month
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default function AdminDashboardPage() {
  const [timeRange, setTimeRange] = useState('month')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 0,
    activeMembers: 0,
    newMembersThisMonth: 0,
    memberGrowthPercent: 0,
    totalRevenue: 0,
    revenueThisMonth: 0,
    revenueGrowthPercent: 0,
    totalBookings: 0,
    bookingsThisMonth: 0,
    averageCourtUtilization: 0,
  })
  const [recentActivity, setRecentActivity] = useState<Array<{
    id: string
    type: string
    message: string
    time: string
  }>>([])
  const [upcomingEvents, setUpcomingEvents] = useState<Array<{
    id: string
    title: string
    date: string
    participants: number
    maxParticipants: number
  }>>([])

  const supabase = createClient()

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true)
      try {
        // Fetch total members count
        const { count: membersCount } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true })
        
        // Fetch bookings count
        const { count: bookingsCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })

        // Update stats with real data
        setStats(prev => ({
          ...prev,
          totalMembers: membersCount || 0,
          totalBookings: bookingsCount || 0,
        }))
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [timeRange])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of club performance and key metrics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Activity className="h-3 w-3" />
            Live
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                This {timeRange}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setTimeRange('week')}>This week</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimeRange('month')}>This month</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimeRange('quarter')}>This quarter</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimeRange('year')}>This year</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Members"
          value={stats.totalMembers}
          icon={Users}
          loading={loading}
        />
        <StatCard
          title="Revenue This Month"
          value={stats.revenueThisMonth}
          icon={DollarSign}
          prefix="₱"
          loading={loading}
        />
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={Calendar}
          loading={loading}
        />
        <StatCard
          title="Court Utilization"
          value={stats.averageCourtUtilization}
          icon={TrendingUp}
          suffix="%"
          loading={loading}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Left Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Revenue Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue breakdown by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-white/10">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Connect to payment data to display revenue chart
                  </p>
                  <Button variant="outline" size="sm" className="mt-3">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Sync Payments
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Membership Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Membership Distribution</CardTitle>
              <CardDescription>Breakdown by membership tier</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-white/10">
                <div className="text-center">
                  <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Member data will appear here
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Activity</CardTitle>
                <Button variant="ghost" size="sm">View all</Button>
              </div>
            </CardHeader>
            <CardContent>
              {recentActivity.length > 0 ? (
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[200px] flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-white/10">
                  <div className="text-center">
                    <Activity className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No recent activity</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Events</CardTitle>
                <Link href="/admin/events">
                  <Button variant="ghost" size="sm">Manage</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <Badge variant={event.participants >= event.maxParticipants ? 'destructive' : 'secondary'}>
                        {event.participants}/{event.maxParticipants}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[150px] flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-white/10">
                  <div className="text-center">
                    <Trophy className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No upcoming events</p>
                    <Link href="/admin/events/new">
                      <Button variant="outline" size="sm" className="mt-2">
                        Create Event
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Link href="/admin/events/new">
                <Button variant="outline" className="w-full justify-start">
                  <Trophy className="mr-2 h-4 w-4" />
                  New Event
                </Button>
              </Link>
              <Link href="/admin/announcements/new">
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="mr-2 h-4 w-4" />
                  Announcement
                </Button>
              </Link>
              <Link href="/admin/members">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  View Members
                </Button>
              </Link>
              <Link href="/admin/reports">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Reports
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
