'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CheckCircle2, Crown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function MembershipSuccessPage() {
  const [memberSince, setMemberSince] = useState<string | null>(null)
  const [billingDate, setBillingDate] = useState<string | null>(null)

  useEffect(() => {
    setMemberSince(new Date().toLocaleDateString())
    setBillingDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString())
  }, [])
  return (
    <div className="max-w-lg mx-auto text-center space-y-6">
      <div className="space-y-4">
        <div className="mx-auto h-20 w-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome to the Club!
        </h1>
        <p className="text-muted-foreground">
          Your membership has been activated successfully. You now have access to 
          all your member benefits.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="h-6 w-6 text-yellow-500" />
            <span className="text-lg font-semibold">Premium Member</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Your membership is now active and will renew automatically on the same 
            date each month.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-t">
              <span className="text-muted-foreground">Member since</span>
              <span className="font-medium">{memberSince || 'Loading...'}</span>
            </div>
            <div className="flex justify-between py-2 border-t">
              <span className="text-muted-foreground">Next billing date</span>
              <span className="font-medium">{billingDate || 'Loading...'}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Link href="/bookings/new">
          <Button className="w-full" size="lg">
            Book a Court Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="outline" className="w-full" size="lg">
            Go to Dashboard
          </Button>
        </Link>
      </div>

      <p className="text-sm text-muted-foreground">
        A confirmation email has been sent to your registered email address.
      </p>
    </div>
  )
}
