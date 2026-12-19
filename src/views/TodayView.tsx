import { useMemo, useState } from 'react'
import { Avatar } from '../components/Avatar'
import { classroomById, classrooms } from '../data/classrooms'
import { staffById } from '../data/staff'
import type { ClassroomId, RosterChild } from '../data/types'
import { presenceLabel, presenceTone } from '../lib/attendance'
import { planFor } from '../lib/curriculum'
import { staffPath } from '../lib/hash'
import { formatToday, schoolYearNote, todayFocus, todayFocusIndex, weekForDate } from '../lib/today'
import { MiniStudio } from '../sections/MiniStudio'
import { useStaff } from '../state/StaffContext'

export function TodayView() {
  const { preset, visibleRoster, roster, updateChild, setPresence, sendAllReady } = useStaff()
  const [studioId, setStudioId] = useState<string | null>(null)

  const now = new Date()
  const week = weekForDate(now)
  const focus = todayFocus(week, now)
  const yearNote = schoolYearNote(now)
  const classroomId = preset?.scope === 'my-classroom' ? preset.classroomId : 3
  const plan = planFor(week.week, classroomId)
  const profile = preset ? staffById(preset.teacherId) : null

  const counts = useMemo(() => {
    const source = visibleRoster
    return {
      notYet: source.filter((child) => child.presence === 'not-yet-in').length,
      homeroom: source.filter((child) => child.presence === 'homeroom').length,
      inClass: source.filter((child) => child.presence === 'in-classroom').length,
      pickedUp: source.filter((child) => child.presence === 'picked-up').length,
    }
  }, [visibleRoster])

  const readyToSend = visibleRoster.filter((child) => child.presence === 'homeroom')
  const studioChild = roster.find((child) => child.id === studioId) ?? null

  const roomCounts = classrooms.map((room) => ({
    room,
    count: roster.filter((child) => child.assigned === room.id && child.presence === 'in-classroom').length,
    total: roster.filter((child) => child.assigned === room.id).length,
  }))

  if (!preset || !profile) return null

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Today</p>
          <h1 className="mt-2 font-display text-4xl text-ink">{formatToday(now)}</h1>
          <p className="mt-2 text-sm text-muted">
            {profile.label} · {preset.scope === 'full-roster' ? 'Full Roster' : classroomById(preset.classroomId).label}
          </p>
        </div>
        <a href={staffPath('qr')} className="rounded-full bg-emerald px-5 py-3 text-center text-sm text-white">
          Print 09:00 AM batch
        </a>
      </div>

      <section className="surface mt-8 rounded-[28px] p-6">
        <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Curriculum focus</p>
        <h2 className="mt-2 font-display text-3xl">
          {week.emoji} Week {week.week} · {week.theme}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {focus.day}: {focus.focus}
        </p>
        <p className="mt-3 text-[15px] leading-6 text-ink">{plan.days[todayFocusIndex(now)].invitation}</p>
        {yearNote ? <p className="mt-3 text-[13px] text-muted">{yearNote}</p> : null}
      </section>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Not Yet In" value={counts.notYet} />
        <Stat label="Homeroom" value={counts.homeroom} />
        <Stat label="In Classroom" value={counts.inClass} />
        <Stat label="Picked Up" value={counts.pickedUp} />
      </div>

      {preset.scope === 'full-roster' ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {roomCounts.map(({ room, count, total }) => (
            <div key={room.id} className="rounded-[22px] bg-white px-4 py-3 shadow-[var(--shadow-soft)]">
              <p className="text-[12px] text-muted">{room.label}</p>
              <p className="mt-1 font-display text-2xl">
                {count}
                <span className="text-base text-muted"> / {total}</span>
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl">
          {preset.scope === 'full-roster' ? 'Homeroom & classrooms' : `${classroomById(preset.classroomId).label} roster`}
        </h2>
        <button
          type="button"
          onClick={sendAllReady}
          disabled={readyToSend.length === 0}
          className="rounded-full bg-emerald px-5 py-3 text-sm text-white disabled:opacity-40"
        >
          Send all students to assigned classroom ({readyToSend.length})
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visibleRoster.map((child) => (
          <ChildCard
            key={child.id}
            child={child}
            onStudio={() => setStudioId(child.id)}
            onCheckIn={() => setPresence(child.id, 'homeroom')}
            onSend={() => setPresence(child.id, 'in-classroom')}
            onPickup={() => setPresence(child.id, 'picked-up')}
            onAssign={(assigned) => updateChild(child.id, { assigned })}
          />
        ))}
      </div>

      {studioChild ? (
        <MiniStudio
          child={studioChild}
          onClose={() => setStudioId(null)}
          onPointsChange={(sproutPoints) => updateChild(studioChild.id, { sproutPoints })}
        />
      ) : null}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="surface rounded-[24px] p-5">
      <p className="text-[12px] text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl">{value}</p>
    </div>
  )
}

function ChildCard({
  child,
  onStudio,
  onCheckIn,
  onSend,
  onPickup,
  onAssign,
}: {
  child: RosterChild
  onStudio: () => void
  onCheckIn: () => void
  onSend: () => void
  onPickup: () => void
  onAssign: (assigned: ClassroomId) => void
}) {
  const room = classroomById(child.assigned)
  return (
    <article className="rounded-[28px] bg-white p-5 shadow-[var(--shadow-soft)]">
      <button type="button" onClick={onStudio} className="flex w-full items-center gap-4 text-left">
        <Avatar file={child.avatar} alt={child.name} size={72} ring={child.ring} />
        <div>
          <p className="font-display text-xl">{child.firstName}</p>
          <p className="text-sm text-muted">{child.name}</p>
          <p className="mt-1 inline-flex items-center gap-2 text-[12px] text-muted">
            <span className={`h-2 w-2 rounded-full ${presenceTone(child.presence)}`} />
            {presenceLabel(child.presence)}
          </p>
        </div>
      </button>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-emerald-soft px-3 py-1 text-[12px] text-emerald">{room.label}</span>
        <span className="rounded-full bg-canvas px-3 py-1 text-[12px] text-muted">{child.sproutPoints} pts</span>
      </div>

      <label className="mt-4 block text-[12px] text-muted">
        Assigned classroom
        <select
          value={child.assigned}
          onChange={(event) => onAssign(Number(event.target.value) as ClassroomId)}
          className="mt-1 w-full rounded-2xl bg-canvas px-3 py-2 text-sm text-ink outline-none"
        >
          {classrooms.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label} · {item.ages}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {child.presence === 'not-yet-in' ? (
          <button type="button" onClick={onCheckIn} className="rounded-full bg-emerald px-4 py-2 text-[13px] text-white">
            Check in
          </button>
        ) : null}
        {child.presence === 'homeroom' ? (
          <button type="button" onClick={onSend} className="rounded-full bg-emerald-soft px-4 py-2 text-[13px] text-emerald">
            Send to {room.label}
          </button>
        ) : null}
        {child.presence === 'in-classroom' ? (
          <button type="button" onClick={onPickup} className="rounded-full bg-canvas px-4 py-2 text-[13px] text-ink">
            Mark picked up
          </button>
        ) : null}
      </div>
    </article>
  )
}
