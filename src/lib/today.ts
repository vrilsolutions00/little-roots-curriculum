import { weeks } from './curriculum'
import type { DayPlan, ThemeWeek } from '../data/types'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

export function localISODate(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatToday(date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function weekdayName(date = new Date()): string {
  return WEEKDAYS[date.getDay()]
}

export function weekForDate(date = new Date()): ThemeWeek {
  const iso = localISODate(date)
  let chosen = weeks[0]
  for (const week of weeks) {
    if (week.monday <= iso) chosen = week
    else break
  }
  return chosen
}

export function todayFocusIndex(date = new Date()): number {
  const day = date.getDay()
  if (day >= 1 && day <= 5) return day - 1
  return 4
}

export function todayFocus(week: ThemeWeek, date = new Date()): { day: DayPlan['day'] | 'Weekend'; focus: string } {
  const day = date.getDay()
  if (day >= 1 && day <= 5) {
    const name = WEEKDAYS[day] as DayPlan['day']
    return { day: name, focus: week.focus[day - 1] ?? week.theme }
  }
  return { day: 'Weekend', focus: week.focus[4] ?? week.theme }
}

export function schoolYearNote(date = new Date()): string | null {
  const iso = localISODate(date)
  if (iso < weeks[0].monday) {
    return `School year begins ${formatMondayLong(weeks[0].monday)}. Showing Week 1 as the upcoming plan.`
  }
  const last = weeks[weeks.length - 1]
  if (iso > addDays(last.monday, 6)) {
    return `The 52-week year closed after Week 52. Showing the final week.`
  }
  return null
}

function formatMondayLong(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T12:00:00`)
  date.setDate(date.getDate() + days)
  return localISODate(date)
}
