import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { Home } from './pages/Home'

const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'))
const ProgressPage = lazy(() => import('./pages/ProgressPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

export function App() {
  return (
    <HashRouter>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Suspense fallback={<div className="loading" style={{ height: '100vh' }}>Loading</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapter/:id" element={<ChapterPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </HashRouter>
  )
}
