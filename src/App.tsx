import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import * as m from 'motion/react-m'
import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { LightboxProvider } from './components/Lightbox'
import { Nav } from './components/Nav'
import Home from './pages/Home'

const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const ResumePage = lazy(() => import('./pages/ResumePage'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Scrolls to the #section in the address, or to the top on a new page. */
function useScrollToHash() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])
}

export default function App() {
  const location = useLocation()
  useScrollToHash()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <LightboxProvider>
          <a
            href="#main"
            className="fixed left-4 top-3 z-50 -translate-y-20 rounded-md bg-paper px-4 py-2 font-medium text-ink focus:translate-y-0"
          >
            Skip to content
          </a>
          <Nav />
          <m.main
            id="main"
            tabIndex={-1}
            key={location.pathname}
            className="outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectPage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </m.main>
          <Footer />
        </LightboxProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
