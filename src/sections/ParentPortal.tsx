import { Avatar } from '../components/Avatar'
import { QrMark } from '../components/QrMark'
import { classroomById } from '../data/classrooms'
import { featuredChild, subjects } from '../data/children'
import { planFor } from '../lib/curriculum'

const plan = planFor(1, featuredChild.classroomId)
const room = classroomById(featuredChild.classroomId)

const moments = [
  { title: 'Circle time', note: 'Ava named the seed and the sprout.' },
  { title: 'Garden table', note: 'Pressed a bean seed into damp soil.' },
]

export function ParentPortal() {
  return (
    <section id="parents" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-[13px] font-medium tracking-[0.18em] text-emerald uppercase">Family phone</p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">What parents see tonight.</h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            After the end-of-day scan, {featuredChild.firstName}’s portal holds today’s worksheets by
            subject, a few photo moments, Sprout Points, and a two-minute home activity.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[340px] rounded-[42px] bg-[#1c1917] p-3 shadow-[0_30px_80px_rgb(28_25_23_/_0.2)]">
          <div className="overflow-hidden rounded-[34px] bg-[#f7f7f5]">
            <div className="flex justify-center pt-3">
              <div className="h-5 w-24 rounded-full bg-[#1c1917]" />
            </div>
            <div className="px-5 pb-8 pt-5">
              <p className="text-[12px] text-muted">Little Roots · Today</p>
              <div className="mt-4 flex items-center gap-4">
                <Avatar file={featuredChild.avatar} alt={featuredChild.name} size={84} />
                <div>
                  <h3 className="font-display text-2xl">{featuredChild.firstName}</h3>
                  <p className="text-sm text-muted">
                    {room.label} · {room.ages}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-emerald">
                    <span className="h-2 w-2 rounded-full bg-sage" />
                    {featuredChild.sproutPoints} Sprout Points
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Today’s worksheets</p>
                <div className="mt-3 space-y-2">
                  {subjects.slice(0, 3).map((subject) => (
                    <div key={subject} className="flex items-center justify-between rounded-2xl bg-white px-3 py-3 shadow-[var(--shadow-soft)]">
                      <div>
                        <p className="text-sm">{subject}</p>
                        <p className="text-[12px] text-muted">Seeds & Sprouts · scanned 3:42 PM</p>
                      </div>
                      <QrMark value={`LR:${featuredChild.id.toUpperCase()}:${subject.toUpperCase()}:W01`} size={36} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Photo moments</p>
                <div className="mt-3 space-y-2">
                  {moments.map((moment) => (
                    <div key={moment.title} className="rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-soft)]">
                      <p className="text-sm">{moment.title}</p>
                      <p className="text-[12px] text-muted">{moment.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-[24px] bg-emerald-soft p-4">
                <p className="text-[12px] tracking-[0.14em] text-emerald uppercase">Tonight · 2 minutes</p>
                <p className="mt-2 text-sm leading-6 text-ink">{plan.homeActivity}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
