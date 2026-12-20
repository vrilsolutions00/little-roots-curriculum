import { useEffect, useState, type ReactNode } from 'react'
import type { Child, Classroom, ThemeWeek } from '../../data/types'
import { insightFor } from '../../data/parentInsights'
import { asset } from '../../lib/assets'
import { EpisodePoster } from './EpisodePoster'

type WeekendPlayProps = {
  child: Child
  classroom: Classroom
  week: ThemeWeek
}

type WeekendModal = 'video' | 'hunt' | null

const EPISODE_BEATS = [
  { at: '0:00', title: 'A tiny seed', note: 'The episode opens with a seed resting in warm soil.' },
  { at: '1:00', title: 'Roots down, sprouts up', note: 'Children watch roots reach down and a sprout stretch toward the sun.' },
  { at: '2:10', title: 'Water, sun, and a pot', note: 'A gentle planting moment closes the three-minute story.' },
]

export function WeekendPlay({ child, classroom, week }: WeekendPlayProps) {
  const [modal, setModal] = useState<WeekendModal>(null)
  const insight = insightFor(classroom, week, child.firstName)
  const huntHref = asset('printables/weekend-garden-scavenger-hunt.svg')

  useEffect(() => {
    setModal(null)
  }, [child.id])

  return (
    <section className="mt-8">
      <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Optional Weekend Play</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Only if it feels easy. Skip anything that does not fit your weekend.
      </p>

      <button
        type="button"
        onClick={() => setModal('video')}
        className="mt-3 w-full overflow-hidden rounded-[24px] bg-canvas text-left"
      >
        <EpisodePoster compact posterId="card" />
        <div className="px-4 py-3">
          <p className="text-sm leading-6 text-ink">
            Watch Together · This Week’s Little Roots Episode: {week.theme} (All Ages · 3 min)
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() => setModal('hunt')}
        className="mt-2 flex w-full items-center justify-between rounded-[24px] bg-canvas px-4 py-4 text-left"
      >
        <div>
          <p className="text-sm text-ink">Download 1-Page Weekend Garden Scavenger Hunt</p>
          <p className="mt-1 text-[12px] text-muted">Optional · zero-prep · one page</p>
        </div>
        <span className="text-[12px] text-emerald">Preview</span>
      </button>

      {modal === 'video' ? (
        <VideoPreview
          child={child}
          classroom={classroom}
          week={week}
          pairing={insight.videoPairing}
          onClose={() => setModal(null)}
        />
      ) : null}
      {modal === 'hunt' ? <HuntPreview href={huntHref} theme={week.theme} onClose={() => setModal(null)} /> : null}
    </section>
  )
}

