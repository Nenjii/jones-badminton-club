# Jones Badminton Club - Copilot Instructions

## Project Overview
This is the official web platform for "Jones Badminton Club" - an all-in-one ecosystem for club management, player engagement, and court operations.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + Shadcn/UI
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **State Management**: React Query (TanStack Query) + Zustand
- **Real-time**: Supabase Realtime
- **Forms**: React Hook Form + Zod
- **Payment**: PayMongo (GCash/Maya)

## Code Conventions

### File Naming
- Use kebab-case for file names: `court-calendar.tsx`
- Use PascalCase for component names: `CourtCalendar`
- Use camelCase for utilities and hooks: `useBookings.ts`

### Component Structure
```tsx
// 1. Imports (external, then internal, then types)
// 2. Types/Interfaces
// 3. Component
// 4. Export
```

### Folder Structure
- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable components
- `/src/lib` - Utilities, Supabase clients
- `/src/hooks` - Custom React hooks
- `/src/types` - TypeScript types
- `/src/stores` - Zustand stores

## Database
- Always use Supabase client from `/src/lib/supabase`
- Server components use `createServerClient`
- Client components use `createBrowserClient`
- All tables have Row Level Security (RLS)

## Authentication
- Protected routes are in `/(dashboard)` group
- Admin routes are in `/admin` with role check
- Use `useAuth` hook for auth state

## Styling Guidelines
- Use Tailwind utility classes
- Use Shadcn/UI components from `/src/components/ui`
- Follow mobile-first responsive design
- Brand colors defined in `tailwind.config.ts`

## Key Features
1. **Booking System** - Court reservations, coaching sessions
2. **Queuing System** - Real-time "next to play" board
3. **Live Scoring** - Digital umpire with real-time updates
4. **Membership** - Guest, Member, VIP tiers
5. **Admin CMS** - Content management at `/admin`
6. **Pro Shop** - Inventory and POS system
