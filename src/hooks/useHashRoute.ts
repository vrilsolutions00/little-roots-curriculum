import { useEffect, useState } from 'react'
import type { PortalRoute } from '../data/types'
import { ensureDefaultHash, parseHash } from '../lib/hash'

export function useHashRoute(): PortalRoute {
  const [route, setRoute] = useState<PortalRoute>(() => {
    ensureDefaultHash()
    return parseHash()
  })

  useEffect(() => {
    ensureDefaultHash()
    const onHash = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}
