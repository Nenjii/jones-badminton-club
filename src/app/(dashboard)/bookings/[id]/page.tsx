'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { format, isPast, isFuture, isToday } from 'date-fns'
import {
  ArrowLeft,
  Calendar,
  Clock,
  CreditCard,
  Download,
  MapPin,
  QrCode,
  Share2,
  User,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { toast } from 'sonner'

// Mock booking data
const mockBooking: {
  id: string
  court: { name: string; number: number; type: string; features: string[] }
  date: Date
  startTime: string
  endTime: string
  duration: number
  status: BookingStatus
  paymentStatus: PaymentStatus
  paymentMethod: string
  totalAmount: number
  subtotal: number
  discount: number
  serviceFee: number
  qrCode: string | null
  referenceNumber: string
  createdAt: Date
  player: { name: string; email: string }
  notes: string
} = {
  id: '1',
  court: { 
    name: 'Court 1', 
    number: 1,
    type: 'standard',
    features: ['Indoor', 'Air Conditioned', 'Professional Flooring'],
  },
  date: new Date(Date.now() + 1000 * 60 * 60 * 24),
  startTime: '14:00',
  endTime: '15:00',
  duration: 60,
  status: 'confirmed',
  paymentStatus: 'paid',
  paymentMethod: 'GCash',
  totalAmount: 200,
  subtotal: 200,
  discount: 0,
  serviceFee: 0,
  qrCode: 'BOOK-001-ABC123',
  referenceNumber: 'REF-2024-001234',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  player: {
    name: 'John Doe',
    email: 'john@example.com',
  },
  notes: 'Requested extra shuttlecocks',
}

type BookingStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled' | 'no_show'
type PaymentStatus = 'paid' | 'pending' | 'refunded' | 'failed'

const statusColors: Record<BookingStatus, string> = {
  confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  no_show: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
}

export default function BookingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const booking = mockBooking // In production, fetch by params.id
  const isUpcoming = isFuture(booking.date) || isToday(booking.date)
  const canCancel = isUpcoming && booking.status !== 'cancelled'

  const handleCancelBooking = async () => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    toast.success('Booking cancelled', {
      description: 'Your refund will be processed within 3-5 business days.',
    })
    setShowCancelDialog(false)
    setIsLoading(false)
    router.push('/bookings')
  }

  const handleShare = async () => {
    try {
      await navigator.share({
        title: `Badminton Booking - ${booking.court.name}`,
        text: `Court booking on ${format(booking.date, 'MMMM d, yyyy')} at ${booking.startTime}`,
        url: window.location.href,
      })
    } catch {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard')
    }
  }

  const handleDownload = () => {
    // In production, generate and download PDF receipt
    toast.success('Downloading receipt...')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/bookings"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to bookings
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold tracking-tight">
              {booking.court.name}
            </h1>
            <Badge className={statusColors[booking.status]}>
              {booking.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Reference: {booking.referenceNumber}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4 mr-1" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-1" />
            Receipt
          </Button>
        </div>
      </div>

      {/* Status Alert */}
      {booking.status === 'pending' && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertTitle>Payment Pending</AlertTitle>
          <AlertDescription>
            Complete your payment to confirm this booking. The court will be held for 15 minutes.
            <div className="mt-2">
              <Button size="sm">Complete Payment</Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main content */}
        <div className="md:col-span-2 space-y-6">
          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Date</p>
                    <p className="text-sm text-muted-foreground">
                      {format(booking.date, 'EEEE, MMMM d, yyyy')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Time</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.startTime} - {booking.endTime} ({booking.duration} mins)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Court</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.court.name} (#{booking.court.number})
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Booked by</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.player.name}
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Court Features */}
              <div>
                <p className="text-sm font-medium mb-2">Court Features</p>
                <div className="flex flex-wrap gap-2">
                  {booking.court.features.map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {booking.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium mb-1">Notes</p>
                    <p className="text-sm text-muted-foreground">{booking.notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₱{booking.subtotal}</span>
                </div>
                {booking.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Member Discount</span>
                    <span className="text-green-600">-₱{booking.discount}</span>
                  </div>
                )}
                {booking.serviceFee > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span>₱{booking.serviceFee}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>₱{booking.totalAmount}</span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Paid via {booking.paymentMethod}
                    </span>
                  </div>
                  <Badge variant={booking.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                    {booking.paymentStatus}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* QR Code */}
          {booking.qrCode && isUpcoming && booking.status === 'confirmed' && (
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-lg">Check-in QR Code</CardTitle>
                <CardDescription>
                  Show this at the club entrance
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="h-40 w-40 bg-white rounded-lg border-2 flex items-center justify-center mb-4">
                  <div className="text-center">
                    <QrCode className="h-20 w-20 mx-auto text-gray-400" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {booking.qrCode}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Save QR Code
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {booking.status === 'pending' && (
                <Button className="w-full">Complete Payment</Button>
              )}
              <Link href="/bookings/new" className="block">
                <Button variant="outline" className="w-full">
                  Book Again
                </Button>
              </Link>
              {canCancel && (
                <Button
                  variant="outline"
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => setShowCancelDialog(true)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel Booking
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Help */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p className="mb-3">
                For questions about your booking, contact our support team.
              </p>
              <Button variant="link" className="p-0 h-auto">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="rounded-lg bg-muted p-4 space-y-2">
              <p className="font-medium">{booking.court.name}</p>
              <p className="text-sm text-muted-foreground">
                {format(booking.date, 'EEEE, MMMM d, yyyy')} at {booking.startTime}
              </p>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              If you cancel more than 24 hours in advance, you&apos;ll receive a full refund.
              Cancellations within 24 hours may be subject to a cancellation fee.
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCancelDialog(false)}
              disabled={isLoading}
            >
              Keep Booking
            </Button>
            <Button
              variant="destructive"
              onClick={handleCancelBooking}
              disabled={isLoading}
            >
              {isLoading ? 'Cancelling...' : 'Cancel Booking'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
