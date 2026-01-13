import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Events & Tournaments',
  description: 'Upcoming badminton tournaments, social events, and club activities at Jones Badminton Club. Register now and compete with fellow players.',
  openGraph: {
    title: 'Events & Tournaments | Jones Badminton Club',
    description: 'Upcoming badminton tournaments and club events. Register now!',
  },
}

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
