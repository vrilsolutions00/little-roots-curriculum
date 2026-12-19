import { useMemo, useState } from 'react'
import { Avatar } from '../components/Avatar'
import { classroomById, classrooms } from '../data/classrooms'
import { children as roster } from '../data/children'
import type { Child, ClassroomId } from '../data/types'
import { MiniStudio } from './MiniStudio'

type Presence = 'waiting' | 'checked-in' | 'sent'

type HomeroomChild = Child & {
  presence: Presence
  assigned: ClassroomId
}

export function HomeroomPortal() {
  const [kids, setKids] = useState<HomeroomChild[]>(
    roster.map((child) => ({ ...child, presence: 'waiting', assigned: child.classroomId })),
  )
  const [studioId, setStudioId] = useState<string | null>(null)

  const waitingToSend = kids.filter((child) => child.presence === 'checked-in')
  const studioChild = kids.find((child) => child.id === studioId) ?? null

  const grouped = useMemo(() => {
    return {
      homeroom: kids.filter((child) => child.presence !== 'sent'),
      sent: kids.filter((child) => child.presence === 'sent'),
    }
  }, [kids])

  function update(id: string, patch: Partial<HomeroomChild>) {
    setKids((current) => current.map((child) => (child.id === id ? { ...child, ...patch } : child)))
  }

  function sendAll() {
    setKids((current) =>
      current.map((child) => (child.presence === 'checked-in' ? { ...child, presence: 'sent' } : child)),
    )
  }

  return (
    <section id="homeroom" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="max-w-2xl">
        <p className="text-[13px] font-medium tracking-[0.18em] text-emerald uppercase">Teacher tablet</p>
        <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Homeroom before 8:00 AM.</h2>
        <p className="mt-4 text-[16px] leading-7 text-muted">
          Children gather in the Main Free Play Area. One tap checks them in. Assigned classrooms are
          already filled. Send the whole group, or walk one child at a time.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-[36px] bg-[#1c1917] p-3 shadow-[0_30px_80px_rgb(28_25_23_/_0.18)] md:p-4">
        <div className="relative min-h-[640px] overflow-hidden rounded-[28px] bg-[#f7f7f5] p-5 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] tracking-[0.16em] text-muted uppercase">Main Free Play · Homeroom</p>
              <h3 className="mt-1 font-display text-3xl">Good morning, teachers</h3>
            </div>
            <button
              type="button"
              onClick={sendAll}
              disabled={waitingToSend.length === 0}
              className="w-full rounded-full bg-emerald px-5 py-3 text-center text-sm text-white disabled:opacity-40 md:w-auto"
            >
              Send all students to assigned classroom ({waitingToSend.length})
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {grouped.homeroom.map((child) => {
              const room = classroomById(child.assigned)
              return (
                <article key={child.id} className="rounded-[28px] bg-white p-5 shadow-[var(--shadow-soft)]">
                  <button type="button" onClick={() => setStudioId(child.id)} className="flex w-full items-center gap-4 text-left">
                    <Avatar file={child.avatar} alt={child.name} size={72} />
                    <div>
                      <p className="font-display text-xl">{child.firstName}</p>
                      <p className="text-sm text-muted">{child.name}</p>
                      <p className="mt-1 inline-flex items-center gap-2 text-[12px] text-muted">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            child.presence === 'checked-in' ? 'bg-sage' : 'bg-amber'
                          }`}
                        />
                        {child.presence === 'checked-in' ? 'Checked in' : 'Waiting'}
                      </p>
                    </div>
                  </button>

                  <label className="mt-4 block text-[12px] text-muted">
                    Assigned classroom
                    <select
                      value={child.assigned}
                      onChange={(event) => update(child.id, { assigned: Number(event.target.value) as ClassroomId })}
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
                    {child.presence === 'waiting' ? (
                      <button
                        type="button"
                        onClick={() => update(child.id, { presence: 'checked-in' })}
                        className="rounded-full bg-emerald px-4 py-2 text-[13px] text-white"
                      >
                        Check in
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => update(child.id, { presence: 'sent' })}
                        className="rounded-full bg-emerald-soft px-4 py-2 text-[13px] text-emerald"
                      >
                        Send to {room.label}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>

          {grouped.sent.length > 0 ? (
            <div className="mt-8">
              <p className="text-sm text-muted">Already in classrooms</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {grouped.sent.map((child) => (
                  <div key={child.id} className="flex items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1 shadow-[var(--shadow-soft)]">
                    <Avatar file={child.avatar} alt={child.name} size={32} />
                    <span className="text-sm">
                      {child.firstName} · {classroomById(child.assigned).label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {studioChild ? <MiniStudio child={studioChild} onClose={() => setStudioId(null)} /> : null}
        </div>
      </div>
    </section>
  )
}
