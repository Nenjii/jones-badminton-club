import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Membership',
  description: 'Join Jones Badminton Club with flexible membership plans. Enjoy priority booking, member discounts, exclusive events, and coaching access.',
  openGraph: {
    title: 'Membership Plans | Jones Badminton Club',
    description: 'Join Jones Badminton Club with flexible membership plans. Priority booking and exclusive benefits.',
  },
}

export default function MembershipLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
