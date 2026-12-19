import { DemoSwitch } from '../components/DemoSwitch'
import { ScopeToggle } from '../components/ScopeToggle'
import { classroomById, classrooms } from '../data/classrooms'
import { staffById, staffProfiles } from '../data/staff'
import type { ClassroomId, StaffRoleId } from '../data/types'
import { parentPath } from '../lib/hash'
import { formatRemaining } from '../lib/preset'
import { useStaff } from '../state/StaffContext'

export function SettingsView() {
  const { preset, remaining, setScope, setTeacher, setClassroom, signOut } = useStaff()
  if (!preset) return null

  const profile = staffById(preset.teacherId)
  const room = classroomById(preset.classroomId)

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Settings</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Preset, roster, and room.</h1>
      <p className="mt-3 text-[16px] leading-7 text-muted">
        Switch Full Roster or My Classroom instantly. Changing scope or teacher refreshes the 12-hour lock.
      </p>

      <section className="surface mt-8 rounded-[28px] p-6">
        <p className="text-sm text-muted">Active preset</p>
        <p className="mt-2 font-display text-2xl">{formatRemaining(remaining)}</p>
        <p className="mt-2 text-sm text-muted">
          {profile.label} · {preset.scope === 'full-roster' ? 'Full Roster' : `${room.label} · ${room.ages}`}
        </p>
        <div className="mt-5">
          <ScopeToggle scope={preset.scope} onChange={setScope} />
        </div>
        <button
          type="button"
          onClick={() => {
            signOut()
            window.location.hash = '#/staff'
          }}
          className="mt-5 rounded-full bg-canvas px-5 py-3 text-sm text-ink"
        >
          Reset preset / Sign Out
        </button>
      </section>

      <section className="surface mt-6 rounded-[28px] p-6">
        <p className="text-sm text-muted">Teacher profile</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {staffProfiles.map((item) => {
            const active = item.id === preset.teacherId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTeacher(item.id as StaffRoleId)}
                className={`rounded-[22px] px-4 py-4 text-left ${
                  active ? 'bg-emerald text-white' : 'bg-canvas text-ink'
                }`}
              >
                <p className="font-medium">{item.label}</p>
                <p className={`mt-1 text-[13px] ${active ? 'text-white/80' : 'text-muted'}`}>{item.title}</p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="surface mt-6 rounded-[28px] p-6">
        <p className="text-sm text-muted">Default classroom</p>
        <p className="mt-2 text-sm text-ink">
          Used whenever My Classroom is on. Teachers start with their assigned room.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {classrooms.map((item) => {
            const active = item.id === preset.classroomId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setClassroom(item.id as ClassroomId)}
                className={`rounded-full px-4 py-2 text-sm ${
                  active ? 'bg-emerald text-white' : 'bg-canvas text-ink'
                }`}
              >
                {item.label} · {item.ages}
              </button>
            )
          })}
        </div>
      </section>

      <p className="mt-8">
        <DemoSwitch href={parentPath()} label="Switch to Parent View" />
      </p>
    </div>
  )
}
