import { useEffect } from 'react'
import type { WeekPlan } from '../data/types'
import { formatMonday } from '../lib/curriculum'

type WeekDrawerProps = {
  plan: WeekPlan
  onClose: () => void
}

export function WeekDrawer({ plan, onClose }: WeekDrawerProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1c1917]/25 backdrop-blur-[2px]" onClick={onClose}>
      <aside
        className="animate-slide-in h-full w-full max-w-xl overflow-x-hidden overflow-y-auto bg-white px-6 py-8 shadow-2xl md:px-10"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="week-drawer-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] tracking-wide text-muted">
              Week {plan.week.week} · {formatMonday(plan.week.monday)} · {plan.classroom.label} · {plan.classroom.ages}
            </p>
            <h2 id="week-drawer-title" className="mt-2 font-display text-3xl text-ink">
              {plan.week.emoji} {plan.week.theme}
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-muted">{plan.week.verse}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-canvas px-3 py-2 text-sm text-muted"
          >
            Close
          </button>
        </div>

        <section className="mt-10">
          <h3 className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Monday–Friday</h3>
          <ol className="mt-4 space-y-5">
            {plan.days.map((day) => (
              <li key={day.day}>
                <p className="text-sm text-muted">{day.day}</p>
                <p className="mt-1 font-display text-xl text-ink">{day.focus}</p>
                <p className="mt-1 text-[15px] leading-6 text-muted">{day.invitation}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h3 className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">
            Tennessee Early Learning Developmental Standards
          </h3>
          <ul className="mt-4 space-y-3">
            {plan.standards.map((standard) => (
              <li key={standard.code} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" />
                <p className="text-[15px] leading-6 text-ink">
                  <span className="font-medium">{standard.code}</span>
                  <span className="text-muted"> · {standard.label}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h3 className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Printable worksheets</h3>
          <ul className="mt-4 space-y-2 text-[15px] text-ink">
            {plan.worksheets.map((sheet) => (
              <li key={sheet}>{sheet}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-[28px] bg-emerald-soft p-6">
          <h3 className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Tonight at home · 2 minutes</h3>
          <p className="mt-3 text-[16px] leading-7 text-ink">{plan.homeActivity}</p>
        </section>
      </aside>
    </div>
  )
}
