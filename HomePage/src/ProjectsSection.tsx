import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { projects } from './projects'
import type { Project } from './projects'
import JernLogo from './JernLogo'

type OpenMedia = (src: string, alt: string, trigger: HTMLButtonElement, kind?: 'image' | 'video', demos?: Project['detailDemos'], title?: string) => void
type ExpandedMedia = { src: string; alt: string; trigger: HTMLButtonElement; kind: 'image' | 'video'; demos?: Project['detailDemos']; title?: string }

// Phones side by side, each showing a different screen in a different app theme.
// Hovering, keyboard focus, or a tap slides a phone up out of the row and shows
// its screen and theme name.
function ProjectThemeFan({ project }: { project: Project }) {
  const themes = project.themeScreens ?? []
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const active = hovered ?? focused ?? selected

  return (
    <div
      className="project-preview theme-fan"
      role="group"
      aria-label={`${project.title} in ${themes.length} themes`}
      style={{ '--count': themes.length } as CSSProperties}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(null) }}
    >
      {themes.map((theme, index) => {
        const position = active === null ? '' : index === active ? ' is-active' : index < active ? ' is-before' : ' is-after'
        return (
          <button
            type="button"
            key={theme.src}
            className={`theme-fan-phone${position}${theme.light ? ' is-light' : ''}`}
            style={{ '--i': index, '--screen': theme.background } as CSSProperties}
            aria-label={`${project.title} ${theme.screen} screen in the ${theme.name} theme`}
            aria-pressed={selected === index}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(index) }}
            onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setFocused(index) }}
            onBlur={() => setFocused(null)}
            onClick={() => setSelected((current) => (current === index ? null : index))}
          >
            <span className="theme-fan-visual">
              <span className="theme-fan-label" aria-hidden="true">{theme.screen}<span className="theme-fan-label-theme"> · {theme.name}</span></span>
              <span className="phone">
                <span className="phone-body">
                  <span className="phone-screen">
                    <img src={theme.src} alt="" width={390} height={844} loading="lazy" decoding="async" draggable={false} />
                    <span className="phone-status" aria-hidden="true">
                      <span className="phone-time">9:41</span>
                      <span className="phone-island" />
                      <PhoneStatusIcons />
                    </span>
                    <span className="phone-home" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function ProjectPreview({ project, number, onExpand, detail = false }: { project: Project; number: string; onExpand: OpenMedia; detail?: boolean }) {
  if (!detail && project.themeScreens?.length) return <ProjectThemeFan project={project} />
  const image = project.previewImage
  const alt = `${project.title} project preview`

  return (
    <div className={`project-preview${detail ? ' project-preview-detail' : ''}`}>
      {image ? (
        <button type="button" className="project-image-button" aria-label={`Expand ${alt}`} onClick={(event) => onExpand(image, alt, event.currentTarget)}>
          <img src={image} alt={project.previewAlt ?? alt} loading="lazy" decoding="async" />
        </button>
      ) : (
        <div className="project-preview-placeholder" role="img" aria-label={`${project.title} image placeholder`}>
          <span className="preview-corner">{number} / {project.title}</span>
          <span className="preview-title" aria-hidden="true">{project.title}</span>
          <span className="preview-status">Image to be added</span>
        </div>
      )}
    </div>
  )
}

