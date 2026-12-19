import { useHashRoute } from './hooks/useHashRoute'
import { ParentPortal } from './portals/ParentPortal'
import { StaffPortal } from './portals/StaffPortal'
import { StaffProvider } from './state/StaffContext'

export default function App() {
  const route = useHashRoute()

  if (route.portal === 'parent') {
    return <ParentPortal />
  }

  return (
    <StaffProvider>
      <StaffPortal view={route.view} />
    </StaffProvider>
  )
}
