import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Queue Management',
  description: 'Join the walk-in queue at Jones Badminton Club. Fair queue system, estimated wait times, and automatic notifications when it\'s your turn.',
  openGraph: {
    title: 'Queue Management | Jones Badminton Club',
    description: 'Join the walk-in queue at Jones Badminton Club. Fair queue system with estimated wait times.',
  },
}

export default function QueueLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
