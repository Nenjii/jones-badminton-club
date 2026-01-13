'use client'

import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface Court {
  id: string
  name: string
  courtNumber: number
  hourlyRate: number
  description?: string
  isActive: boolean
}

interface CourtSelectorProps {
  courts: Court[]
  selectedCourt: string | null
  onSelectCourt: (courtId: string) => void
  isLoading?: boolean
}

export function CourtSelector({
  courts,
  selectedCourt,
  onSelectCourt,
  isLoading = false,
}: CourtSelectorProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold">Select Court</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-lg bg-muted animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  const activeCourts = courts.filter((court) => court.isActive)

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Select Court</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {activeCourts.map((court) => {
          const isSelected = selectedCourt === court.id

          return (
            <button
              key={court.id}
              onClick={() => onSelectCourt(court.id)}
              className={cn(
                'relative flex flex-col items-start p-4 rounded-lg border-2 transition-all text-left',
                isSelected
                  ? 'border-primary bg-primary/5 ring-2 ring-primary ring-offset-2'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
              )}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
              <span className="text-2xl mb-1">🏸</span>
              <span className="font-semibold">{court.name}</span>
              <span className="text-sm text-muted-foreground">
                ₱{court.hourlyRate}/hour
              </span>
              {court.description && (
                <span className="text-xs text-muted-foreground mt-1">
                  {court.description}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Sample courts data (will be fetched from Supabase)
export const sampleCourts: Court[] = [
  {
    id: '1',
    name: 'Court 1',
    courtNumber: 1,
    hourlyRate: 200,
    description: 'Main court with premium flooring',
    isActive: true,
  },
  {
    id: '2',
    name: 'Court 2',
    courtNumber: 2,
    hourlyRate: 200,
    description: 'Standard court',
    isActive: true,
  },
  {
    id: '3',
    name: 'Court 3',
    courtNumber: 3,
    hourlyRate: 200,
    description: 'Standard court',
    isActive: true,
  },
  {
    id: '4',
    name: 'Court 4',
    courtNumber: 4,
    hourlyRate: 180,
    description: 'Training court',
    isActive: true,
  },
  {
    id: '5',
    name: 'Court 5',
    courtNumber: 5,
    hourlyRate: 180,
    description: 'Training court',
    isActive: true,
  },
  {
    id: '6',
    name: 'Court 6',
    courtNumber: 6,
    hourlyRate: 150,
    description: 'Practice court',
    isActive: true,
  },
]
