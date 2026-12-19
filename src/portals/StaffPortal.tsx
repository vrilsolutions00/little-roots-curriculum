import { useEffect } from 'react'
import type { StaffView } from '../data/types'
import { useStaff } from '../state/StaffContext'
import { CurriculumView } from '../views/CurriculumView'
import { QrView } from '../views/QrView'
import { SettingsView } from '../views/SettingsView'
import { TodayView } from '../views/TodayView'
import { StaffLogin } from './StaffLogin'
import { StaffShell } from './StaffShell'

export function StaffPortal({ view }: { view: StaffView }) {
  const { preset, login } = useStaff()

  useEffect(() => {
    if (!preset && window.location.hash !== '#/staff') {
      window.location.hash = '#/staff'
    }
  }, [preset])

  if (!preset) {
    return <StaffLogin onEnter={login} />
  }

  return (
    <StaffShell view={view}>
      {view === 'today' ? <TodayView /> : null}
      {view === 'qr' ? <QrView /> : null}
      {view === 'curriculum' ? <CurriculumView /> : null}
      {view === 'settings' ? <SettingsView /> : null}
    </StaffShell>
  )
}
