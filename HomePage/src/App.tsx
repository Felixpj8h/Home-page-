import { Component, Suspense, lazy, useEffect, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import type { FocusTarget } from './SolarSystemScene'
import ProjectsSection from './ProjectsSection'
import AboutSection from './AboutSection'
import ContactSection from './ContactSection'
import './App.css'

// three.js makes up most of the JavaScript, so it loads in its own chunk after the page content is up.
const SolarSystemScene = lazy(() => import('./SolarSystemScene'))

// If the scene fails (for example when WebGL is unavailable), drop it and keep the rest of the page.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

const subscribeToNothing = () => () => {}

// False while rendering the pre-rendered HTML and hydrating it, true in the browser afterwards.
function useIsClient() {
  return useSyncExternalStore(subscribeToNothing, () => true, () => false)
}

function App() {
  const isClient = useIsClient()
  const [paused, setPaused] = useState(false)
  const [labels, setLabels] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [focus, setFocus] = useState<FocusTarget | null>(null)
  const [returningHome, setReturningHome] = useState(false)

  const focusPlanet = (target: FocusTarget) => {
    setReturningHome(false)
    setFocus(target)
  }

  const clearFocus = () => {
    if (!focus) return
    setFocus(null)
    setReturningHome(true)
  }

  useEffect(() => {
    if (!focus) return
    const exitOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setFocus(null)
      setReturningHome(true)
    }
    window.addEventListener('keydown', exitOnEscape)
    return () => window.removeEventListener('keydown', exitOnEscape)
  }, [focus])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) setPaused(true)
  }, [])

  return (
    <div className="site">
    <main>
    <section className="experience" id="home" aria-label="Introduction">
      {isClient && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <SolarSystemScene paused={paused} labels={labels} focus={focus} returningHome={returningHome} onFocus={focusPlanet} onExitFocus={clearFocus} onReturnComplete={() => setReturningHome(false)} />
          </Suspense>
        </SceneBoundary>
      )}
      <div className="cosmic-haze" />

      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Felix Johannessen, home">FJ<span>.</span></a>
        <button type="button" className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#projects" onClick={() => { setMenuOpen(false); clearFocus() }}>Projects</a>
          <a href="#about" onClick={() => { setMenuOpen(false); clearFocus() }}>About</a>
          <a href="#contact" onClick={() => { setMenuOpen(false); clearFocus() }}>Contact</a>
        </nav>
      </header>

      <div className="hero-copy">
        {/* The space keeps the name as "Felix Johannessen" in the page text; it is not rendered at the line start. */}
        <h1>Felix<br />{' '}Johannessen</h1>
        <p className="About">Third-year informatics student at the University of Bergen, building full-stack web apps with React, TypeScript, and Python. Two of my projects are now in regular use by friends and colleagues. Open to software development internships and junior developer roles.</p>
        <a className="work-link" href="#projects" onClick={clearFocus}>Explore my projects <span aria-hidden="true">↓</span></a>
      </div>

      <aside className="scene-controls" aria-label="Solar system controls">
        <div>
          <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}>{paused ? 'Play' : 'Pause'}</button>
          <button type="button" onClick={() => setLabels((value) => !value)} aria-pressed={labels}>{labels ? 'Hide names' : 'Show names'}</button>
          {focus && <button type="button" className="focus-exit" onClick={clearFocus}>Exit focus · Esc</button>}
        </div>
      </aside>

    </section>
    <ProjectsSection />
    <AboutSection />
    </main>
    <ContactSection />
    </div>
  )
}

export default App
