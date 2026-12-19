import { useEffect, useMemo, useState } from 'react'
import { classrooms } from '../data/classrooms'
import type { ClassroomId, Quarter, Season, ThemeWeek } from '../data/types'
import { formatMonday, matchesQuery, planFor, quarterForWeek, seasonForWeek, weeks } from '../lib/curriculum'
import { weekForDate } from '../lib/today'
import { WeekDrawer } from '../sections/WeekDrawer'
import { useStaff } from '../state/StaffContext'

const seasons: Array<Season | 'All seasons'> = ['All seasons', 'Spring', 'Summer', 'Fall', 'Winter']
const quarters: Array<Quarter | 'All quarters'> = ['All quarters', 'Q1', 'Q2', 'Q3', 'Q4']

export function CurriculumView() {
  const { preset } = useStaff()
  const defaultRoom: ClassroomId = preset?.scope === 'my-classroom' ? preset.classroomId : 3
  const [classroomId, setClassroomId] = useState<ClassroomId>(defaultRoom)
  const [season, setSeason] = useState<(typeof seasons)[number]>('All seasons')
  const [quarter, setQuarter] = useState<(typeof quarters)[number]>('All quarters')
  const [query, setQuery] = useState('')
  const [openWeek, setOpenWeek] = useState<number | null>(null)
  const currentWeek = weekForDate().week

  useEffect(() => {
    setClassroomId(defaultRoom)
  }, [defaultRoom])

  const visible = useMemo(() => {
    return weeks.filter((week) => {
      if (season !== 'All seasons' && seasonForWeek(week.week) !== season) return false
      if (quarter !== 'All quarters' && quarterForWeek(week.week) !== quarter) return false
      return matchesQuery(week, query)
    })
  }, [query, quarter, season])

  const selectedPlan = openWeek ? planFor(openWeek, classroomId) : null

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-[13px] font-medium tracking-[0.16em] text-emerald uppercase">Curriculum</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Fifty-two weeks, five classrooms.</h1>
      <p className="mt-3 max-w-2xl text-[16px] leading-7 text-muted">
        The real Little Roots scope and sequence. This week is Week {currentWeek}. Open any card for daily
        focus, Tennessee standards, printables, and a tonight-at-home prompt.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {classrooms.map((room) => {
            const active = room.id === classroomId
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setClassroomId(room.id)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active ? 'bg-emerald text-white' : 'bg-white text-ink shadow-[var(--shadow-soft)]'
                }`}
              >
                {room.label} · {room.ages}
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search themes, verses, or daily focus"
            className="w-full rounded-full bg-white px-5 py-3 text-sm text-ink shadow-[var(--shadow-soft)] outline-none placeholder:text-muted md:max-w-sm"
          />
          <div className="flex flex-wrap gap-2">
            {seasons.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSeason(item)}
                className={`rounded-full px-3 py-2 text-[13px] ${
                  season === item ? 'bg-emerald-soft text-emerald' : 'text-muted'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {quarters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuarter(item)}
                className={`rounded-full px-3 py-2 text-[13px] ${
                  quarter === item ? 'bg-emerald-soft text-emerald' : 'text-muted'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        {visible.length} {visible.length === 1 ? 'week' : 'weeks'} · {classrooms.find((room) => room.id === classroomId)?.label}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((week) => (
          <WeekCard
            key={week.week}
            week={week}
            classroomId={classroomId}
            current={week.week === currentWeek}
            onOpen={() => setOpenWeek(week.week)}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted">No weeks match that search. Try a theme like seeds, snow, or kindness.</p>
      ) : null}

      {selectedPlan ? <WeekDrawer plan={selectedPlan} onClose={() => setOpenWeek(null)} /> : null}
    </div>
  )
}

function WeekCard({
  week,
  classroomId,
  current,
  onOpen,
}: {
  week: ThemeWeek
  classroomId: ClassroomId
  current: boolean
  onOpen: () => void
}) {
  const plan = planFor(week.week, classroomId)

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`rounded-[28px] p-6 text-left transition hover:-translate-y-0.5 ${
        current ? 'bg-white shadow-[var(--shadow-lift)] ring-2 ring-emerald' : 'surface'
      }`}
    >
      <div className="flex items-center justify-between text-[13px] text-muted">
        <span>Week {week.week}{current ? ' · This week' : ''}</span>
        <span>{formatMonday(week.monday)}</span>
      </div>
      <h3 className="mt-4 font-display text-2xl text-ink">
        {week.emoji} {week.theme}
      </h3>
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{week.verse}</p>
      <p className="mt-5 text-[13px] text-emerald">
        {plan.season} · {plan.quarter} · {plan.days[0].focus}
      </p>
    </button>
  )
}
