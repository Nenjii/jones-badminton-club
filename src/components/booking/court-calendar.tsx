'use client'

import { useState } from 'react'
import { format, addDays, startOfToday, isSameDay, isAfter, isBefore } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface CourtCalendarProps {
  selectedDate: Date | null
  onSelectDate: (date: Date) => void
  maxAdvanceDays?: number
}

export function CourtCalendar({
  selectedDate,
  onSelectDate,
  maxAdvanceDays = 7,
}: CourtCalendarProps) {
  const today = startOfToday()
  const [startDate, setStartDate] = useState(today)
  
  // Generate 7 days from start date
  const days = Array.from({ length: 7 }, (_, i) => addDays(startDate, i))
  
  const maxDate = addDays(today, maxAdvanceDays)
  
  const canGoBack = isAfter(startDate, today)
  const canGoForward = isBefore(addDays(startDate, 7), maxDate)

  const handlePrevWeek = () => {
    if (canGoBack) {
      const newStart = addDays(startDate, -7)
      setStartDate(isBefore(newStart, today) ? today : newStart)
    }
  }

  const handleNextWeek = () => {
    if (canGoForward) {
      setStartDate(addDays(startDate, 7))
    }
  }

  const isDateDisabled = (date: Date) => {
    return isBefore(date, today) || isAfter(date, maxDate)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Select Date</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevWeek}
            disabled={!canGoBack}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground min-w-[120px] text-center">
            {format(startDate, 'MMM d')} - {format(addDays(startDate, 6), 'MMM d')}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNextWeek}
            disabled={!canGoForward}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isSelected = selectedDate && isSameDay(day, selectedDate)
          const isToday = isSameDay(day, today)
          const disabled = isDateDisabled(day)

          return (
            <button
              key={day.toISOString()}
              onClick={() => !disabled && onSelectDate(day)}
              disabled={disabled}
              className={cn(
                'flex flex-col items-center p-2 rounded-lg border transition-colors',
                isSelected && 'bg-primary text-primary-foreground border-primary',
                !isSelected && !disabled && 'hover:bg-muted',
                disabled && 'opacity-50 cursor-not-allowed',
                isToday && !isSelected && 'border-primary'
              )}
            >
              <span className="text-xs font-medium">
                {format(day, 'EEE')}
              </span>
              <span className="text-lg font-bold">
                {format(day, 'd')}
              </span>
              <span className="text-xs text-muted-foreground">
                {format(day, 'MMM')}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
