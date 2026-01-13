'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  CreditCard,
  Shield,
  Lock,
  Check,
  Crown,
  Zap,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

const membershipTiers = {
  regular: {
    name: 'Regular Member',
    price: 499,
    icon: Shield,
    color: 'bg-blue-100 text-blue-600',
    features: ['10% booking discount', 'Priority queue', '2 guest passes/month'],
  },
  premium: {
    name: 'Premium Member',
    price: 999,
    icon: Crown,
    color: 'bg-yellow-100 text-yellow-600',
    features: ['20% booking discount', 'VIP queue', '5 guest passes/month', '1 free coaching/month'],
  },
  elite: {
    name: 'Elite Member',
    price: 2499,
    icon: Zap,
    color: 'bg-purple-100 text-purple-600',
    features: ['30% booking discount', 'Instant queue', 'Unlimited guests', '4 free coaching/month'],
  },
}

const paymentMethods = [
  { id: 'gcash', name: 'GCash', icon: '🟢', description: 'Pay with your GCash wallet' },
  { id: 'maya', name: 'Maya', icon: '🟣', description: 'Pay with your Maya wallet' },
  { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Visa, Mastercard, JCB' },
]

function MembershipCheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedPayment, setSelectedPayment] = useState('gcash')
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
  })

  const tierId = searchParams.get('tier') as keyof typeof membershipTiers
  const tier = membershipTiers[tierId]

  useEffect(() => {
    if (!tier) {
      router.push('/membership')
    }
  }, [tier, router])

  if (!tier) {
    return null
  }

  const Icon = tier.icon

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast.success('Payment successful!', {
      description: `Welcome to ${tier.name}! Your membership is now active.`,
    })
    
    router.push('/membership/success')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/membership"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to membership plans
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Payment Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>
                Choose your preferred payment method
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedPayment}
                onValueChange={setSelectedPayment}
                className="space-y-3"
              >
                {paymentMethods.map((method) => (
                  <div key={method.id}>
                    <Label
                      htmlFor={method.id}
                      className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors [&:has(:checked)]:border-primary [&:has(:checked)]:bg-primary/5"
                    >
                      <RadioGroupItem value={method.id} id={method.id} />
                      <span className="text-2xl">{method.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium">{method.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {method.description}
                        </p>
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Card Details (shown only for card payment) */}
          {selectedPayment === 'card' && (
            <Card>
              <CardHeader>
                <CardTitle>Card Details</CardTitle>
                <CardDescription>
                  Enter your card information securely
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name on Card</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        placeholder="4242 4242 4242 4242"
                        value={formData.cardNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, cardNumber: e.target.value })
                        }
                      />
                      <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={(e) =>
                          setFormData({ ...formData, expiryDate: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        type="password"
                        maxLength={4}
                        value={formData.cvv}
                        onChange={(e) =>
                          setFormData({ ...formData, cvv: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* E-wallet info */}
          {(selectedPayment === 'gcash' || selectedPayment === 'maya') && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Secure Payment</p>
                    <p className="text-sm text-muted-foreground">
                      You&apos;ll be redirected to {selectedPayment === 'gcash' ? 'GCash' : 'Maya'} to 
                      complete your payment securely. After payment, you&apos;ll return here to see your 
                      membership activation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security notice */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>Your payment is secured with 256-bit SSL encryption</span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className={`h-12 w-12 rounded-lg ${tier.color} flex items-center justify-center`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">{tier.name}</p>
                  <p className="text-sm text-muted-foreground">Monthly subscription</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="text-sm font-medium">Includes:</p>
                <ul className="space-y-1.5">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₱{tier.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">VAT (12%)</span>
                  <span>₱{Math.round(tier.price * 0.12)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>₱{Math.round(tier.price * 1.12)}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Billed monthly. Cancel anytime.
                </p>
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full" 
            size="lg"
            onClick={handleSubmit}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>Processing...</>
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                Pay ₱{Math.round(tier.price * 1.12)}
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By confirming, you agree to our{' '}
            <Link href="/terms" className="underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function MembershipCheckoutPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <MembershipCheckoutContent />
    </Suspense>
  )
}
