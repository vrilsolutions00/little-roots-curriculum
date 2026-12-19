import type { PortalRoute, StaffView } from '../data/types'

const STAFF_VIEWS: StaffView[] = ['today', 'qr', 'curriculum', 'settings']

export function parseHash(hash = window.location.hash): PortalRoute {
  const raw = hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  if (!raw || raw === 'staff') return { portal: 'staff', view: 'today' }
  if (raw === 'parent' || raw.startsWith('parent/')) return { portal: 'parent' }

  const [root, maybeView] = raw.split('/')
  if (root === 'staff') {
    const view = STAFF_VIEWS.includes(maybeView as StaffView) ? (maybeView as StaffView) : 'today'
    return { portal: 'staff', view }
  }

  return { portal: 'staff', view: 'today' }
}

export function staffPath(view: StaffView = 'today'): string {
  return view === 'today' ? '#/staff' : `#/staff/${view}`
}

export function parentPath(): string {
  return '#/parent'
}

export function go(path: string) {
  if (window.location.hash === path) return
  window.location.hash = path
}

export function ensureDefaultHash() {
  if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/staff`)
  }
}
