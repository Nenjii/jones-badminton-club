'use client'

import { useState } from 'react'
import Link from 'next/link'
import { format, isPast, isFuture, isToday } from 'date-fns'
import {
  Calendar,
  Clock,
  MapPin,
  Plus,
  QrCode,
  X,
  ChevronRight,
  Filter,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'

// Mock booking data (will be fetched from Supabase)
const mockBookings = [
  {
    id: '1',
    court: { name: 'Court 1', number: 1 },
    date: new Date(Date.now() + 1000 * 60 * 60 * 24), // Tomorrow
    startTime: '14:00',
    endTime: '15:00',
    status: 'confirmed' as const,
    paymentStatus: 'paid' as const,
    totalAmount: 200,
    qrCode: 'BOOK-001-ABC123',
  },
  {
    id: '2',
    court: { name: 'Court 3', number: 3 },
    date: new Date(Date.now() + 1000 * 60 * 60 * 48), // Day after tomorrow
    startTime: '10:00',
    endTime: '11:00',
    status: 'pending' as const,
    paymentStatus: 'pending' as const,
    totalAmount: 200,
    qrCode: null,
  },
  {
    id: '3',
    court: { name: 'Court 2', number: 2 },
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    startTime: '16:00',
    endTime: '17:00',
    status: 'completed' as const,
    paymentStatus: 'paid' as const,
    totalAmount: 180,
    qrCode: 'BOOK-003-DEF456',
  },
  {
    id: '4',
    court: { name: 'Court 4', number: 4 },
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
    startTime: '09:00',
    endTime: '10:00',
    status: 'cancelled' as const,
    paymentStatus: 'refunded' as const,
    totalAmount: 180,
    qrCode: null,
  },
]

type BookingStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled' | 'no_show'
type PaymentStatus = 'paid' | 'pending' | 'refunded' | 'failed'

interface Booking {
  id: string
  court: { name: string; number: number }
  date: Date
  startTime: string
  endTime: string
  status: BookingStatus
  paymentStatus: PaymentStatus
  totalAmount: number
  qrCode: string | null
}

const statusColors: Record<BookingStatus, string> = {
  confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  no_show: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
}

export default function BookingsPage() {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [showQrDialog, setShowQrDialog] = useState(false)

  const upcomingBookings = mockBookings.filter(
    (b) => (isFuture(b.date) || isToday(b.date)) && b.status !== 'cancelled'
  )
  const pastBookings = mockBookings.filter(
    (b) => isPast(b.date) && !isToday(b.date)
  )
  const cancelledBookings = mockBookings.filter((b) => b.status === 'cancelled')

  const handleCancelBooking = async () => {
    if (!selectedBooking) return
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    toast.success('Booking cancelled', {
      description: 'Your refund will be processed within 3-5 business days.',
    })
    setShowCancelDialog(false)
    setSelectedBooking(null)
  }

  const BookingCard = ({ booking }: { booking: Booking }) => {
    const isUpcoming = isFuture(booking.date) || isToday(booking.date)
    const canCancel = isUpcoming && booking.status !== 'cancelled'

    return (
      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          {/* Left: Date block */}
          <div className="flex-shrink-0 bg-primary/5 p-4 sm:p-6 flex flex-row sm:flex-col items-center justify-center sm:w-24 gap-2 sm:gap-0">
            <span className="text-3xl font-bold">{format(booking.date, 'd')}</span>
            <span className="text-sm text-muted-foreground">
              {format(booking.date, 'MMM yyyy')}
            </span>
          </div>

          {/* Right: Content */}
          <div className="flex-1 p-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{booking.court.name}</h3>
                  <Badge className={statusColors[booking.status]}>
                    {booking.status}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {booking.startTime} - {booking.endTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Court #{booking.court.number}
                  </span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Total: </span>
                  <span className="font-medium">₱{booking.totalAmount}</span>
                  {booking.paymentStatus !== 'paid' && (
                    <Badge variant="outline" className="ml-2">
                      {booking.paymentStatus}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {booking.qrCode && isUpcoming && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedBooking(booking)
                      setShowQrDialog(true)
                    }}
                  >
                    <QrCode className="h-4 w-4 mr-1" />
                    QR Code
                  </Button>
                )}
                {canCancel && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setSelectedBooking(booking)
                      setShowCancelDialog(true)
                    }}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                )}
                <Link href={`/bookings/${booking.id}`}>
                  <Button variant="ghost" size="sm">
                    Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  const EmptyState = ({ message, showAction = false }: { message: string; showAction?: boolean }) => (
    <div className="text-center py-12">
      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
      <p className="text-muted-foreground mb-4">{message}</p>
      {showAction && (
        <Link href="/bookings/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Book a Court
          </Button>
        </Link>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground">
            Manage your court reservations and view booking history
          </p>
        </div>
        <Link href="/bookings/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming" className="gap-2">
            Upcoming
            {upcomingBookings.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {upcomingBookings.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingBookings.length > 0 ? (
            upcomingBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <EmptyState
              message="You don't have any upcoming bookings"
              showAction
            />
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastBookings.length > 0 ? (
            pastBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <EmptyState message="No past bookings found" />
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          {cancelledBookings.length > 0 ? (
            cancelledBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <EmptyState message="No cancelled bookings" />
          )}
        </TabsContent>
      </Tabs>

      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="py-4">
              <div className="rounded-lg bg-muted p-4 space-y-2">
                <p className="font-medium">{selectedBooking.court.name}</p>
                <p className="text-sm text-muted-foreground">
                  {format(selectedBooking.date, 'EEEE, MMMM d, yyyy')} at {selectedBooking.startTime}
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                If you cancel more than 24 hours in advance, you&apos;ll receive a full refund.
                Cancellations within 24 hours may be subject to a cancellation fee.
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Keep Booking
            </Button>
            <Button variant="destructive" onClick={handleCancelBooking}>
              Cancel Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={showQrDialog} onOpenChange={setShowQrDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Booking QR Code</DialogTitle>
            <DialogDescription>
              Show this QR code at the club for check-in
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="flex flex-col items-center py-6">
              {/* QR Code placeholder - will be replaced with actual QR code component */}
              <div className="h-48 w-48 bg-white rounded-lg border-2 flex items-center justify-center mb-4">
                <div className="text-center">
                  <QrCode className="h-24 w-24 mx-auto text-gray-400" />
                  <p className="text-xs text-muted-foreground mt-2">
                    {selectedBooking.qrCode}
                  </p>
                </div>
              </div>
              <div className="text-center">
                <p className="font-medium">{selectedBooking.court.name}</p>
                <p className="text-sm text-muted-foreground">
                  {format(selectedBooking.date, 'MMM d, yyyy')} • {selectedBooking.startTime}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
