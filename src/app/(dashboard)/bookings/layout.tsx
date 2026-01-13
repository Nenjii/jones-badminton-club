import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book a Court',
  description: 'Book badminton courts at Jones Badminton Club. Easy online booking with real-time availability, flexible time slots, and instant confirmation.',
  openGraph: {
    title: 'Book a Court | Jones Badminton Club',
    description: 'Book badminton courts at Jones Badminton Club. Easy online booking with real-time availability.',
  },
}

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