function VideoPreview({
  child,
  classroom,
  week,
  pairing,
  onClose,
}: {
  child: Child
  classroom: Classroom
  week: ThemeWeek
  pairing: [string, string, string]
  onClose: () => void
}) {
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  useEscape(onClose)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setElapsed((value) => {
        if (value >= 12) {
          setPlaying(false)
          return 12
        }
        return value + 0.25
      })
    }, 250)
    return () => window.clearInterval(timer)
  }, [playing])

  const beatIndex = elapsed < 4 ? 0 : elapsed < 8.5 ? 1 : 2
  const beat = EPISODE_BEATS[beatIndex]
  const progress = Math.min(elapsed / 12, 1)
  const clock = formatPreviewClock(progress)

  return (
    <Overlay onClose={onClose} labelledBy="weekend-video-title">
      <article className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[28px] bg-white shadow-[var(--shadow-soft)]">
        <div className="overflow-y-auto">
          <div className="relative">
            <EpisodePoster posterId="modal" short />
            <button
              type="button"
              onClick={() => {
                if (elapsed >= 12) setElapsed(0)
                setPlaying((value) => !value)
              }}
              className="absolute right-3 bottom-3 grid h-12 w-12 place-items-center rounded-full bg-white/94 text-emerald shadow-[var(--shadow-soft)]"
              aria-label={playing ? 'Pause preview' : 'Play preview'}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
          </div>
          <div className="px-5 pt-4 pb-8">
            <p className="text-[11px] tracking-[0.16em] text-emerald uppercase">Watch Together · All Ages · 3 min</p>
            <h2 id="weekend-video-title" className="mt-2 font-display text-2xl text-ink">
              {week.theme}
            </h2>
            <p className="mt-1 text-sm text-muted">
              A short family preview. The same episode sits beside {child.firstName}’s {classroom.label} pages.
            </p>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-canvas">
              <div className="h-full rounded-full bg-emerald transition-[width]" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-[12px] text-muted">
              <span>{clock}</span>
              <span>3:00</span>
            </div>
            <div className="mt-4 rounded-2xl bg-canvas px-4 py-3">
              <p className="text-[12px] text-muted">{beat.at}</p>
              <p className="mt-1 text-sm text-ink">{beat.title}</p>
              <p className="mt-1 text-[12px] leading-5 text-muted">{beat.note}</p>
            </div>
            <div className="mt-4">
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Pairs with {classroom.label}</p>
              <ul className="mt-2 space-y-2">
                {pairing.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    <p className="text-sm leading-6 text-ink">{line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-white px-5 pt-1 pb-5">
          <button type="button" onClick={onClose} className="w-full rounded-full bg-emerald py-3 text-sm text-white">
            Close preview
          </button>
        </div>
      </article>
    </Overlay>
  )
}

function HuntPreview({ href, theme, onClose }: { href: string; theme: string; onClose: () => void }) {
  useEscape(onClose)

  return (
    <Overlay onClose={onClose} labelledBy="weekend-hunt-title">
      <article className="paper flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[8px]">
        <div className="overflow-y-auto p-5 pb-3">
          <p className="text-[11px] tracking-[0.18em] text-emerald uppercase">Optional weekend printable</p>
          <h2 id="weekend-hunt-title" className="mt-2 font-display text-2xl text-ink">
            Garden Scavenger Hunt
          </h2>
          <p className="mt-1 text-sm text-muted">{theme} · one page · nothing to buy</p>
          <div className="mt-4 overflow-hidden rounded-2xl bg-[#f3efe6]">
            <img
              src={href}
              alt="Weekend garden scavenger hunt printable preview"
              className="block h-auto w-full"
            />
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            Walk the yard, a window, or a single houseplant. Check only what you find. There is no score and no finish line.
          </p>
        </div>
        <div className="bg-paper px-5 pt-2 pb-4">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={href}
              download="little-roots-weekend-garden-scavenger-hunt.svg"
              className="rounded-full bg-emerald py-3 text-center text-sm text-white"
            >
              Download
            </a>
            <a href={href} target="_blank" rel="noreferrer" className="rounded-full bg-canvas py-3 text-center text-sm text-ink">
              Open to print
            </a>
          </div>
          <button type="button" onClick={onClose} className="mt-2 w-full rounded-full py-3 text-sm text-muted">
            Close preview
          </button>
        </div>
      </article>
    </Overlay>
  )
}

function Overlay({
  children,
  onClose,
  labelledBy,
}: {
  children: ReactNode
  onClose: () => void
  labelledBy: string
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1c1917]/35 p-4 md:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div className="flex max-h-[92vh] w-full max-w-md justify-center" onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
}

function formatPreviewClock(progress: number): string {
  const seconds = Math.round(progress * 180)
  const minutes = Math.floor(seconds / 60)
  const rest = String(seconds % 60).padStart(2, '0')
  return `${minutes}:${rest}`
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M5 3.5v11l10-5.5-10-5.5z" fill="currentColor" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <rect x="4" y="3.5" width="3.2" height="11" rx="1" fill="currentColor" />
      <rect x="10.8" y="3.5" width="3.2" height="11" rx="1" fill="currentColor" />
    </svg>
  )
}
