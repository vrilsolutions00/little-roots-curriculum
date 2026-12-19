import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { staffById } from '../data/staff'
import type { ClassroomId, Presence, RosterChild, ScopePreset, StaffPreset, StaffRoleId } from '../data/types'
import { loadRoster, saveRoster } from '../lib/attendance'
import { clearPreset, loadPreset, remainingMs, savePreset } from '../lib/preset'

type StaffContextValue = {
  preset: StaffPreset | null
  remaining: number
  roster: RosterChild[]
  visibleRoster: RosterChild[]
  login: (teacherId: StaffRoleId, scope: ScopePreset, classroomId?: ClassroomId) => void
  signOut: () => void
  setScope: (scope: ScopePreset) => void
  setTeacher: (teacherId: StaffRoleId) => void
  setClassroom: (classroomId: ClassroomId) => void
  updateChild: (id: string, patch: Partial<Pick<RosterChild, 'presence' | 'assigned' | 'sproutPoints'>>) => void
  setPresence: (id: string, presence: Presence) => void
  sendAllReady: () => void
}

const StaffContext = createContext<StaffContextValue | null>(null)

export function StaffProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<StaffPreset | null>(() => loadPreset())
  const [remaining, setRemaining] = useState(() => remainingMs(loadPreset()))
  const [roster, setRoster] = useState<RosterChild[]>(() => loadRoster())

  useEffect(() => {
    saveRoster(roster)
  }, [roster])

  useEffect(() => {
    const tick = () => {
      const current = loadPreset()
      if (!current) {
        setPreset(null)
        setRemaining(0)
        return
      }
      setPreset(current)
      setRemaining(remainingMs(current))
    }
    tick()
    const timer = window.setInterval(tick, 15000)
    return () => window.clearInterval(timer)
  }, [])

  const persist = useCallback((next: StaffPreset) => {
    setPreset(next)
    setRemaining(remainingMs(next))
  }, [])

  const login = useCallback(
    (teacherId: StaffRoleId, scope: ScopePreset, classroomId?: ClassroomId) => {
      persist(savePreset({ teacherId, scope, classroomId }))
    },
    [persist],
  )

  const signOut = useCallback(() => {
    clearPreset()
    setPreset(null)
    setRemaining(0)
  }, [])

  const setScope = useCallback(
    (scope: ScopePreset) => {
      if (!preset) return
      persist(savePreset({ teacherId: preset.teacherId, classroomId: preset.classroomId, scope }))
    },
    [persist, preset],
  )

  const setTeacher = useCallback(
    (teacherId: StaffRoleId) => {
      if (!preset) return
      const profile = staffById(teacherId)
      persist(
        savePreset({
          teacherId,
          classroomId: profile.classroomId,
          scope: profile.isDirector ? 'full-roster' : preset.scope,
        }),
      )
    },
    [persist, preset],
  )

  const setClassroom = useCallback(
    (classroomId: ClassroomId) => {
      if (!preset) return
      persist(savePreset({ teacherId: preset.teacherId, classroomId, scope: preset.scope }))
    },
    [persist, preset],
  )

  const updateChild = useCallback(
    (id: string, patch: Partial<Pick<RosterChild, 'presence' | 'assigned' | 'sproutPoints'>>) => {
      setRoster((current) => current.map((child) => (child.id === id ? { ...child, ...patch } : child)))
    },
    [],
  )

  const setPresence = useCallback(
    (id: string, presence: Presence) => {
      updateChild(id, { presence })
    },
    [updateChild],
  )

  const sendAllReady = useCallback(() => {
    setRoster((current) =>
      current.map((child) => {
        const inScope = !preset || preset.scope === 'full-roster' || child.assigned === preset.classroomId
        if (child.presence === 'homeroom' && inScope) return { ...child, presence: 'in-classroom' }
        return child
      }),
    )
  }, [preset])

  const visibleRoster = useMemo(() => {
    if (!preset || preset.scope === 'full-roster') return roster
    return roster.filter((child) => child.assigned === preset.classroomId)
  }, [preset, roster])

  const value = useMemo(
    () => ({
      preset,
      remaining,
      roster,
      visibleRoster,
      login,
      signOut,
      setScope,
      setTeacher,
      setClassroom,
      updateChild,
      setPresence,
      sendAllReady,
    }),
    [
      preset,
      remaining,
      roster,
      visibleRoster,
      login,
      signOut,
      setScope,
      setTeacher,
      setClassroom,
      updateChild,
      setPresence,
      sendAllReady,
    ],
  )

  return <StaffContext.Provider value={value}>{children}</StaffContext.Provider>
}

export function useStaff() {
  const value = useContext(StaffContext)
  if (!value) throw new Error('useStaff must be used inside StaffProvider')
  return value
}