function ProjectStack({ project }: { project: Project }) {
  if (!project.stack?.length) return null

  return (
    <div className="project-stack">
      <h4>Tech stack</h4>
      <dl>
        {project.stack.map((group) => (
          <div key={group.group} className="stack-row">
            <dt>{group.group}</dt>
            <dd>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function ProjectDemoGallery({ project, onExpand }: { project: Project; onExpand: OpenMedia }) {
  const [index, setIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const demos = project.detailDemos ?? []
  const demo = demos[index]
  if (!demo) return null

  const navigate = (direction: number) => {
    setIndex(current => (current + direction + demos.length) % demos.length)
    setLoading(true)
    setFailed(false)
  }
  const alt = `${project.title}: ${demo.label} demo`

  return (
    <div className="project-demo-gallery" role="region" aria-label={`${project.title} demos`} aria-roledescription={demos.length > 1 ? 'carousel' : undefined} onKeyDown={event => {
      if (demos.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        navigate(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="project-demo-stage" aria-busy={loading}>
        {loading && <span className="project-demo-status" role="status">Loading {demo.label} demo…</span>}
        {failed ? <span className="project-demo-status" role="status">This demo could not load. {demos.length > 1 ? 'Try the next one.' : 'Reopen the project details to try again.'}</span> : (
          <button type="button" className="project-image-button" aria-label={`Expand ${alt}`} disabled={loading} onClick={event => onExpand(demo.src, alt, event.currentTarget, 'video', demos, project.title)}>
            <video key={demo.src} src={demo.src} aria-label={alt} autoPlay loop muted playsInline preload="metadata" onLoadedData={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true) }} />
          </button>
        )}
      </div>
      <div className="project-demo-toolbar">
        <div className="project-demo-label" aria-live="polite" aria-atomic="true">
          <strong>{demo.label}</strong>{demos.length > 1 && <span>{index + 1} / {demos.length}</span>}
        </div>
        {demos.length > 1 && <div className="project-demo-arrows">
          <button type="button" aria-label="Previous demo" onClick={() => navigate(-1)}><span aria-hidden="true">←</span></button>
          <button type="button" aria-label="Next demo" onClick={() => navigate(1)}><span aria-hidden="true">→</span></button>
        </div>}
      </div>
      <p className="gallery-caption">{demo.caption}</p>
    </div>
  )
}
function PhoneStatusIcons() {
  return (
    <span className="phone-icons">
      <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
      <svg viewBox="0 0 16 12"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .6C5.2.6 2.6 1.7.7 3.6L2 5c1.6-1.5 3.7-2.4 6-2.4Zm0 4c1.2 0 2.3.5 3.2 1.2l1.3-1.4A6.6 6.6 0 0 0 8 4.6c-1.7 0-3.3.7-4.5 1.8l1.3 1.4C5.7 7.1 6.8 6.6 8 6.6Zm0 2.2c-.7 0-1.3.3-1.8.7L8 11.4l1.8-1.9c-.5-.4-1.1-.7-1.8-.7Z" /></svg>
      <svg viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="20" height="9" rx="2" /><path d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z" opacity="0.4" /></svg>
    </span>
  )
}

const PHONE_SLIDE_TRANSITION = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)'

type PhoneGesture = { id: number; x: number; y: number; dx: number; axis: 'x' | 'y' | null; samples: { x: number; t: number }[] }

function ProjectPhoneGallery({ project }: { project: Project }) {
  const screens = project.phoneScreens ?? []
  const count = screens.length
  const trackRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  const gesture = useRef<PhoneGesture | null>(null)
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)

  // Move the track directly so it follows the pointer without waiting on React.
  const place = useCallback((slide: number, offset = 0, animate = true) => {
    const track = trackRef.current
    if (!track) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.style.transition = animate && !reduceMotion ? PHONE_SLIDE_TRANSITION : 'none'
    track.style.transform = `translate3d(calc(${slide * -100}% + ${offset}px), 0, 0)`
  }, [])

  const goTo = useCallback((next: number) => {
    const target = Math.max(0, Math.min(count - 1, next))
    indexRef.current = target
    place(target)
    setIndex(target)
  }, [count, place])

  // Trackpads: one horizontal swipe moves one screen, however long its momentum lasts.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let total = 0
    let locked = false
    let quiet: number | undefined
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      window.clearTimeout(quiet)
      quiet = window.setTimeout(() => { total = 0; locked = false }, 180)
      if (locked) return
      total += event.deltaX
      if (Math.abs(total) > 30) {
        locked = true
        goTo(indexRef.current + (total > 0 ? 1 : -1))
      }
    }
    track.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      track.removeEventListener('wheel', onWheel)
      window.clearTimeout(quiet)
    }
  }, [goTo])

  const current = screens[index]
  if (!current) return null

  const startGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current || (event.pointerType === 'mouse' && event.button !== 0)) return
    const isMouse = event.pointerType === 'mouse'
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, axis: isMouse ? 'x' : null, samples: [{ x: event.clientX, t: event.timeStamp }] }
    if (isMouse) {
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }
  }

  const moveGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = gesture.current
    if (!active || active.id !== event.pointerId) return
    const dx = event.clientX - active.x
    const dy = event.clientY - active.y
    if (!active.axis) {
      // Let vertical swipes scroll the page; claim horizontal ones.
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dy) >= Math.abs(dx)) {
        gesture.current = null
        return
      }
      active.axis = 'x'
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }
    const pastEdge = (indexRef.current === 0 && dx > 0) || (indexRef.current === count - 1 && dx < 0)
    active.dx = pastEdge ? dx * 0.3 : dx
    active.samples.push({ x: event.clientX, t: event.timeStamp })
    if (active.samples.length > 6) active.samples.shift()
    place(indexRef.current, active.dx, false)
  }

  const endGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = gesture.current
    const track = trackRef.current
    if (!active || active.id !== event.pointerId) return
    gesture.current = null
    setDragging(false)
    if (!track || event.type === 'pointercancel') {
      goTo(indexRef.current)
      return
    }
    // A quick flick counts even when it travels only a short way.
    const last = active.samples[active.samples.length - 1]
    const first = active.samples.find(sample => last.t - sample.t < 100) ?? last
    const velocity = (last.x - first.x) / Math.max(1, last.t - first.t)
    const threshold = track.clientWidth * 0.2
    let next = indexRef.current
    if (active.dx < -threshold || velocity < -0.3) next += 1
    else if (active.dx > threshold || velocity > 0.3) next -= 1
    goTo(next)
  }

  return (
    <div className="phone-gallery" role="region" aria-roledescription="carousel" aria-label={`${project.title} on a phone`}>
      <div className="phone">
        <div className="phone-body">
          <div className="phone-screen">
            <div
              ref={trackRef}
              className={`phone-track${dragging ? ' is-dragging' : ''}`}
              role="group"
              aria-label="Screens"
              tabIndex={0}
              onPointerDown={startGesture}
              onPointerMove={moveGesture}
              onPointerUp={endGesture}
              onPointerCancel={endGesture}
              onKeyDown={event => {
                if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                  event.preventDefault()
                  goTo(index + (event.key === 'ArrowLeft' ? -1 : 1))
                }
              }}
            >
              {screens.map((screen, screenIndex) => (
                <div className="phone-slide" key={screen.src} role="group" aria-roledescription="slide" aria-label={`${screenIndex + 1} of ${screens.length}: ${screen.label}`} aria-hidden={screenIndex !== index}>
                  <img src={screen.src} alt={`${project.title} ${screen.label} screen`} width={390} height={844} draggable={false} decoding="async" />
                </div>
              ))}
            </div>
            <div className="phone-status" aria-hidden="true">
              <span className="phone-time">9:41</span>
              <span className="phone-island" />
              <PhoneStatusIcons />
            </div>
            <span className="phone-home" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="phone-toolbar">
        <div>
          <strong aria-live="polite" aria-atomic="true">{current.label}</strong>
          <div className="phone-dots">
            {screens.map((screen, screenIndex) => (
              <button type="button" key={screen.src} aria-label={`Show ${screen.label}`} aria-current={screenIndex === index ? 'true' : undefined} onClick={() => goTo(screenIndex)}><span /></button>
            ))}
          </div>
        </div>
        <div className="project-demo-arrows">
          <button type="button" aria-label="Previous screen" disabled={index === 0} onClick={() => goTo(index - 1)}><span aria-hidden="true">←</span></button>
          <button type="button" aria-label="Next screen" disabled={index === screens.length - 1} onClick={() => goTo(index + 1)}><span aria-hidden="true">→</span></button>
        </div>
      </div>
      <p className="gallery-caption">{current.caption}</p>
    </div>
  )
}

