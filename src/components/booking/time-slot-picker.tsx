'use client'

import { cn } from '@/lib/utils'
import { Clock } from 'lucide-react'

interface TimeSlot {
  time: string
  hour: number
  isAvailable: boolean
  price?: number
}

interface TimeSlotPickerProps {
  slots: TimeSlot[]
  selectedSlot: string | null
  onSelectSlot: (time: string) => void
  isLoading?: boolean
}

export function TimeSlotPicker({
  slots,
  selectedSlot,
  onSelectSlot,
  isLoading = false,
}: TimeSlotPickerProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold">Select Time</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-16 rounded-lg bg-muted animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  if (slots.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold">Select Time</h3>
        <div className="text-center py-8 text-muted-foreground">
          <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>Please select a date first</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Select Time</h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gray-300" />
            <span>Booked</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {slots.map((slot) => {
          const isSelected = selectedSlot === slot.time

          return (
            <button
              key={slot.time}
              onClick={() => slot.isAvailable && onSelectSlot(slot.time)}
              disabled={!slot.isAvailable}
              className={cn(
                'flex flex-col items-center justify-center p-3 rounded-lg border transition-all',
                isSelected && 'bg-primary text-primary-foreground border-primary ring-2 ring-primary ring-offset-2',
                !isSelected && slot.isAvailable && 'hover:bg-muted hover:border-primary/50',
                !slot.isAvailable && 'bg-muted/50 opacity-50 cursor-not-allowed'
              )}
            >
              <span className="font-medium">{slot.time}</span>
              {slot.price && slot.isAvailable && (
                <span className="text-xs opacity-70">₱{slot.price}</span>
              )}
              {!slot.isAvailable && (
                <span className="text-xs">Booked</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Helper function to generate time slots
export function generateTimeSlots(
  openingHour: number = 6,
  closingHour: number = 22,
  bookedSlots: string[] = [],
  courtRate: number = 200
): TimeSlot[] {
  const slots: TimeSlot[] = []

  for (let hour = openingHour; hour < closingHour; hour++) {
    const time = `${hour.toString().padStart(2, '0')}:00`
    const displayTime = hour > 12 
      ? `${hour - 12}:00 PM` 
      : hour === 12 
        ? '12:00 PM' 
        : `${hour}:00 AM`
    
    slots.push({
      time: displayTime,
      hour,
      isAvailable: !bookedSlots.includes(time),
      price: courtRate,
    })
  }

  return slots
}
