'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { ArrowLeft, Calendar, Clock, MapPin, CreditCard, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { CourtCalendar, TimeSlotPicker, CourtSelector, generateTimeSlots, sampleCourts } from '@/components/booking'
import { useAuth } from '@/components/providers/auth-provider'

// Mock booked slots (will be fetched from Supabase based on court and date)
const mockBookedSlots: Record<string, string[]> = {
  '1': ['09:00', '10:00', '14:00', '15:00'],
  '2': ['11:00', '12:00', '16:00'],
  '3': ['08:00', '09:00', '17:00', '18:00'],
  '4': ['10:00', '11:00'],
  '5': ['13:00', '14:00', '15:00'],
  '6': ['06:00', '07:00', '19:00', '20:00'],
}

type BookingStep = 'court' | 'datetime' | 'confirm'

export default function NewBookingPage() {
  const router = useRouter()
  const { profile, user } = useAuth()
  
  const [step, setStep] = useState<BookingStep>('court')
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Get court details
  const court = useMemo(() => {
    return sampleCourts.find((c) => c.id === selectedCourt)
  }, [selectedCourt])

  // Get time slots for selected court
  const timeSlots = useMemo(() => {
    if (!selectedCourt || !selectedDate) return []
    const bookedSlots = mockBookedSlots[selectedCourt] || []
    return generateTimeSlots(6, 22, bookedSlots, court?.hourlyRate || 200)
  }, [selectedCourt, selectedDate, court])

  // Calculate pricing
  const pricing = useMemo(() => {
    if (!court) return null
    
    const basePrice = court.hourlyRate
    const discountPercent = 0 // Will come from membership tier
    const discountAmount = basePrice * (discountPercent / 100)
    const total = basePrice - discountAmount

    return {
      basePrice,
      discountPercent,
      discountAmount,
      total,
    }
  }, [court])

  // User's max advance booking days (from membership tier)
  const maxAdvanceDays = 7 // Will come from membership tier

  const handleCourtSelect = (courtId: string) => {
    setSelectedCourt(courtId)
    setSelectedDate(null)
    setSelectedTime(null)
  }

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
  }

  const canProceedToDatetime = selectedCourt !== null
  const canProceedToConfirm = selectedCourt !== null && selectedDate !== null && selectedTime !== null

  const handleSubmit = async () => {
    if (!canProceedToConfirm || !user) {
      toast.error('Please complete all selections')
      return
    }

    setIsSubmitting(true)
    
    try {
      // Simulate API call (will be replaced with Supabase mutation)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      
      toast.success('Booking confirmed!', {
        description: 'Check your email for the confirmation and QR code.',
      })
      
      router.push('/bookings')
    } catch (error) {
      toast.error('Booking failed', {
        description: 'Please try again or contact support.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center gap-2">
        <div
          className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step === 'court' ? 'bg-primary text-primary-foreground' : 'bg-primary/20 text-primary'
          }`}
        >
          1
        </div>
        <div className={`h-1 w-12 ${step !== 'court' ? 'bg-primary' : 'bg-muted'}`} />
        <div
          className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step === 'datetime' ? 'bg-primary text-primary-foreground' : step === 'confirm' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
          }`}
        >
          2
        </div>
        <div className={`h-1 w-12 ${step === 'confirm' ? 'bg-primary' : 'bg-muted'}`} />
        <div
          className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step === 'confirm' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          3
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/bookings">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Book a Court</h1>
          <p className="text-muted-foreground">
            Reserve your court time in a few simple steps
          </p>
        </div>
      </div>

      {renderStepIndicator()}

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Step 1: Court Selection */}
          {step === 'court' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Choose Your Court
                </CardTitle>
                <CardDescription>
                  Select the court you want to book
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CourtSelector
                  courts={sampleCourts}
                  selectedCourt={selectedCourt}
                  onSelectCourt={handleCourtSelect}
                />
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  disabled={!canProceedToDatetime}
                  onClick={() => setStep('datetime')}
                >
                  Continue to Date & Time
                </Button>
              </CardFooter>
            </Card>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 'datetime' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Select Date & Time
                </CardTitle>
                <CardDescription>
                  Pick your preferred date and time slot
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <CourtCalendar
                  selectedDate={selectedDate}
                  onSelectDate={handleDateSelect}
                  maxAdvanceDays={maxAdvanceDays}
                />
                
                <Separator />
                
                <TimeSlotPicker
                  slots={timeSlots}
                  selectedSlot={selectedTime}
                  onSelectSlot={handleTimeSelect}
                />
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setStep('court')}>
                  Back
                </Button>
                <Button
                  className="flex-1"
                  disabled={!canProceedToConfirm}
                  onClick={() => setStep('confirm')}
                >
                  Continue to Confirmation
                </Button>
              </CardFooter>
            </Card>
          )}

          {/* Step 3: Confirmation */}
          {step === 'confirm' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Confirm Booking
                </CardTitle>
                <CardDescription>
                  Review your booking details before confirming
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-muted p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{court?.name}</p>
                      <p className="text-sm text-muted-foreground">{court?.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">
                        {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{selectedTime} (1 hour)</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Court Rate</span>
                    <span>₱{pricing?.basePrice.toFixed(2)}</span>
                  </div>
                  {pricing && pricing.discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Member Discount ({pricing.discountPercent}%)</span>
                      <span>-₱{pricing.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₱{pricing?.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setStep('datetime')}>
                  Back
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Confirm & Pay
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="md:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-lg">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {court ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Court</p>
                    <p className="font-medium">{court.name}</p>
                  </div>
                  {selectedDate && (
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">
                        {format(selectedDate, 'EEE, MMM d, yyyy')}
                      </p>
                    </div>
                  )}
                  {selectedTime && (
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{selectedTime}</p>
                    </div>
                  )}
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Total</p>
                    <p className="text-2xl font-bold text-primary">
                      ₱{pricing?.total.toFixed(2) || '0.00'}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Select a court to see your booking summary
                </p>
              )}

              {profile?.role && (
                <div className="pt-2">
                  <Badge variant="secondary" className="w-full justify-center">
                    {profile.role.charAt(0).toUpperCase() + profile.role.slice(1)} Member
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
