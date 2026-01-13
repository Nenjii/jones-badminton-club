import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Live Matches',
  description: 'Watch live badminton match scores at Jones Badminton Club. Real-time scoring, match tracking, and court status updates.',
  openGraph: {
    title: 'Live Matches | Jones Badminton Club',
    description: 'Watch live badminton match scores with real-time updates.',
  },
}

export default function LiveLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
