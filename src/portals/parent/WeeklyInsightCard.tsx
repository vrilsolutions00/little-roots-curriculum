import { useState } from 'react'
import type { Classroom, ThemeWeek } from '../../data/types'
import { insightFor } from '../../data/parentInsights'

type WeeklyInsightCardProps = {
  firstName: string
  classroom: Classroom
  week: ThemeWeek
}

export function WeeklyInsightCard({ firstName, classroom, week }: WeeklyInsightCardProps) {
  const [open, setOpen] = useState(false)
  const insight = insightFor(classroom, week, firstName)

  return (
    <section className="mt-8">
      <p className="text-[12px] tracking-[0.14em] text-muted uppercase">This Week’s Growth · Friday Recap</p>
      <div className="mt-3 rounded-[24px] bg-canvas px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[22px] leading-7 text-ink">{week.theme}</p>
            <p className="mt-1 text-[12px] text-muted">
              {classroom.label} · {classroom.ages}
            </p>
          </div>
          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] text-emerald shadow-[var(--shadow-soft)]">
            Week {week.week}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{insight.intro}</p>
        <ul className="mt-4 space-y-2.5">
          {insight.milestones.map((milestone) => (
            <li key={milestone} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
              <p className="text-sm leading-6 text-ink">{milestone}</p>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="mt-4 text-[12px] text-muted transition hover:text-emerald"
        >
          {open ? 'Hide TN Early Learning Standards' : 'View TN Early Learning Standards'}
        </button>
        {open ? (
          <ul className="mt-3 space-y-2 rounded-2xl bg-white px-3 py-3">
            {insight.standards.map((standard) => (
              <li key={standard.code} className="text-[12px] leading-5 text-muted">
                <span className="font-medium text-ink">{standard.code}</span>
                <span> · {standard.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
