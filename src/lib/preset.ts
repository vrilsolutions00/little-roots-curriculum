import { staffById } from '../data/staff'
import type { ClassroomId, ScopePreset, StaffPreset, StaffRoleId } from '../data/types'

export const PRESET_KEY = 'lr-staff-preset'
export const PRESET_MS = 12 * 60 * 60 * 1000

export function loadPreset(): StaffPreset | null {
  try {
    const raw = localStorage.getItem(PRESET_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StaffPreset
    if (!parsed?.teacherId || !parsed.expiresAt || parsed.expiresAt <= Date.now()) {
      localStorage.removeItem(PRESET_KEY)
      return null
    }
    return parsed
  } catch {
    localStorage.removeItem(PRESET_KEY)
    return null
  }
}

export function savePreset(input: {
  teacherId: StaffRoleId
  classroomId?: ClassroomId
  scope: ScopePreset
}): StaffPreset {
  const profile = staffById(input.teacherId)
  const preset: StaffPreset = {
    teacherId: input.teacherId,
    classroomId: input.classroomId ?? profile.classroomId,
    scope: profile.isDirector && input.scope === 'full-roster' ? 'full-roster' : input.scope,
    expiresAt: Date.now() + PRESET_MS,
  }
  localStorage.setItem(PRESET_KEY, JSON.stringify(preset))
  return preset
}

export function clearPreset() {
  localStorage.removeItem(PRESET_KEY)
}

export function remainingMs(preset: StaffPreset | null): number {
  if (!preset) return 0
  return Math.max(0, preset.expiresAt - Date.now())
}

export function formatRemaining(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${hours}h ${minutes}m left on preset`
}
