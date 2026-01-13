// Application configuration
export const siteConfig = {
  name: 'Jones Badminton Club',
  description: 'The official web platform for Jones Badminton Club - your all-in-one ecosystem for club management, player engagement, and court operations.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/images/og-image.jpg',
  links: {
    facebook: 'https://facebook.com/jonesbadmintonclub',
    instagram: 'https://instagram.com/jonesbadmintonclub',
  },
  contact: {
    email: 'info@jonesbadmintonclub.com',
    phone: '+63 XXX XXX XXXX',
    address: 'Your Club Address, City, Philippines',
  },
}

// Booking configuration
export const bookingConfig = {
  // Operating hours (24-hour format)
  openingHour: 6,
  closingHour: 22,
  
  // Slot duration in minutes
  slotDuration: 60,
  
  // Minimum advance booking (in hours)
  minAdvanceBooking: 2,
  
  // Maximum advance booking days (for guests)
  maxAdvanceBookingDays: 7,
  
  // Cancellation deadline (hours before booking)
  cancellationDeadline: 24,
  
  // Grace period for check-in (minutes)
  checkInGracePeriod: 15,
}

// Queue configuration
export const queueConfig = {
  // Time to respond when called (minutes)
  responseTimeout: 5,
  
  // Maximum party size
  maxPartySize: 4,
  
  // Auto-expire after (minutes)
  autoExpireMinutes: 120,
}

// Match configuration
export const matchConfig = {
  // Points to win a game
  gamePoints: 21,
  
  // Points lead required (deuce rule)
  pointsLead: 2,
  
  // Maximum points (cap)
  maxPoints: 30,
  
  // Games to win a set
  gamesToWin: 2,
  
  // Default K-factor for ELO calculation
  defaultKFactor: 32,
}

// Membership tiers (fallback if DB not available)
export const defaultMembershipTiers = [
  {
    name: 'Guest',
    priceMonthly: 0,
    bookingDiscount: 0,
    advanceBookingDays: 3,
    priorityQueue: false,
  },
  {
    name: 'Member',
    priceMonthly: 500,
    bookingDiscount: 10,
    advanceBookingDays: 7,
    priorityQueue: false,
  },
  {
    name: 'VIP',
    priceMonthly: 1500,
    bookingDiscount: 20,
    advanceBookingDays: 14,
    priorityQueue: true,
  },
]

// Navigation routes
export const publicRoutes = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/news', label: 'News' },
  { href: '/tournaments', label: 'Tournaments' },
  { href: '/officers', label: 'Officers' },
  { href: '/umpire', label: 'Umpire' },
  { href: '/contact', label: 'Contact' },
  { href: '/bookings/new', label: 'Booking' },
]

export const dashboardRoutes = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/bookings', label: 'My Bookings', icon: 'Calendar' },
  { href: '/coaching', label: 'Coaching', icon: 'GraduationCap' },
  { href: '/queue', label: 'Queue', icon: 'Users' },
  { href: '/matches', label: 'My Matches', icon: 'Trophy' },
  { href: '/find-players', label: 'Find Players', icon: 'UserSearch' },
  { href: '/membership', label: 'Membership', icon: 'CreditCard' },
  { href: '/profile', label: 'Profile', icon: 'User' },
]

export const adminRoutes = [
  { href: '/admin', label: 'Overview', icon: 'LayoutDashboard' },
  { href: '/admin/bookings', label: 'Bookings', icon: 'Calendar' },
  { href: '/admin/members', label: 'Members', icon: 'Users' },
  { href: '/admin/courts', label: 'Courts', icon: 'Map' },
  { href: '/admin/posts', label: 'Posts', icon: 'FileText' },
  { href: '/admin/tournaments', label: 'Tournaments', icon: 'Trophy' },
  { href: '/admin/queue', label: 'Queue', icon: 'List' },
  { href: '/admin/shop', label: 'Pro Shop', icon: 'ShoppingBag' },
  { href: '/admin/reports', label: 'Reports', icon: 'BarChart' },
  { href: '/admin/officers', label: 'Officers', icon: 'Shield' },
  { href: '/admin/settings', label: 'Settings', icon: 'Settings' },
]