function ProjectDetails({ project, number, open, onExpand }: { project: Project; number: string; open: boolean; onExpand: OpenMedia }) {
  return (
    <div className={`project-details${project.approach || project.workflow || project.features?.length ? ' project-details-explained' : ''}`} id={`${project.id}-details`} role="region" aria-labelledby={`${project.id}-title`}>
      <div className={`project-details-content${!project.approach && !project.workflow && !project.role && !project.highlights?.length ? ' project-details-single-copy' : ''}`}>
        {project.approach || project.workflow || project.features?.length ? (
          <>
            <div className="detail-block project-overview">
              <h4>Project overview</h4>
              <p>{project.overview}</p>
            </div>
            {project.approach && <div className="project-approach">
              <h4>How it started</h4>
              <p>{project.approach}</p>
            </div>}
            {project.workflow && <div className="project-workflow">
              <h4>How it works</h4>
              <ol>
                {project.workflow.map((step, index) => (
                  <li key={step.title}>
                    <span className="workflow-number">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h5>{step.title}</h5>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>}
            {project.features?.length ? (
              <div className="project-features">
                <h4>Features</h4>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            ) : null}
            {project.origin && <p className="project-origin">{project.origin}</p>}
          </>
        ) : (
          <>
            <div className="detail-block">
              <h4>Overview</h4>
              <p>{project.overview}</p>
            </div>
            {project.role && (
              <div className="detail-block">
                <h4>My role</h4>
                <p>{project.role}</p>
              </div>
            )}
            {project.highlights?.length ? (
              <div className="detail-block">
                <h4>Highlights</h4>
                <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </div>
            ) : null}
          </>
        )}
      </div>
      {/* The text above is always in the page so search engines can read it. The media
          (screenshots, autoplaying video) only mounts while the details are open. */}
      {open && <div className="project-detail-gallery">
        {project.phoneScreens?.length ? <ProjectPhoneGallery project={project} /> : project.detailDemos?.length ? <ProjectDemoGallery project={project} onExpand={onExpand} /> : project.detailImages?.length
          ? project.detailImages.map((image, index) => (
            <div className="project-preview project-preview-detail project-preview-detail-image" key={image.src}>
              <button type="button" className="project-image-button" aria-label={`Expand ${project.title} detail image ${index + 1}`} onClick={(event) => onExpand(image.src, `${project.title} detail image ${index + 1}`, event.currentTarget)}>
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
              </button>
            </div>
          ))
          : <ProjectPreview project={project} number={number} onExpand={onExpand} detail />}
        {project.detailCaption && <p className="gallery-caption">{project.detailCaption}</p>}
      </div>}
    </div>
  )
}

export default function ProjectsSection() {
  const [openProject, setOpenProject] = useState<string | null>(null)
  const [expandedMedia, setExpandedMedia] = useState<ExpandedMedia | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const navigateMedia = (direction: number) => {
    setExpandedMedia(current => {
      if (!current || current.kind !== 'video' || !current.demos || current.demos.length < 2) return current
      const index = current.demos.findIndex(demo => demo.src === current.src)
      const demo = current.demos[(index + direction + current.demos.length) % current.demos.length]
      return { ...current, src: demo.src, alt: `${current.title}: ${demo.label} demo` }
    })
  }

  useEffect(() => {
    if (!openProject) return

    // Wait until the newly opened details are visible before measuring them.
    const frame = requestAnimationFrame(() => {
      document.getElementById(`${openProject}-details`)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      })
    })

    return () => cancelAnimationFrame(frame)
  }, [openProject])

  const closeMedia = () => {
    if (!expandedMedia) return
    expandedMedia.trigger.focus()
        void expandedMedia.trigger.querySelector('video')?.play().catch(() => undefined)
    setExpandedMedia(null)
  }

  useEffect(() => {
    if (!expandedMedia) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!dialogRef.current?.contains(document.activeElement)) closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        expandedMedia.trigger.focus()
        void expandedMedia.trigger.querySelector('video')?.play().catch(() => undefined)
        setExpandedMedia(null)
      } else if (expandedMedia.kind === 'video' && (expandedMedia.demos?.length ?? 0) > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !(event.target instanceof HTMLVideoElement)) {
        event.preventDefault()
        navigateMedia(event.key === 'ArrowLeft' ? -1 : 1)
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, video[controls], a[href], input, select, textarea, [tabindex="0"]')
        const first = focusable?.[0]
        const last = focusable?.[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expandedMedia])

  const openMedia: OpenMedia = (src, alt, trigger, kind = 'image', demos, title) => {
    trigger.querySelector('video')?.pause()
    setExpandedMedia({ src, alt, trigger, kind, demos, title })
  }

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="projects-inner">
        <div className="projects-intro">
          <div className="projects-intro-row">
            <h2 id="projects-heading">Projects</h2>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0')
            const isOpen = openProject === project.id

            return (
              <article key={project.id} className={`project-entry ${project.featured ? 'project-featured' : 'project-compact'}`}>
                <div className="project-main">
                  <ProjectPreview project={project} number={number} onExpand={openMedia} />
                  <div className="project-copy">
                    <h3 id={`${project.id}-title`}>{project.id === 'Jern' ? <JernLogo /> : project.title}</h3>
                    {project.summary && <p>{project.summary}</p>}
                    {project.status && <p className={`project-status project-status-${project.status.kind}`}><span className="status-dot" aria-hidden="true" />{project.status.text}</p>}
                    <div className="project-actions">
                      <button
                      type="button"
                      className="project-toggle"
                      aria-expanded={isOpen}
                      aria-controls={`${project.id}-details`}
                      onClick={() => setOpenProject(isOpen ? null : project.id)}
                    >
                      {isOpen ? 'Close details' : 'View details'} <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                      {project.codeUrl && <a className="project-toggle" href={project.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${project.title} on GitHub`}>View code <span aria-hidden="true">↗</span></a>}
                      {project.demoUrl && <a className="project-toggle" href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`}>Live demo<span aria-hidden="true">↗</span></a>}
                      {project.liveUrl && <a className="project-toggle" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live project <span aria-hidden="true">↗</span></a>}
                    </div>
                    <ProjectStack project={project} />
                  </div>
                </div>
                <div hidden={!isOpen}>
                  <ProjectDetails project={project} number={number} open={isOpen} onExpand={openMedia} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
      {expandedMedia && createPortal(
        <div className="image-lightbox" onMouseDown={(event) => { if (event.target === event.currentTarget) closeMedia() }}>
          <div ref={dialogRef} className="image-lightbox-dialog" role="dialog" aria-modal="true" aria-label={expandedMedia.alt}>
            <button ref={closeButtonRef} type="button" className="image-lightbox-close" onClick={closeMedia}>Close <span aria-hidden="true">×</span></button>
            {expandedMedia.kind === 'video'
              ? <video key={expandedMedia.src} src={expandedMedia.src} aria-label={expandedMedia.alt} autoPlay loop muted playsInline controls />
              : <img src={expandedMedia.src} alt={expandedMedia.alt} />}
            {expandedMedia.kind === 'video' && (expandedMedia.demos?.length ?? 0) > 1 && <>
              <button type="button" className="image-lightbox-arrow image-lightbox-previous" aria-label="Previous video" onClick={() => navigateMedia(-1)}><span aria-hidden="true">←</span></button>
              <button type="button" className="image-lightbox-arrow image-lightbox-next" aria-label="Next video" onClick={() => navigateMedia(1)}><span aria-hidden="true">→</span></button>
            </>}
            <p aria-live="polite" aria-atomic="true">{expandedMedia.alt}</p>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}
