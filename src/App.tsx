import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { Home } from './pages/Home'
import { SHOW_BOOKS } from './data/site'
import { Toast } from './components/Toast'

const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const ProgressPage = lazy(() => import('./pages/ProgressPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const NotFound = lazy(() => import('./pages/NotFound'))
const TracksPage = lazy(() => import('./pages/TracksPage'))
const TrackIndex = lazy(() => import('./pages/TrackPage').then((m) => ({ default: m.TrackIndex })))
const TrackLessonPage = lazy(() => import('./pages/TrackPage').then((m) => ({ default: m.TrackLessonPage })))

export function App() {
  return (
    <HashRouter>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Suspense fallback={<div className="loading">Loading</div>}>
          <Routes>
            <Route path="/" element={SHOW_BOOKS ? <Home /> : <TracksPage />} />
            <Route path="/chapter/:id" element={SHOW_BOOKS ? <ChapterPage /> : <Navigate to="/" replace />} />
            <Route path="/tracks" element={SHOW_BOOKS ? <TracksPage /> : <Navigate to="/" replace />} />
            <Route path="/track/:track" element={<TrackIndex />} />
            <Route path="/track/:track/:lesson" element={<TrackLessonPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/roadmap" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Toast />
    </HashRouter>
  )
}
