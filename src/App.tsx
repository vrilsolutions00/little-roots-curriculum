import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { CurriculumExplorer } from './sections/CurriculumExplorer'
import { Hero } from './sections/Hero'
import { HomeroomPortal } from './sections/HomeroomPortal'
import { ParentPortal } from './sections/ParentPortal'
import { PrintStudio } from './sections/PrintStudio'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      <main>
        <Hero />
        <CurriculumExplorer />
        <PrintStudio />
        <HomeroomPortal />
        <ParentPortal />
      </main>
      <Footer />
    </div>
  )
}
