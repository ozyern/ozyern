import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import AboutPage from './components/AboutPage'
import ArtifactsShowcase from './components/ArtifactsShowcase'
import CuttingMatWorkbench from './components/CuttingMatWorkbench'
import DeskFrame from './components/DeskFrame'
import DrawerModal from './components/DrawerModal'
import Footer from './components/Footer'
import Header from './components/Header'
import NotebookHero from './components/NotebookHero'
import StickyCollageBand from './components/StickyCollageBand'
import TechMarquee from './components/TechMarquee'
import WorkPage from './components/WorkPage'
import { FLAGSHIPS, PROFILE } from './data/site'

function normalizeRoute(path) {
  if (!path) return '/'
  const clean = path.replace(/\/+$/, '') || '/'
  if (clean === '/work' || clean === '/about') return clean
  return '/'
}

export default function App() {
  const [route, setRoute] = useState('/')
  const [copied, setCopied] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const copyTimerRef = useRef(0)

  useEffect(() => {
    setRoute(normalizeRoute(window.location.pathname))

    const onPop = () => setRoute(normalizeRoute(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const navigate = useCallback((nextPath) => {
    const normalized = normalizeRoute(nextPath)
    if (typeof window !== 'undefined' && normalizeRoute(window.location.pathname) !== normalized) {
      window.history.pushState(null, '', normalized)
    }
    setRoute(normalized)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const copyEmail = useCallback(async () => {
    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email)
        ok = true
      }
    } catch {
      ok = false
    }

    if (!ok) {
      const el = document.createElement('textarea')
      el.value = PROFILE.email
      el.setAttribute('readonly', '')
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(el)
    }

    if (ok) {
      setCopied(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400)
    }
  }, [])

  const handleSelectArtifactById = useCallback((id) => {
    const found = FLAGSHIPS.find((p) => p.id === id)
    if (found) setSelectedProject(found)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="desk-page">
        <DeskFrame />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header currentRoute={route} onNavigate={navigate} />

        <main id="main" className="desk-stage">
          {route === '/work' ? (
            <WorkPage onSelectProject={setSelectedProject} onNavigate={navigate} />
          ) : route === '/about' ? (
            <AboutPage onNavigate={navigate} />
          ) : (
            <>
              <NotebookHero copied={copied} onCopyEmail={copyEmail} />
              <StickyCollageBand onSelectArtifact={handleSelectArtifactById} />
              <TechMarquee />
              <ArtifactsShowcase
                onSelectProject={setSelectedProject}
                onOpenWorkRoute={() => navigate('/work')}
              />
              <CuttingMatWorkbench onOpenAbout={() => navigate('/about')} />
            </>
          )}
        </main>

        <Footer copied={copied} onCopyEmail={copyEmail} />

        <DrawerModal
          project={selectedProject}
          showAbout={false}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  )
}
