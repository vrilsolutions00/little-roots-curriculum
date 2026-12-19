import { children } from '../data/children'
import type { ClassroomId, Presence, RosterChild } from '../data/types'
import { localISODate } from './today'

const ATTENDANCE_KEY = 'lr-attendance'

type StoredAttendance = {
  date: string
  kids: Record<string, { presence: Presence; assigned: ClassroomId; sproutPoints: number }>
}

function seedPresence(index: number): Presence {
  const cycle = index % 10
  if (cycle === 0) return 'not-yet-in'
  if (cycle <= 3) return 'homeroom'
  if (cycle === 9) return 'picked-up'
  return 'in-classroom'
}

export function seedRoster(): RosterChild[] {
  return children.map((child, index) => ({
    ...child,
    presence: seedPresence(index),
    assigned: child.classroomId,
  }))
}

export function loadRoster(): RosterChild[] {
  const seeded = seedRoster()
  try {
    const raw = localStorage.getItem(ATTENDANCE_KEY)
    if (!raw) return seeded
    const stored = JSON.parse(raw) as StoredAttendance
    if (stored.date !== localISODate()) return seeded
    return seeded.map((child) => {
      const saved = stored.kids[child.id]
      if (!saved) return child
      return {
        ...child,
        presence: saved.presence,
        assigned: saved.assigned,
        sproutPoints: saved.sproutPoints,
      }
    })
  } catch {
    return seeded
  }
}

export function saveRoster(roster: RosterChild[]) {
  const payload: StoredAttendance = {
    date: localISODate(),
    kids: Object.fromEntries(
      roster.map((child) => [
        child.id,
        { presence: child.presence, assigned: child.assigned, sproutPoints: child.sproutPoints },
      ]),
    ),
  }
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(payload))
}

export function presenceLabel(presence: Presence): string {
  if (presence === 'homeroom') return 'Homeroom'
  if (presence === 'in-classroom') return 'In Classroom'
  if (presence === 'picked-up') return 'Picked Up'
  return 'Not Yet In'
}

export function presenceTone(presence: Presence): string {
  if (presence === 'homeroom') return 'bg-sage'
  if (presence === 'in-classroom') return 'bg-emerald'
  if (presence === 'picked-up') return 'bg-muted'
  return 'bg-amber'
}
