import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { content, type Project } from '../data/content'
import { motion } from '../motion/motion'
import { Icon, pointAt, resetPoint, useReducedMotion } from '../ui/Primitives'

export type DeskDevice = 'phone' | 'laptop' | 'notebook'

const labels = content.sections.projects
const clockFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: labels.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: labels.timeZone,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const glyphPaths: Record<Project['media']['glyph'], string> = {
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v5l4 2',
  notes: 'M6 3h10l3 3v15H5V3h1m9 0v5h4M8 11h8m-8 4h8m-8 3h5',
  signal: 'M9 2h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm3 18v3m0-17h.01M12 11h.01M12 16h.01',
  search: 'M15.5 15.5 21 21m-4-10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  records: 'M3 5h18v14H3V5Zm0 5h18m-12 0v9m6-9v9',
  plus: 'M12 4v16M4 12h16',
}

export function projectInitials(name: string) {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/).filter(Boolean)
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

export function ProjectGlyph({ project }: { project: Project }) {
  const { glyph, icon } = project.media
  return <span className={`desk-glyph glyph-${glyph}`} aria-hidden="true">
    {icon ? <img src={`${import.meta.env.BASE_URL}${icon}`} alt="" width="28" height="28" /> : <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={glyphPaths[glyph]} /></svg>}
  </span>
}

export function PhoneIdleScreen({ projects }: { projects: Project[] }) {
  const now = new Date()
  const time = clockFormat.format(now)
  const day = dateFormat.format(now)
  return <span className="desk-phone-idle">
    <span className="desk-phone-statusbar">
      <span>{time}</span>
      <span className="desk-phone-signal">5G <i /></span>
    </span>
    <span className="desk-phone-apps">
      {projects.map((project, idx) => <span className="desk-phone-app" key={project.slug}>
        <span className={`desk-phone-tile tile-${idx % 4}`}>
          {project.media.icon
            ? <img src={`${import.meta.env.BASE_URL}${project.media.icon}`} alt="" width="24" height="24" />
            : <b>{projectInitials(project.name)}</b>}
        </span>
        <span className="desk-phone-app-name">{project.name}</span>
      </span>)}
    </span>
    {projects.length < 4 && <span className="desk-phone-widget">
      <span className="desk-phone-widget-time">{time}</span>
      <span className="desk-phone-widget-meta">{day} · {projects.length} {projects.length === 1 ? 'app' : 'apps'}</span>
    </span>}
  </span>
}

export function LaptopIdleScreen({ projects, paused }: { projects: Project[]; paused: boolean }) {
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reduced || paused || projects.length <= 1) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActiveIndex(idx => (idx + 1) % projects.length)
    }, motion.laptopTabCycleMs)
    return () => window.clearInterval(timer)
  }, [reduced, paused, projects.length])

  const current = projects[activeIndex % Math.max(1, projects.length)]
  if (!current) {
    return <span className="desk-laptop-idle">
      <span className="desk-laptop-empty">Coming soon</span>
    </span>
  }

  return <span className="desk-laptop-idle">
    <span className="desk-laptop-chrome">
      <span className="desk-laptop-dots"><i /><i /><i /></span>
      <span className="desk-laptop-tabs">
        {projects.map((project, idx) => <span key={project.slug} className="desk-laptop-tab" data-active={idx === activeIndex % projects.length}>
          <span className="desk-laptop-fav">{projectInitials(project.name)}</span>
          <span className="desk-laptop-tab-name">{project.name}</span>
        </span>)}
      </span>
    </span>
    <span className="desk-laptop-url">{labels.sampleUrl}{current.slug}</span>
    <span className="desk-laptop-page" key={current.slug}>
      <span className="desk-laptop-eyebrow">WEB &amp; ENTERPRISE</span>
      <strong className="desk-laptop-title">{current.name}</strong>
      <span className="desk-laptop-pitch">{current.pitch}</span>
      <span className="desk-laptop-chips">
        {current.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}
      </span>
    </span>
  </span>
}

function NotebookIdlePage({ projects }: { projects: Project[] }) {
  return <span className="desk-notes-real">
    {projects.slice(0, 3).map((project, idx) => (
      <span className="desk-note-line" key={project.slug}>
        <em>0{idx + 1}.</em> {project.name}
      </span>
    ))}
  </span>
}

