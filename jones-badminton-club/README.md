# 🏸 Jones Badminton Club

The official web platform for Jones Badminton Club - your all-in-one ecosystem for club management, player engagement, and court operations.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase)

## ✨ Features

### 📅 Court Booking System
- Real-time court availability
- Flexible time slot selection
- Instant booking confirmation
- QR code check-in system
- Booking history & management

### 👥 Queue Management
- Walk-in queue system
- Real-time queue position updates
- Estimated wait times
- Automatic notifications

### 🏆 Live Match Tracking
- Real-time score updates
- Court status monitoring
- Match history & statistics
- Live game notifications

### 🎫 Membership System
- Multiple tier options (Gold, Silver, Bronze)
- Member benefits & discounts
- Priority booking access
- Exclusive events access

### 🎓 Coaching Module
- Browse certified coaches
- Book private/group sessions
- Coach profiles & specializations
- Session scheduling

### 📢 Events & Tournaments
- Tournament management
- Event registration
- Bracket generation
- Social events calendar

### 🛠 Admin Dashboard
- Comprehensive analytics
- User management
- Revenue tracking
- Announcements system
- Events management

## 🚀 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) |
| Database | [Supabase](https://supabase.com/) (PostgreSQL) |
| Authentication | Supabase Auth |
| State Management | [TanStack Query](https://tanstack.com/query) + [Zustand](https://zustand-demo.pmnd.rs/) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Date Handling | [date-fns](https://date-fns.org/) |
| Icons | [Lucide React](https://lucide.dev/) |

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Protected pages
│   │   ├── bookings/      # Booking management
│   │   ├── coaching/      # Coaching module
│   │   ├── events/        # Events & tournaments
│   │   ├── live/          # Live match tracking
│   │   ├── membership/    # Membership system
│   │   ├── profile/       # User profile
│   │   └── queue/         # Queue management
│   └── admin/             # Admin dashboard
├── components/
│   ├── layout/            # Layout components (Navbar, Footer)
│   ├── providers/         # Context providers
│   └── ui/                # shadcn/ui components
├── constants/             # App configuration
├── lib/                   # Utility functions
│   ├── supabase/          # Supabase client
│   ├── toast.ts           # Toast notifications
│   └── utils.ts           # Helper utilities
├── stores/                # Zustand stores
└── types/                 # TypeScript definitions
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jones-badminton-club.git
   cd jones-badminton-club
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase**
   
   Run the SQL migrations in your Supabase project to create the necessary tables and enable Row Level Security policies.

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | ✅ |
| `NEXT_PUBLIC_APP_URL` | Application base URL | ✅ |

## 🗄 Database Schema

### Core Tables

- **profiles** - User profiles and membership info
- **courts** - Court information and status
- **bookings** - Court reservations
- **queue_entries** - Walk-in queue
- **matches** - Live match data
- **events** - Club events and tournaments
- **announcements** - Club announcements
- **coaches** - Coach profiles
- **coaching_sessions** - Booked coaching sessions

## 🔐 Authentication

The app uses Supabase Auth with:
- Email/password authentication
- Google OAuth (configurable)
- Protected routes via middleware
- Role-based access control (admin, officer, member, guest)

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/), the project includes:

- Accordion, Alert, AlertDialog
- Avatar, Badge, Button
- Calendar, Card, Checkbox
- Dialog, Dropdown Menu
- Form, Input, Label
- Progress, Separator
- Select, Sheet, Skeleton
- Sonner (Toasts), Tabs, Table
- Textarea, Tooltip

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- [Docker](https://docker.com)

## 📄 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 🛣 Development Phases

- [x] **Phase 1**: Foundation & Authentication
- [x] **Phase 2**: Booking & Membership Core  
- [x] **Phase 3**: Queue & Live Match Tracking
- [x] **Phase 4**: Admin CMS & Events
- [x] **Phase 5**: Polish & Optimization

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Vercel](https://vercel.com/) - Deployment Platform
- [Supabase](https://supabase.com/) - Backend as a Service
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI Components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

---

<p align="center">
  Made with ❤️ for Jones Badminton Club
</p>
