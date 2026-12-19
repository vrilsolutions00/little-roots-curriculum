import { useMemo, useState, type ReactNode } from 'react'
import { Avatar } from '../components/Avatar'
import { QrMark } from '../components/QrMark'
import { classroomById } from '../data/classrooms'
import { children, subjects } from '../data/children'
import type { Child, Subject } from '../data/types'

type Sheet = {
  id: string
  child: Child
  subject: Subject
  kind: 'batch' | 'late'
}

const demoChild = children.find((child) => child.id === 'ava') ?? children[0]
const demoSubject: Subject = 'Science'
const roster = children.slice(0, 6)

function childSubjectCode(child: Child, subject: Subject) {
  return `LR:${child.id.toUpperCase()}:${subject.toUpperCase()}:W01`
}

function subjectCode(subject: Subject) {
  return `LR:MASTER:${subject.toUpperCase()}:W01`
}

function cubbyCode(child: Child) {
  return `LR:CUBBY:${child.id.toUpperCase()}`
}

export function PrintStudio() {
  return (
    <section id="print" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="max-w-2xl">
        <p className="text-[13px] font-medium tracking-[0.18em] text-emerald uppercase">Paper to portal</p>
        <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Print once at 9:00. Scan once at pickup.</h2>
        <p className="mt-4 text-[16px] leading-7 text-muted">
          Each morning the printer lays down a named sheet for every child. Late arrivals get a blank
          master. Cubby stickers carry the child’s Mini and personal QR so a photocopy still finds the
          right family.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <BatchSheet child={demoChild} subject={demoSubject} />
        <MasterSheet subject={demoSubject} classroomLabel="Classroom 3 · Age 3" />
        <CubbySheet />
      </div>

      <BatchSimulator />
    </section>
  )
}

function SheetChrome({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: ReactNode
}) {
  return (
    <article className="paper rounded-[8px] p-6">
      <p className="text-[11px] tracking-[0.18em] text-emerald uppercase">{kicker}</p>
      <h3 className="mt-2 font-display text-2xl text-ink">{title}</h3>
      <div className="mt-6">{children}</div>
    </article>
  )
}

function BatchSheet({ child, subject }: { child: Child; subject: Subject }) {
  const room = classroomById(child.classroomId)
  return (
    <SheetChrome kicker="09:00 AM batch sheet" title="Named for the child">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar file={child.avatar} alt={child.name} size={64} />
          <div>
            <p className="font-display text-xl">{child.name}</p>
            <p className="text-sm text-muted">{room.label}</p>
            <p className="text-sm text-muted">{room.ages}</p>
            <p className="mt-1 text-sm text-emerald">{subject} · Seeds & Sprouts</p>
          </div>
        </div>
        <QrMark value={childSubjectCode(child, subject)} size={84} />
      </div>
      <div className="mt-8 space-y-3">
        <div className="h-24 rounded-2xl bg-[#f3efe6]" />
        <p className="text-sm leading-6 text-muted">
          Draw the seed, the roots, and the sprout. Teacher note prints under the drawing box after
          circle time.
        </p>
      </div>
      <p className="mt-6 text-[11px] tracking-wide text-muted">Child + Subject QR · auto-files to {child.firstName}’s portal</p>
    </SheetChrome>
  )
}

function MasterSheet({ subject, classroomLabel }: { subject: Subject; classroomLabel: string }) {
  return (
    <SheetChrome kicker="Blank master copy" title="One per worksheet, per room">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xl">Late arrival</p>
          <p className="text-sm text-muted">{classroomLabel}</p>
          <p className="mt-1 text-sm text-emerald">{subject} · Seeds & Sprouts</p>
        </div>
        <QrMark value={subjectCode(subject)} size={84} />
      </div>
      <div className="mt-8 space-y-3">
        <div className="h-24 rounded-2xl bg-[#f3efe6]" />
        <p className="text-sm leading-6 text-muted">
          Name line stays blank. After photocopying, the cubby QR tells the scanner which child owns
          the page.
        </p>
      </div>
      <p className="mt-6 text-[11px] tracking-wide text-muted">Subject QR · waits for cubby routing</p>
    </SheetChrome>
  )
}

