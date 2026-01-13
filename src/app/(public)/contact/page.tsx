'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { siteConfig } from '@/constants/config'

interface FormState {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

interface SubmitState {
  status: 'idle' | 'loading' | 'success' | 'error'
  message?: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitState({ status: 'loading' })

    try {
      // Simulate form submission (in production, would send to email service)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log('Form submitted:', formData)
      
      setSubmitState({
        status: 'success',
        message: 'Thank you for your message! We\'ll get back to you soon.'
      })
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitState({ status: 'idle' })
      }, 5000)
    } catch (error) {
      setSubmitState({
        status: 'error',
        message: 'Failed to send message. Please try again.'
      })
    }
  }

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: siteConfig.contact.email,
      description: 'Send us an email and we\'ll respond within 24 hours',
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Phone,
      title: 'Phone',
      value: siteConfig.contact.phone,
      description: 'Call us during business hours (6 AM - 10 PM)',
      href: `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`,
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: siteConfig.contact.address,
      description: 'Come visit our facilities and meet the team',
      href: '#',
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-white/60">
              Have questions about Jones Badminton Club? We'd love to hear from you. 
              Reach out using any of the methods below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-8 md:py-10 bg-navy-900/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method) => {
              const Icon = method.icon
              return (
                <a
                  key={method.title}
                  href={method.href}
                  className="glass-card p-6 hover:border-court-500/50 transition-all duration-300 group"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-volt-400/15 border border-volt-400/30 mb-4 group-hover:bg-volt-400/25 transition-colors">
                    <Icon className="h-6 w-6 text-volt-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{method.title}</h3>
                  <p className="text-white/60 text-sm mb-3">{method.description}</p>
                  <p className="text-volt-400 font-medium text-sm break-all">{method.value}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-8 md:py-10">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <Card className="border-court-500/20 bg-navy-900/40">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Status Messages */}
                  {submitState.status === 'success' && (
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-3 text-green-400">
                      <CheckCircle className="h-5 w-5" />
                      <span>{submitState.message}</span>
                    </div>
                  )}
                  
                  {submitState.status === 'error' && (
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400">
                      <AlertCircle className="h-5 w-5" />
                      <span>{submitState.message}</span>
                    </div>
                  )}

                  {/* Name and Email Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-white mb-2 block">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-pro"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-white mb-2 block">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-pro"
                      />
                    </div>
                  </div>

                  {/* Phone and Subject Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" className="text-white mb-2 block">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+63 XXX XXX XXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-pro"
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="text-white mb-2 block">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="What is this about?"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="input-pro"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="text-white mb-2 block">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="input-pro resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={submitState.status === 'loading'}
                    className="w-full btn-volt py-6 text-base rounded-lg"
                  >
                    {submitState.status === 'loading' ? (
                      <>
                        <div className="h-4 w-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 md:py-10 bg-navy-900/30">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  q: 'What are your operating hours?',
                  a: 'We operate from 6 AM to 10 PM daily. For specific court availability, check our booking system.'
                },
                {
                  q: 'Do you offer coaching services?',
                  a: 'Yes! We have certified coaches available for group and individual sessions. Visit the Coaching section to learn more.'
                },
                {
                  q: 'How can I become a member?',
                  a: 'Click on "Become a Member" in the navigation to sign up. We offer Guest, Member, and VIP tiers with different benefits.'
                },
                {
                  q: 'Can I use the Digital Umpire without being logged in?',
                  a: 'Yes! The Digital Umpire scoreboard is public and accessible to everyone. You only need to log in to broadcast live.'
                },
                {
                  q: 'How do I book a court?',
                  a: 'Go to the Booking section, select your preferred date, time, and court. Members enjoy discounts and longer advance booking windows.'
                },
                {
                  q: 'Is there a pro shop on site?',
                  a: 'Yes! We have a fully stocked pro shop with badminton equipment, rackets, shuttles, and apparel.'
                },
              ].map((faq, idx) => (
                <div key={idx} className="glass-card p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-white/60">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-8 md:py-10">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">
              Find Us
            </h2>
            <div className="glass-card overflow-hidden">
              <div className="aspect-video bg-navy-800/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-court-400 mx-auto mb-3" />
                  <p className="text-white/60">
                    Interactive map coming soon
                  </p>
                  <p className="text-white/40 text-sm mt-2">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
