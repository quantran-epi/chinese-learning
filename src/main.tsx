import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BottomNav, SideNav } from './components/BottomNav'
import { Certificates } from './pages/Certificates'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Home } from './pages/Home'
import { Lesson } from './pages/Lesson'
import { Onboarding } from './pages/Onboarding'
import { Profile } from './pages/Profile'
import { Read } from './pages/Read'
import { Review } from './pages/Review'
import { LearnerProvider, useLearner } from './state/LearnerContext'
import { registerSW } from 'virtual:pwa-register'
import './styles/app.css'

const Journey = lazy(() => import('./pages/Journey').then((m) => ({ default: m.Journey })))
const Write = lazy(() => import('./pages/Write').then((m) => ({ default: m.Write })))
const Listen = lazy(() => import('./pages/Listen').then((m) => ({ default: m.Listen })))
const Speak = lazy(() => import('./pages/Speak').then((m) => ({ default: m.Speak })))
const Dictionary = lazy(() => import('./pages/Dictionary').then((m) => ({ default: m.Dictionary })))
const Progress = lazy(() => import('./pages/Progress').then((m) => ({ default: m.Progress })))
const Exam = lazy(() => import('./pages/Exam').then((m) => ({ default: m.Exam })))
const LessonIntro = lazy(() => import('./pages/LessonIntro').then((m) => ({ default: m.LessonIntro })))

registerSW({
  immediate: true,
  onNeedReload: () => {
    // vite-plugin-pwa autoUpdate reloads by default; defer until the page is left so exams are not interrupted mid-view.
    window.addEventListener('pagehide', () => window.location.reload(), { once: true })
  }
})

function App() {
  const { message } = useLearner()
  return (
    <>
      <SideNav />
      <ErrorBoundary>
        <Suspense fallback={<div className="app"><div className="card">Đang mở trang…</div></div>}>
          <Routes>
            <Route path="/start" element={<Onboarding />} />
            <Route path="/lesson/:id" element={<LessonIntro />} />
            <Route path="/lesson/:id/practice" element={<Lesson />} />
            <Route path="/" element={<><Home /><BottomNav /></>} />
            <Route path="/certificates" element={<><Certificates /><BottomNav /></>} />
            <Route path="/journey" element={<><Journey /><BottomNav /></>} />
            <Route path="/review" element={<><Review /><BottomNav /></>} />
            <Route path="/write" element={<><Write /><BottomNav /></>} />
            <Route path="/listen" element={<><Listen /><BottomNav /></>} />
            <Route path="/speak" element={<><Speak /><BottomNav /></>} />
            <Route path="/read" element={<><Read /><BottomNav /></>} />
            <Route path="/dictionary" element={<><Dictionary /><BottomNav /></>} />
            <Route path="/progress" element={<><Progress /><BottomNav /></>} />
            <Route path="/exam" element={<><Exam /><BottomNav /></>} />
            <Route path="/profile" element={<><Profile /><BottomNav /></>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      {message && <div className="toast" role="status">{message}</div>}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <LearnerProvider><App /></LearnerProvider>
    </HashRouter>
  </StrictMode>
)
