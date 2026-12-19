import { useEffect, useState, type ReactNode } from 'react'
import { DemoSwitch } from '../components/DemoSwitch'
import { ScopeToggle } from '../components/ScopeToggle'
import { classroomById } from '../data/classrooms'
import { staffById } from '../data/staff'
import type { StaffView } from '../data/types'
import { parentPath, staffPath } from '../lib/hash'
import { formatRemaining } from '../lib/preset'
import { useStaff } from '../state/StaffContext'

const NAV: { view: StaffView; label: string; icon: string }[] = [
  { view: 'today', label: 'Today', icon: '☀' },
  { view: 'qr', label: 'QR Print & Scan', icon: '▦' },
  { view: 'curriculum', label: 'Curriculum', icon: '❀' },
  { view: 'settings', label: 'Settings', icon: '⚙' },
]

const COLLAPSE_KEY = 'lr-nav-collapsed'

type StaffShellProps = {
  view: StaffView
  children: ReactNode
}

export function StaffShell({ view, children }: StaffShellProps) {
  const { preset, remaining, setScope, signOut } = useStaff()
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === '1')
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0')
  }, [collapsed])

  if (!preset) return null

  const session = preset
  const profile = staffById(session.teacherId)
  const room = classroomById(session.classroomId)

  function handleSignOut() {
    signOut()
    window.location.hash = '#/staff'
    setDrawerOpen(false)
  }

  function NavPanel({ rail }: { rail: boolean }) {
    return (
      <div className="flex h-full flex-col">
        <div className={`flex items-center gap-3 px-4 pt-5 ${rail ? 'justify-center px-2' : ''}`}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-emerald text-sm text-white">LR</span>
          {rail ? null : (
            <div className="min-w-0">
              <p className="truncate font-display text-[17px]">Little Roots</p>
              <p className="truncate text-[12px] text-muted">Staff / Admin</p>
            </div>
          )}
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1 px-3">
          {NAV.map((item) => {
            const active = item.view === view
            return (
              <a
                key={item.view}
                href={staffPath(item.view)}
                onClick={() => setDrawerOpen(false)}
                title={item.label}
                className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${
                  active ? 'bg-emerald-soft text-emerald' : 'text-muted hover:bg-canvas hover:text-ink'
                } ${rail ? 'justify-center px-0' : ''}`}
              >
                <span className="grid h-8 w-8 place-items-center text-base">{item.icon}</span>
                {rail ? <span className="sr-only">{item.label}</span> : <span>{item.label}</span>}
              </a>
            )
          })}
        </nav>

        <div className={`space-y-3 px-3 pb-5 ${rail ? 'px-2' : ''}`}>
          {rail ? (
            <>
              <button
                type="button"
                title={session.scope === 'full-roster' ? 'Full Roster' : 'My Classroom'}
                onClick={() => setScope(session.scope === 'full-roster' ? 'my-classroom' : 'full-roster')}
                className="grid h-10 w-full place-items-center rounded-2xl bg-canvas text-[11px] text-emerald"
              >
                {session.scope === 'full-roster' ? 'All' : `C${session.classroomId}`}
              </button>
              <p className="text-center text-[10px] leading-4 text-emerald" title={formatRemaining(remaining)}>
                {Math.max(0, Math.floor(remaining / 3600000))}h
              </p>
            </>
          ) : (
            <ScopeToggle scope={session.scope} onChange={setScope} compact />
          )}
          {rail ? null : (
            <div className="rounded-2xl bg-canvas px-3 py-3">
              <p className="text-[12px] text-ink">{profile.label}</p>
              <p className="text-[11px] text-muted">
                {session.scope === 'full-roster' ? 'Full Roster' : `${room.label} · ${room.ages}`}
              </p>
              <p className="mt-2 text-[11px] text-emerald">{formatRemaining(remaining)}</p>
            </div>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className={`w-full rounded-2xl px-3 py-2 text-[12px] text-muted hover:text-ink ${rail ? 'px-1' : ''}`}
          >
            {rail ? 'Out' : 'Switch Teacher / Sign Out'}
          </button>
          {rail ? null : (
            <div className="px-1">
              <DemoSwitch href={parentPath()} label="Switch to Parent View" />
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-canvas">
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden bg-white shadow-[var(--shadow-soft)] transition-[width] duration-300 md:block ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <NavPanel rail={collapsed} />
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="absolute top-6 -right-3 grid h-7 w-7 place-items-center rounded-full bg-white text-xs text-muted shadow-[var(--shadow-soft)]"
          aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button type="button" className="absolute inset-0 bg-[#1c1917]/30" onClick={() => setDrawerOpen(false)} aria-label="Close menu" />
          <aside className="relative h-full w-[280px] bg-white shadow-2xl">
            <NavPanel rail={false} />
          </aside>
        </div>
      ) : null}

      <div className={`transition-[padding] duration-300 ${collapsed ? 'md:pl-[76px]' : 'md:pl-[260px]'}`}>
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-[#f7f7f5]/90 px-4 py-3 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-full bg-white px-3 py-2 text-sm shadow-[var(--shadow-soft)]"
          >
            Menu
          </button>
          <p className="text-[12px] text-emerald">{formatRemaining(remaining)}</p>
        </header>
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  )
}