const deviceMeta: readonly {
  id: DeskDevice
  step: string
  actionLabel: string
  ariaBase: string
}[] = [
  { id: 'laptop', step: '02 WEB', actionLabel: 'Open web & enterprise', ariaBase: 'Open web & enterprise' },
  { id: 'phone', step: '01 MOBILE', actionLabel: 'Open mobile apps', ariaBase: 'Open mobile apps' },
  { id: 'notebook', step: '03 NOTES', actionLabel: 'Open notebook', ariaBase: 'Open notebook' },
]

export interface DeskIllustrationProps {
  deviceProjects: Record<DeskDevice, Project[]>
  activeDevice: DeskDevice | null
  onHoverDevice: (device: DeskDevice | null) => void
  onInteract: () => void
  showHotspots: boolean
  demoPhase: 'idle' | 'glide' | 'click' | 'zoom' | 'done'
  open: (device: DeskDevice, event: MouseEvent<HTMLButtonElement>) => void
}

export function DeskIllustration({
  deviceProjects,
  activeDevice,
  onHoverDevice,
  onInteract,
  showHotspots,
  demoPhase,
  open,
}: DeskIllustrationProps) {
  const [laptopPaused, setLaptopPaused] = useState(false)

  return <div
    className="desk-stage"
    data-has-active={Boolean(activeDevice)}
    data-demo={demoPhase}
    onPointerMove={event => pointAt(event)}
    onPointerLeave={event => { resetPoint(event); onHoverDevice(null) }}
  >
    <div className="desk-surface" aria-hidden="true" />
    <div className="desk-lamp" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="desk-coffee" aria-hidden="true"><i /><i /><i /><i /></div>

    {deviceMeta.map(({ id, step, actionLabel, ariaBase }, index) => {
      const entries = deviceProjects[id]
      const count = entries.length
      const empty = count === 0
      const isHighlighted = activeDevice === id
      const isDimmed = Boolean(activeDevice && activeDevice !== id)
      const countWord = count === 1 ? 'project' : 'projects'
      const ariaLabel = empty ? `${ariaBase}, coming soon` : `${ariaBase}, ${count} ${countWord}`

      return <button
        type="button"
        key={id}
        disabled={empty}
        className={`desk-object desk-${id}`}
        data-desk-device={id}
        data-highlighted={isHighlighted}
        data-dimmed={isDimmed}
        data-demo-target={id === 'phone' && demoPhase === 'zoom' ? 'true' : undefined}
        data-cursor={empty ? undefined : 'open'}
        aria-haspopup={empty ? undefined : 'dialog'}
        aria-label={ariaLabel}
        style={{ '--desk-index': index } as CSSProperties}
        onMouseEnter={() => { if (!empty) { onHoverDevice(id); if (id === 'laptop') setLaptopPaused(true) } }}
        onMouseLeave={() => { onHoverDevice(null); if (id === 'laptop') setLaptopPaused(false) }}
        onFocus={() => { if (!empty) { onInteract(); onHoverDevice(id); if (id === 'laptop') setLaptopPaused(true) } }}
        onBlur={() => { onHoverDevice(null); if (id === 'laptop') setLaptopPaused(false) }}
        onClick={event => {
          if (empty) return
          onInteract()
          open(id, event)
        }}
      >
        <span className="desk-body" aria-hidden="true">
          <span className="desk-screen">
            {id === 'laptop' && <LaptopIdleScreen projects={entries} paused={laptopPaused} />}
            {id === 'phone' && <PhoneIdleScreen projects={entries} />}
            {id === 'notebook' && <NotebookIdlePage projects={entries} />}
            {showHotspots && !empty && <span className="desk-hotspot" />}
            {id === 'phone' && demoPhase === 'click' && <span className="desk-demo-ripple" />}
          </span>
          <span className="desk-hardware" />
        </span>

        <span className="desk-pill">
          <span className="desk-pill-step">{step}</span>
          <span className="desk-pill-main">
            <span>{empty ? 'Coming soon' : `${actionLabel} · ${count}`}</span>
            {!empty && <Icon name="right" size={14} />}
          </span>
        </span>
      </button>
    })}

    {(demoPhase === 'glide' || demoPhase === 'click' || demoPhase === 'zoom') && (
      <span className="desk-demo-cursor" data-phase={demoPhase} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="#090c12" strokeWidth="1.5">
          <path d="M5 3l14 9-6.5 1.5L9 20 5 3z" />
        </svg>
      </span>
    )}
  </div>
}
