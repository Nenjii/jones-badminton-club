'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Check, 
  Crown, 
  Shield, 
  Star, 
  Zap,
  Calendar,
  Percent,
  Users,
  Clock,
  Gift,
  Trophy,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const membershipTiers = [
  {
    id: 'casual',
    name: 'Casual Player',
    description: 'Perfect for occasional players',
    price: 0,
    period: 'Free',
    icon: Star,
    color: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    features: [
      { name: 'Court booking access', included: true },
      { name: 'Standard rates', included: true },
      { name: 'Online booking', included: true },
      { name: 'Basic queue access', included: true },
      { name: 'Booking discount', included: false, value: '0%' },
      { name: 'Priority booking', included: false },
      { name: 'Guest passes', included: false },
      { name: 'Pro shop discount', included: false },
      { name: 'Free coaching session', included: false },
    ],
    popular: false,
  },
  {
    id: 'regular',
    name: 'Regular Member',
    description: 'Great for weekly players',
    price: 499,
    period: '/month',
    icon: Shield,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
    features: [
      { name: 'Court booking access', included: true },
      { name: 'Standard rates', included: true },
      { name: 'Online booking', included: true },
      { name: 'Priority queue access', included: true },
      { name: 'Booking discount', included: true, value: '10%' },
      { name: 'Priority booking', included: false },
      { name: 'Guest passes', included: true, value: '2/month' },
      { name: 'Pro shop discount', included: true, value: '5%' },
      { name: 'Free coaching session', included: false },
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium Member',
    description: 'Best for serious players',
    price: 999,
    period: '/month',
    icon: Crown,
    color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400',
    features: [
      { name: 'Court booking access', included: true },
      { name: 'Priority rates', included: true },
      { name: 'Online booking', included: true },
      { name: 'VIP queue access', included: true },
      { name: 'Booking discount', included: true, value: '20%' },
      { name: 'Priority booking', included: true, value: '48hr advance' },
      { name: 'Guest passes', included: true, value: '5/month' },
      { name: 'Pro shop discount', included: true, value: '15%' },
      { name: 'Free coaching session', included: true, value: '1/month' },
    ],
    popular: true,
  },
  {
    id: 'elite',
    name: 'Elite Member',
    description: 'Ultimate badminton experience',
    price: 2499,
    period: '/month',
    icon: Zap,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400',
    features: [
      { name: 'Court booking access', included: true },
      { name: 'Elite rates', included: true },
      { name: 'Online booking', included: true },
      { name: 'Instant queue access', included: true },
      { name: 'Booking discount', included: true, value: '30%' },
      { name: 'Priority booking', included: true, value: '72hr advance' },
      { name: 'Guest passes', included: true, value: 'Unlimited' },
      { name: 'Pro shop discount', included: true, value: '25%' },
      { name: 'Free coaching session', included: true, value: '4/month' },
    ],
    popular: false,
  },
]

const benefits = [
  {
    icon: Percent,
    title: 'Exclusive Discounts',
    description: 'Save up to 30% on all court bookings and pro shop purchases',
  },
  {
    icon: Calendar,
    title: 'Priority Booking',
    description: 'Book courts up to 72 hours in advance before other members',
  },
  {
    icon: Users,
    title: 'Guest Passes',
    description: 'Bring friends and family with complimentary guest passes',
  },
  {
    icon: Clock,
    title: 'Queue Priority',
    description: 'Skip the line with priority access during peak hours',
  },
  {
    icon: Gift,
    title: 'Free Coaching',
    description: 'Monthly coaching sessions with our professional coaches',
  },
  {
    icon: Trophy,
    title: 'Tournament Access',
    description: 'Exclusive entry to member-only tournaments and events',
  },
]

export default function MembershipPage() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false)

  // Mock current membership (would come from auth context)
  const currentMembership = 'casual'

  const handleSelectTier = (tierId: string) => {
    if (tierId === currentMembership) return
    setSelectedTier(tierId)
    setShowUpgradeDialog(true)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <Badge variant="secondary" className="mb-4">
          <Crown className="h-3 w-3 mr-1" />
          Membership
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Choose Your Membership
        </h1>
        <p className="text-muted-foreground">
          Unlock exclusive benefits, discounts, and priority access. 
          Choose the plan that matches your playing style.
        </p>
      </div>

      {/* Current Plan Badge */}
      {currentMembership !== 'casual' && (
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
            <Crown className="h-4 w-4" />
            <span className="text-sm font-medium">
              Current Plan: {membershipTiers.find(t => t.id === currentMembership)?.name}
            </span>
          </div>
        </div>
      )}

      {/* Pricing Toggle */}
      <Tabs defaultValue="monthly" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="annual">
              Annual
              <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                Save 20%
              </Badge>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="monthly">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {membershipTiers.map((tier) => {
              const Icon = tier.icon
              const isCurrent = tier.id === currentMembership
              
              return (
                <Card 
                  key={tier.id} 
                  className={`relative flex flex-col ${tier.popular ? 'border-primary shadow-lg' : ''}`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <div className={`mx-auto h-12 w-12 rounded-full ${tier.color} flex items-center justify-center mb-3`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-3xl font-bold">
                        {tier.price === 0 ? 'Free' : `₱${tier.price}`}
                      </span>
                      {tier.price > 0 && (
                        <span className="text-muted-foreground">{tier.period}</span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 flex-1">
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <div className={`mt-0.5 ${feature.included ? 'text-green-500' : 'text-muted-foreground'}`}>
                            {feature.included ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <span className="h-4 w-4 flex items-center justify-center">—</span>
                            )}
                          </div>
                          <span className={feature.included ? '' : 'text-muted-foreground'}>
                            {feature.name}
                            {feature.value && feature.included && (
                              <span className="text-primary font-medium ml-1">
                                ({feature.value})
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <Button
                      className="w-full"
                      variant={isCurrent ? 'default' : tier.popular ? 'default' : 'outline'}
                      disabled={isCurrent}
                      onClick={() => handleSelectTier(tier.id)}
                    >
                      {isCurrent ? 'Current Plan' : tier.price === 0 ? 'Get Started' : 'Upgrade'}
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="annual">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {membershipTiers.map((tier) => {
              const Icon = tier.icon
              const isCurrent = tier.id === currentMembership
              const annualPrice = tier.price > 0 ? Math.round(tier.price * 12 * 0.8) : 0
              
              return (
                <Card 
                  key={tier.id} 
                  className={`relative flex flex-col ${tier.popular ? 'border-primary shadow-lg' : ''}`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <div className={`mx-auto h-12 w-12 rounded-full ${tier.color} flex items-center justify-center mb-3`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-3xl font-bold">
                        {annualPrice === 0 ? 'Free' : `₱${annualPrice.toLocaleString()}`}
                      </span>
                      {annualPrice > 0 && (
                        <span className="text-muted-foreground">/year</span>
                      )}
                    </div>
                    {tier.price > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        ₱{Math.round(annualPrice / 12)}/month, billed annually
                      </p>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0 flex-1">
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <div className={`mt-0.5 ${feature.included ? 'text-green-500' : 'text-muted-foreground'}`}>
                            {feature.included ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <span className="h-4 w-4 flex items-center justify-center">—</span>
                            )}
                          </div>
                          <span className={feature.included ? '' : 'text-muted-foreground'}>
                            {feature.name}
                            {feature.value && feature.included && (
                              <span className="text-primary font-medium ml-1">
                                ({feature.value})
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <Button
                      className="w-full"
                      variant={isCurrent ? 'default' : tier.popular ? 'default' : 'outline'}
                      disabled={isCurrent}
                      onClick={() => handleSelectTier(tier.id)}
                    >
                      {isCurrent ? 'Current Plan' : tier.price === 0 ? 'Get Started' : 'Upgrade'}
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Benefits Section */}
      <div className="pt-8">
        <h2 className="text-2xl font-bold text-center mb-8">
          Member Benefits
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* FAQ Link */}
      <div className="text-center pt-8">
        <Card className="max-w-xl mx-auto">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Have questions?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Check out our FAQ or contact our support team for more information about memberships.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline">
                View FAQ
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
              <Button variant="outline">
                Contact Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upgrade Dialog */}
      <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upgrade Your Membership</DialogTitle>
            <DialogDescription>
              You&apos;re about to upgrade to{' '}
              {membershipTiers.find(t => t.id === selectedTier)?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedTier && (
            <div className="py-4">
              <div className="rounded-lg bg-muted p-4 space-y-2">
                <p className="font-medium">
                  {membershipTiers.find(t => t.id === selectedTier)?.name}
                </p>
                <p className="text-2xl font-bold">
                  ₱{membershipTiers.find(t => t.id === selectedTier)?.price}
                  <span className="text-sm font-normal text-muted-foreground">
                    /month
                  </span>
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Your new membership will start immediately. You&apos;ll be charged the prorated
                amount for the remaining days of this billing cycle.
              </p>
            </div>
          )}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowUpgradeDialog(false)}
            >
              Cancel
            </Button>
            <Link href={`/membership/checkout?tier=${selectedTier}`} className="flex-1">
              <Button className="w-full">
                Continue to Payment
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
