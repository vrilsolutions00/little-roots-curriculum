import { useMemo, useState } from 'react'
import { Avatar } from '../components/Avatar'
import { DemoSwitch } from '../components/DemoSwitch'
import { QrMark } from '../components/QrMark'
import { classroomById } from '../data/classrooms'
import { children, featuredChild, subjects } from '../data/children'
import type { Child, Subject } from '../data/types'
import { loadRoster, presenceLabel, presenceTone } from '../lib/attendance'
import { planFor } from '../lib/curriculum'
import { staffPath } from '../lib/hash'
import { formatToday, todayFocus, weekForDate } from '../lib/today'
import { WeeklyInsightCard } from './parent/WeeklyInsightCard'
import { WeekendPlay } from './parent/WeekendPlay'

export function ParentPortal() {
  const roster = useMemo(() => loadRoster(), [])
  const [childId, setChildId] = useState(featuredChild.id)
  const [preview, setPreview] = useState<Subject | null>(null)
  const child = children.find((item) => item.id === childId) ?? featuredChild
  const live = roster.find((item) => item.id === child.id)
  const classroomId = live?.assigned ?? child.classroomId
  const room = classroomById(classroomId)
  const week = weekForDate()
  const plan = planFor(week.week, classroomId)
  const focus = todayFocus(week)
  const points = live?.sproutPoints ?? child.sproutPoints
  const presence = live?.presence ?? 'not-yet-in'

  const scanned = presence === 'picked-up'
  const inCare = presence === 'homeroom' || presence === 'in-classroom'
  const moments = scanned
    ? [
        { title: 'Circle time', note: `${child.firstName} named today’s focus: ${focus.focus}.` },
        { title: 'Studio table', note: `${child.firstName} finished the ${week.theme.toLowerCase()} invitation with a grown-up nearby.` },
      ]
    : inCare
      ? [{ title: 'Morning arrival', note: `${child.firstName} is settled in for the day. Moments will appear after pickup.` }]
      : []

  return (
    <div className="min-h-screen bg-canvas px-4 py-6 md:py-10">
      <div className="mx-auto w-full max-w-[430px]">
        <label className="flex items-center justify-between gap-3 text-[12px] text-muted">
          <span>Previewing parent of:</span>
          <select
            value={child.id}
            onChange={(event) => setChildId(event.target.value)}
            className="max-w-[220px] rounded-full bg-white px-3 py-1.5 text-[12px] text-ink shadow-[var(--shadow-soft)] outline-none"
          >
            {children.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <div className="mt-2 text-right">
          <DemoSwitch href={staffPath()} label="Switch to Staff View" />
        </div>

        <div className="mt-5 overflow-hidden rounded-[36px] bg-white shadow-[var(--shadow-soft)]">
          <div className="px-6 pb-8 pt-7">
            <p className="text-[12px] text-muted">Little Roots · {formatToday()}</p>
            <div className="mt-6 flex flex-col items-center text-center">
              <Avatar file={child.avatar} alt={child.name} size={148} ring={child.ring} />
              <h1 className="mt-5 font-display text-4xl">{child.firstName}</h1>
              <p className="mt-1 text-sm text-muted">
                {room.label} · {room.ages}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-emerald">
                <span className="h-2 w-2 rounded-full bg-sage" />
                {points} Sprout Points
              </p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-canvas px-3 py-1.5 text-[13px] text-ink">
                <span className={`h-2 w-2 rounded-full ${presenceTone(presence)}`} />
                {presenceLabel(presence)}
              </p>
            </div>

            <section className="mt-8">
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Today’s worksheets</p>
              <div className="mt-3 space-y-2">
                {scanned ? (
                  subjects.map((subject) => (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => setPreview(subject)}
                      className="flex w-full items-center justify-between rounded-2xl bg-canvas px-3 py-3 text-left"
                    >
                      <div>
                        <p className="text-sm">{subject}</p>
                        <p className="text-[12px] text-muted">{week.theme} · scanned 3:42 PM</p>
                      </div>
                      <QrMark value={`LR:${child.id.toUpperCase()}:${subject.toUpperCase().replace(' ', '')}:W${String(week.week).padStart(2, '0')}`} size={36} />
                    </button>
                  ))
                ) : (
                  <p className="rounded-2xl bg-canvas px-4 py-4 text-sm leading-6 text-muted">
                    {inCare
                      ? 'Today’s pages are in the classroom. They will appear here after the end-of-day scan.'
                      : 'Worksheets appear after check-in and the end-of-day scan.'}
                  </p>
                )}
              </div>
            </section>

            <section className="mt-8">
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Teacher moments</p>
              <div className="mt-3 space-y-2">
                {moments.length > 0 ? (
                  moments.map((moment) => (
                    <div key={moment.title} className="rounded-2xl bg-canvas px-4 py-3">
                      <p className="text-sm">{moment.title}</p>
                      <p className="text-[12px] text-muted">{moment.note}</p>
                    </div>
                  ))
                ) : (
                  <p className="rounded-2xl bg-canvas px-4 py-4 text-sm text-muted">No teacher moments yet today.</p>
                )}
              </div>
            </section>

            <WeeklyInsightCard key={child.id} firstName={child.firstName} classroom={room} week={week} />

            <WeekendPlay child={child} classroom={room} week={week} />

            <section className="mt-8 rounded-[24px] bg-emerald-soft p-4">
              <p className="text-[12px] tracking-[0.14em] text-emerald uppercase">Tonight · 2 minutes</p>
              <p className="mt-2 text-sm leading-6 text-ink">{plan.homeActivity}</p>
            </section>
          </div>
        </div>
      </div>

      {preview ? <PaperPreview child={child} subject={preview} theme={week.theme} week={week.week} onClose={() => setPreview(null)} /> : null}
    </div>
  )
}

function PaperPreview({
  child,
  subject,
  theme,
  week,
  onClose,
}: {
  child: Child
  subject: Subject
  theme: string
  week: number
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1c1917]/35 p-4 md:items-center" onClick={onClose}>
      <article className="paper w-full max-w-md rounded-[8px] p-6" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-emerald uppercase">Scanned worksheet</p>
            <h2 className="mt-2 font-display text-2xl">{subject}</h2>
            <p className="mt-1 text-sm text-muted">
              {child.name} · {theme}
            </p>
          </div>
          <QrMark value={`LR:${child.id.toUpperCase()}:${subject.toUpperCase().replace(' ', '')}:W${String(week).padStart(2, '0')}`} size={72} />
        </div>
        <div className="mt-6 rounded-2xl bg-[#f3efe6] p-4">
          <p className="text-[12px] tracking-[0.14em] text-muted uppercase">{theme} invitation</p>
          <p className="mt-2 font-display text-xl text-ink">
            {subject === 'Literacy'
              ? `Trace and tell one word about ${theme.toLowerCase()}.`
              : subject === 'Math'
                ? `Count the ${theme.toLowerCase()} pictures on the page.`
                : subject === 'Art'
                  ? `Draw today’s ${theme.toLowerCase()} scene.`
                  : `Cut, glue, or pinch materials that belong with ${theme.toLowerCase()}.`}
          </p>
          <div className="mt-4 h-24 rounded-xl bg-white/70" />
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Auto-filed from the end-of-day scan. This page belongs only to {child.firstName}’s family portal.
        </p>
        <button type="button" onClick={onClose} className="mt-6 w-full rounded-full bg-emerald py-3 text-sm text-white">
          Close preview
        </button>
      </article>
    </div>
  )
}
