import { Avatar } from '../components/Avatar'
import type { AvatarFile } from '../data/types'

const cluster: { file: AvatarFile; name: string; size: string }[] = [
  { file: 'mini-sprout.jpg', name: 'Lily', size: 'h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem] md:h-28 md:w-28 xl:h-32 xl:w-32' },
  { file: 'mini-bunny.jpg', name: 'Ava', size: 'h-16 w-16 sm:h-20 sm:w-20 md:h-32 md:w-32 xl:h-36 xl:w-36' },
  { file: 'mini-fox.jpg', name: 'Mateo', size: 'h-[4.5rem] w-[4.5rem] sm:h-24 sm:w-24 md:h-36 md:w-36 xl:h-40 xl:w-40' },
  { file: 'mini-raincoat.jpg', name: 'Jonah', size: 'h-16 w-16 sm:h-20 sm:w-20 md:h-32 md:w-32 xl:h-36 xl:w-36' },
  { file: 'mini-bear.jpg', name: 'Noah', size: 'h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem] md:h-28 md:w-28 xl:h-32 xl:w-32' },
]

const jumps = [
  { href: '#curriculum', title: '52-week explorer', copy: 'Classrooms 1–5, seasons, and daily focus' },
  { href: '#print', title: 'QR print studio', copy: 'Batch sheets, masters, and cubby stickers' },
  { href: '#homeroom', title: 'Homeroom tablet', copy: 'Before 8:00 AM check-in and room send' },
  { href: '#parents', title: 'Parent portal', copy: 'Today’s scans, photos, and home prompt' },
]

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-8 pt-12 md:px-8 md:pt-20">
      <p className="text-[13px] font-medium tracking-[0.18em] text-emerald uppercase">
        Little Roots Academy · White House, Tennessee
      </p>
      <div className="mt-6 grid items-center gap-10 xl:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="max-w-2xl font-display text-[2.2rem] leading-[1.08] text-ink sm:text-[2.35rem] md:text-5xl xl:text-[3.35rem]">
            Ages 2–6 curriculum, from paper in the cubby to the family&nbsp;portal.
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-7 text-muted">
            A calm look at the Little Roots year: 52 garden-and-faith themes, classroom-ready daily
            plans, and the morning print-and-scan flow that files every worksheet without a clipboard
            chase.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#curriculum" className="rounded-full bg-emerald px-5 py-3 text-sm font-medium text-white">
              Open the 52 weeks
            </a>
            <a href="#print" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-ink shadow-[var(--shadow-soft)]">
              See the QR pipeline
            </a>
          </div>
        </div>
        <div className="flex items-end justify-center -space-x-3 pb-2 sm:-space-x-4 md:-space-x-5">
          {cluster.map((mini, index) => (
            <div
              key={mini.name}
              className={`shrink-0 ${mini.size} ${index === 2 ? 'z-30 -translate-y-2' : index === 1 || index === 3 ? 'z-20' : 'z-10'}`}
            >
              <Avatar
                file={mini.file}
                alt={`${mini.name}, a Little Roots 3D Mini`}
                className="h-full w-full shadow-[var(--shadow-soft)] ring-4 ring-[#f7f7f5]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {jumps.map((jump) => (
          <a key={jump.href} href={jump.href} className="surface rounded-[28px] p-6 transition hover:-translate-y-0.5">
            <p className="font-display text-xl text-ink">{jump.title}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{jump.copy}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
