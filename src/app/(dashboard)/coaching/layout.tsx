import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Coaching',
  description: 'Learn badminton from certified coaches at Jones Badminton Club. Private lessons, group sessions, and skill development programs for all levels.',
  openGraph: {
    title: 'Coaching Programs | Jones Badminton Club',
    description: 'Learn badminton from certified coaches. Private lessons and group sessions available.',
  },
}

export default function CoachingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