function CubbySheet() {
  return (
    <SheetChrome kicker="Cubby QR sticker sheet" title="Mini beside the code">
      <div className="space-y-2">
        {roster.map((child) => (
          <div key={child.id} className="flex items-center gap-3 rounded-2xl bg-[#f7f4ee] px-3 py-2">
            <Avatar file={child.avatar} alt={child.name} size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium">{child.firstName}</p>
              <p className="text-[11px] text-muted">Cubby · Classroom {child.classroomId}</p>
            </div>
            <QrMark value={cubbyCode(child)} size={40} />
          </div>
        ))}
      </div>
      <p className="mt-5 text-[11px] leading-5 tracking-wide text-muted">
        Stick one inside each cubby. A late photocopy plus this code routes to the right portal.
      </p>
    </SheetChrome>
  )
}

function BatchSimulator() {
  const sheets = useMemo<Sheet[]>(
    () =>
      roster.flatMap((child) =>
        subjects.slice(0, 3).map((subject) => ({
          id: `${child.id}-${subject}`,
          child,
          subject,
          kind: 'batch' as const,
        })),
      ),
    [],
  )

  const [printed, setPrinted] = useState(false)
  const [scanned, setScanned] = useState(0)
  const [running, setRunning] = useState(false)

  const folders = useMemo(() => {
    const map = new Map<string, Sheet[]>()
    for (const sheet of sheets.slice(0, scanned)) {
      const key = sheet.child.id
      map.set(key, [...(map.get(key) ?? []), sheet])
    }
    return map
  }, [scanned, sheets])

  function printBatch() {
    setPrinted(true)
    setScanned(0)
  }

  function scanStack() {
    if (!printed || running) return
    setRunning(true)
    setScanned(0)
    let next = 0
    const timer = window.setInterval(() => {
      next += 1
      setScanned(next)
      if (next >= sheets.length) {
        window.clearInterval(timer)
        setRunning(false)
      }
    }, 180)
  }

  return (
    <div className="surface mt-16 rounded-[32px] p-6 md:p-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[13px] font-medium tracking-[0.18em] text-emerald uppercase">Simulator</p>
          <h3 className="mt-2 font-display text-3xl text-ink">09:00 batch print & end-of-day scan</h3>
          <p className="mt-3 max-w-xl text-[15px] leading-6 text-muted">
            Teachers feed the stack once. Pages auto-sort by child and subject, then land in the parent
            portal.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={printBatch} className="rounded-full bg-emerald px-5 py-3 text-sm text-white">
            Print 09:00 batch
          </button>
          <button
            type="button"
            onClick={scanStack}
            disabled={!printed || running}
            className="rounded-full bg-canvas px-5 py-3 text-sm text-ink disabled:opacity-40"
          >
            {running ? 'Scanning…' : 'Scan end-of-day stack'}
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] bg-canvas p-5">
          <p className="text-sm text-muted">
            {!printed
              ? 'Tray is empty'
              : scanned >= sheets.length
                ? 'Tray is clear'
                : `${sheets.length - scanned} sheets left in the tray`}
          </p>
          <div className="mt-4 space-y-2">
            {(printed ? sheets : []).slice(scanned, scanned + 5).map((sheet) => (
              <div key={sheet.id} className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-[var(--shadow-soft)]">
                <Avatar file={sheet.child.avatar} alt={sheet.child.name} size={36} />
                <div className="flex-1">
                  <p className="text-sm">{sheet.child.firstName}</p>
                  <p className="text-[12px] text-muted">{sheet.subject}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-amber" />
              </div>
            ))}
            {printed && scanned >= sheets.length ? (
              <p className="pt-4 text-sm text-emerald">Stack cleared. Every page found a folder.</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {roster.map((child) => {
            const filed = folders.get(child.id) ?? []
            return (
              <div key={child.id} className="rounded-[24px] bg-canvas p-4">
                <div className="flex items-center gap-3">
                  <Avatar file={child.avatar} alt={child.name} size={40} />
                  <div>
                    <p className="text-sm font-medium">{child.firstName}</p>
                    <p className="text-[12px] text-muted">{filed.length} pages filed</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {filed.map((sheet) => (
                    <span key={sheet.id} className="inline-flex items-center gap-1 text-[12px] text-emerald">
                      <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                      {sheet.subject}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
