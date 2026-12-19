import { useMemo, useState } from 'react'
import { classroomById, classrooms } from '../data/classrooms'
import { staffProfiles } from '../data/staff'
import type { ClassroomId, ScopePreset, StaffRoleId } from '../data/types'
import { DemoSwitch } from '../components/DemoSwitch'
import { parentPath } from '../lib/hash'

type StaffLoginProps = {
  onEnter: (teacherId: StaffRoleId, scope: ScopePreset, classroomId: ClassroomId) => void
}

export function StaffLogin({ onEnter }: StaffLoginProps) {
  const [teacherId, setTeacherId] = useState<StaffRoleId>('teacher-3')
  const profile = staffProfiles.find((item) => item.id === teacherId) ?? staffProfiles[2]
  const [scope, setScope] = useState<ScopePreset>(profile.isDirector ? 'full-roster' : 'my-classroom')
  const [classroomId, setClassroomId] = useState<ClassroomId>(profile.classroomId)

  const room = classroomById(classroomId)
  const myClassroomCopy = useMemo(() => {
    if (profile.isDirector) return `${room.label} · ${room.ages}`
    return profile.title
  }, [profile, room])

  function pickTeacher(id: StaffRoleId) {
    const next = staffProfiles.find((item) => item.id === id) ?? staffProfiles[0]
    setTeacherId(id)
    setClassroomId(next.classroomId)
    setScope(next.isDirector ? 'full-roster' : 'my-classroom')
  }

  return (
    <div className="min-h-screen bg-canvas px-5 py-10 md:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald text-sm text-white">LR</span>
          <div>
            <p className="font-display text-xl text-ink">Little Roots Academy</p>
            <p className="text-[13px] text-muted">Staff / Admin Portal</p>
          </div>
        </div>

        <h1 className="mt-10 font-display text-4xl text-ink md:text-5xl">Who is opening the day?</h1>
        <p className="mt-3 max-w-xl text-[16px] leading-7 text-muted">
          Pick your role, then lock a 12-hour roster preset. Teachers land in their classroom. Directors
          start with the full morning roster.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {staffProfiles.map((item) => {
            const active = item.id === teacherId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => pickTeacher(item.id)}
                className={`rounded-[24px] p-5 text-left transition ${
                  active ? 'bg-emerald text-white shadow-[var(--shadow-lift)]' : 'bg-white text-ink shadow-[var(--shadow-soft)]'
                }`}
              >
                <p className="font-display text-xl">{item.label}</p>
                <p className={`mt-1 text-sm ${active ? 'text-white/80' : 'text-muted'}`}>{item.title}</p>
              </button>
            )
          })}
        </div>

        <p className="mt-10 text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Scope preset</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setScope('full-roster')}
            className={`rounded-[28px] p-6 text-left transition ${
              scope === 'full-roster' ? 'bg-white shadow-[var(--shadow-lift)] ring-2 ring-emerald' : 'bg-white shadow-[var(--shadow-soft)]'
            }`}
          >
            <p className="font-display text-2xl">Full Roster</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Homeroom and all 5 classrooms. Ideal for early morning check-in before 8:00 AM.
            </p>
          </button>
          <button
            type="button"
            onClick={() => setScope('my-classroom')}
            className={`rounded-[28px] p-6 text-left transition ${
              scope === 'my-classroom' ? 'bg-white shadow-[var(--shadow-lift)] ring-2 ring-emerald' : 'bg-white shadow-[var(--shadow-soft)]'
            }`}
          >
            <p className="font-display text-2xl">My Classroom</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Defaults to {myClassroomCopy}. See only the children assigned to that room.
            </p>
          </button>
        </div>

        {profile.isDirector && scope === 'my-classroom' ? (
          <label className="mt-6 block text-sm text-muted">
            Director classroom
            <select
              value={classroomId}
              onChange={(event) => setClassroomId(Number(event.target.value) as ClassroomId)}
              className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-ink shadow-[var(--shadow-soft)] outline-none"
            >
              {classrooms.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} · {item.ages}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <button
          type="button"
          onClick={() => onEnter(teacherId, scope, classroomId)}
          className="mt-8 w-full rounded-full bg-emerald py-4 text-sm font-medium text-white shadow-[var(--shadow-lift)] md:w-auto md:px-8"
        >
          Start 12-hour preset
        </button>
        <p className="mt-3 text-[13px] text-muted">This lock stays on this device for 12 hours, then asks again.</p>
      </div>
      <DemoSwitch href={parentPath()} label="Switch to Parent View" floating />
    </div>
  )
}
