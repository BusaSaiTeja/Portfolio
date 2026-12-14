import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { content } from '../data/content'
import { motion } from '../motion/motion'
import { Icon, SectionTitle, reducedMotion, useReducedMotion } from '../ui/Primitives'
import { DeskIllustration, ProjectGlyph, type DeskDevice } from './DeskIllustration'
import { ProjectCase, ProjectName } from './ProjectCase'
import '../styles/desk.css'

const { projects, sections: { projects: labels } } = content
const deviceProjects = { phone: projects.filter(project => project.platform === 'mobile'), laptop: projects.filter(project => project.platform === 'web'), notebook: projects.filter(project => project.platform === 'other') }
const deviceTitle = { phone: labels.phone, laptop: labels.laptop, notebook: labels.notebook }
const clock = new Intl.DateTimeFormat('en-IN', { timeZone: labels.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

interface DeskRoute { device: DeskDevice; slug?: string }

function readRoute(): DeskRoute | null {
  const match = location.hash.match(/^#work\/(phone|laptop|notebook)(?:\/([a-z0-9-]+))?$/)
  if (!match) return null
  const device = match[1] as DeskDevice
  return { device, slug: deviceProjects[device].some(project => project.slug === match[2]) ? match[2] : undefined }
}

const deskHash = ({ device, slug }: DeskRoute) => `#work/${device}${slug ? `/${slug}` : ''}`

function transformFrom(source: DOMRect, target: HTMLElement) {
  const bounds = target.getBoundingClientRect()
  return {
    x: source.x + source.width / 2 - bounds.x - bounds.width / 2,
    y: source.y + source.height / 2 - bounds.y - bounds.height / 2,
    scaleX: Math.max(.06, source.width / bounds.width), scaleY: Math.max(.06, source.height / bounds.height),
  }
}

function isSmall() { return matchMedia('(max-width: 767px)').matches }

function moveFocus(event: KeyboardEvent<HTMLElement>, columns: number) {
  const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }
  if (!(event.key in steps) && event.key !== 'Home' && event.key !== 'End') return
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-entry]')]
  const current = items.indexOf(event.target as HTMLElement)
  if (current < 0) return
  event.preventDefault()
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (current + steps[event.key] + items.length) % items.length
  items[next].focus()
}

function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const stops = [...event.currentTarget.querySelectorAll<HTMLElement>('a[href], button, [tabindex="0"]')].filter(element => element.tabIndex >= 0 && element.getClientRects().length > 0)
  const first = stops[0]
  const last = stops.at(-1)
  const active = document.activeElement as HTMLElement
  if (event.shiftKey && (active === first || !stops.includes(active))) { event.preventDefault(); last?.focus() }
  if (!event.shiftKey && active === last) { event.preventDefault(); first?.focus() }
}

export function Projects() {
  const reduced = useReducedMotion()
  const [view, setView] = useState<'desk' | 'list' | null>(null)
  const [route, setRoute] = useState(readRoute)
  const [large, setLarge] = useState(false)
  const root = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shell = useRef<HTMLDivElement>(null)
  const phonePage = useRef<HTMLDivElement>(null)
  const deskOrigin = useRef<DOMRect | null>(null)
  const appOrigin = useRef<DOMRect | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const lastDevice = useRef<DeskDevice | null>(null)
  const restoreEntry = useRef<string | null>(null)
  const closing = useRef(false)
  const swipeStart = useRef(0)
  const ignoreTap = useRef(false)
  const outside = useRef(false)
  const mode = view ?? (reduced ? 'list' : 'desk')
  const device = route?.device
  const slug = route?.slug
  const items = device ? deviceProjects[device] : []
  const selected = items.find(project => project.slug === slug)


  useEffect(() => {
    const changed = () => setRoute(readRoute())
    window.addEventListener('popstate', changed)
    window.addEventListener('hashchange', changed)
    return () => { window.removeEventListener('popstate', changed); window.removeEventListener('hashchange', changed) }
  }, [])

  useEffect(() => {
    if (reduced) return
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      timer = window.setTimeout(() => {
        void import('gsap')
        for (const entries of Object.values(deviceProjects)) {
          const cover = entries.find(project => project.media.cover)?.media.cover
          if (cover) new Image().src = `${import.meta.env.BASE_URL}${cover.src}`
        }
      }, 900)
      observer.disconnect()
    })
    observer.observe(root.current!)
    return () => { observer.disconnect(); window.clearTimeout(timer) }
  }, [reduced])

  useLayoutEffect(() => {
    const modal = dialog.current!
    const frame = shell.current!
    if (!device) {
      if (modal.open) {
        modal.close()
        const launcher = trigger.current ?? root.current?.querySelector<HTMLElement>(`[data-desk-device="${lastDevice.current}"]`) ?? root.current?.querySelector<HTMLElement>('.desk-toggle button[aria-pressed="true"]')
        launcher?.focus({ preventScroll: true })
      }
      frame.style.removeProperty('transform')
      frame.style.removeProperty('will-change')
      return
    }
    lastDevice.current = device
    if (!modal.open) modal.showModal()
    if (!deskOrigin.current || reducedMotion() || isSmall()) return

    const start = transformFrom(deskOrigin.current, frame)
    frame.style.willChange = 'transform'
    frame.style.transform = `translate3d(${start.x}px,${start.y}px,0) scale(${start.scaleX},${start.scaleY})`
    let cancelled = false
    let stop: (() => void) | undefined
    void import('gsap').then(({ gsap }) => {
      if (cancelled) return
      const tween = gsap.fromTo(frame, start, { x: 0, y: 0, scale: 1, duration: motion.deskZoom, ease: motion.deskEase, clearProps: 'transform,willChange' })
      stop = () => tween.kill()
    })
    return () => { cancelled = true; stop?.(); frame.style.removeProperty('transform'); frame.style.removeProperty('will-change') }
  }, [device])

  useLayoutEffect(() => {
    if (!device) return
    const entry = [...(dialog.current?.querySelectorAll<HTMLElement>('[data-entry]') ?? [])].find(element => element.dataset.entry === restoreEntry.current)
    const lead = dialog.current?.querySelector<HTMLElement>('[data-desk-focus]')
    if (device === 'laptop' && slug && document.activeElement?.matches('.desk-tabs [role="tab"]')) return
    const focus = entry ?? lead
    focus?.focus({ preventScroll: true })
    restoreEntry.current = null
  }, [device, slug])

  useLayoutEffect(() => {
    const frame = phonePage.current
    const source = appOrigin.current
    appOrigin.current = null
    if (!frame || !source || device !== 'phone' || !slug || reducedMotion()) return
    const start = transformFrom(source, frame)
    frame.style.willChange = 'transform, opacity'
    let cancelled = false
    let stop: (() => void) | undefined
    void import('gsap').then(({ gsap }) => {
      if (cancelled) return
      const tween = gsap.fromTo(frame, { ...start, opacity: .45 }, { scale: 1, x: 0, y: 0, opacity: 1, duration: motion.appExpand, ease: motion.gsapEase, clearProps: 'transform,opacity,willChange' })
      stop = () => tween.kill()
    })
    return () => { cancelled = true; stop?.(); frame.style.removeProperty('will-change') }
  }, [device, slug])

  function openDevice(next: DeskDevice, event: MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget
    deskOrigin.current = isSmall() ? null : event.currentTarget.querySelector('.desk-screen')?.getBoundingClientRect() ?? null
    history.pushState({ deskDepth: 1, deskReturn: location.hash || '#projects' }, '', deskHash({ device: next }))
    setLarge(false)
    setRoute({ device: next })
  }

  function select(next: string, source?: HTMLElement) {
    if (!device || slug === next || closing.current) return
    appOrigin.current = source?.querySelector('.desk-glyph')?.getBoundingClientRect() ?? null
    const nextRoute = { device, slug: next }
    if (slug) history.replaceState(history.state, '', deskHash(nextRoute))
    else history.pushState({ ...history.state, deskDepth: history.state?.deskDepth === 1 ? 2 : 0 }, '', deskHash(nextRoute))
    setRoute(nextRoute)
  }

  async function closeDesk() {
    if (!device || closing.current) return
    closing.current = true
    const currentHash = location.hash
    const frame = shell.current
    const origin = deskOrigin.current
    if (frame && origin && !reducedMotion() && !isSmall()) {
      const { gsap } = await import('gsap')
      gsap.killTweensOf(frame)
      const destination = transformFrom(origin, frame)
      frame.style.willChange = 'transform'
      await gsap.to(frame, { ...destination, duration: motion.deskZoom, ease: motion.deskEase })
    }
    deskOrigin.current = null
    closing.current = false
    if (location.hash !== currentHash) return
    const depth = history.state?.deskDepth
    if (depth === 1 || depth === 2) history.go(-depth)
    else { history.replaceState(null, '', '#projects'); setRoute(null) }
  }

  function up() {
    if (!device || closing.current) return
    if (!slug) { void closeDesk(); return }
    restoreEntry.current = slug
    if (history.state?.deskDepth === 2) history.back()
    else {
      const home = { device }
      history.replaceState(null, '', deskHash(home))
      setRoute(home)
    }
  }

  function completeSwipe(event: PointerEvent<HTMLButtonElement>) {
    if (swipeStart.current - event.clientY < 32) return
    ignoreTap.current = true
    up()
  }

  return <section id="projects" className="projects" aria-labelledby="projects-title" ref={root}>
    <div className="wrap section-pad">
      <div className="desk-heading">
        <div><SectionTitle section="projects" />{mode === 'desk' && <p className="desk-instruction">{labels.instruction}</p>}</div>
        <div className="desk-toggle" aria-label={labels.projectList}>
          <button type="button" aria-pressed={mode === 'desk'} onClick={() => setView('desk')}>{labels.desk}</button>
          <button type="button" aria-pressed={mode === 'list'} onClick={() => setView('list')}>{labels.list}</button>
        </div>
      </div>
      {mode === 'desk' ? <DeskIllustration open={openDevice} /> : <div className="desk-list" aria-label={labels.projectList}>{projects.map(project => <ProjectCase key={project.slug} project={project} />)}</div>}
    </div>

    <dialog ref={dialog} className="desk-dialog" aria-labelledby="desk-dialog-title" data-device={device} data-large={large} style={{ '--desk-zoom': `${motion.deskZoom}s` } as CSSProperties}
      data-lenis-prevent onKeyDown={trapFocus} onCancel={event => { event.preventDefault(); up() }}
      onPointerDown={event => { outside.current = event.target === event.currentTarget }}
      onClick={event => { if (outside.current && event.target === event.currentTarget) up(); outside.current = false }}>
      <div className="desk-shell" ref={shell}>
        {device && <>
          <header className="desk-shell-head">
            <button type="button" className="text-link" onClick={() => { void closeDesk() }}><Icon name="left" size={16} />{labels.back}</button>
            <h3 id="desk-dialog-title">{deviceTitle[device]}</h3>
            {device === 'laptop' && <div className="desk-lights">
              <button type="button" aria-label={labels.closeWindow} title={labels.closeWindow} onClick={() => { void closeDesk() }} /><button type="button" aria-label={labels.minimize} title={labels.minimize} onClick={() => { void closeDesk() }} /><button type="button" aria-label={labels.enlarge} title={labels.enlarge} aria-pressed={large} onClick={() => setLarge(!large)} />
            </div>}
          </header>
          {device === 'phone' && <div className="desk-phone-system">
            <div className="desk-status" aria-hidden="true"><span>{clock.format(new Date())}</span><span>▮▮▮ <i /></span></div>
            {selected ? <div className="desk-phone-page" ref={phonePage} key={selected.slug}>
              <div className="desk-phone-page-title" tabIndex={-1} data-desk-focus><ProjectName project={selected} /></div><ProjectCase project={selected} />
            </div> : <div className="desk-phone-home">
              <h4 tabIndex={-1} data-desk-focus>{labels.phoneHome}</h4>
              <div className="device-icons" onKeyDown={event => moveFocus(event, 3)}>{items.map(project => <button type="button" key={project.slug} data-entry={project.slug} onClick={event => select(project.slug, event.currentTarget)}><ProjectGlyph project={project} /><span><ProjectName project={project} /></span></button>)}</div>
            </div>}
            <div className="desk-home-area">{selected && <button type="button" aria-label={labels.home} title={labels.home} onPointerDown={event => { ignoreTap.current = false; swipeStart.current = event.clientY; event.currentTarget.setPointerCapture(event.pointerId) }} onPointerUp={completeSwipe} onClick={() => { if (!ignoreTap.current) up(); ignoreTap.current = false }}><i /></button>}</div>
          </div>}
          {device === 'laptop' && <div className="desk-desktop-system">
            <div className="desk-browser">
              <div className="desk-tabs" role="tablist" aria-label={labels.projectList} onKeyDown={event => moveFocus(event, 1)}>{items.map((project, index) => <button type="button" role="tab" id={`desk-tab-${project.slug}`} aria-selected={slug === project.slug} aria-controls={slug === project.slug ? 'desk-tab-panel' : undefined} tabIndex={slug === project.slug || (!slug && index === 0) ? 0 : -1} data-entry={project.slug} key={project.slug} onClick={() => select(project.slug)}><ProjectGlyph project={project} /><span><ProjectName project={project} /></span></button>)}</div>
              <div className="desk-address"><Icon name="link" size={15} /><span>{labels.sampleUrl}{slug}</span></div>
              {selected ? <div className="desk-browser-page" role="tabpanel" id="desk-tab-panel" aria-labelledby={`desk-tab-${selected.slug}`} key={selected.slug} tabIndex={0} data-desk-focus><ProjectCase project={selected} /></div> : <div className="desk-browser-home"><h4 tabIndex={-1} data-desk-focus>{labels.browserHome}</h4><p>{labels.browserInstruction}</p></div>}
            </div>
            <div className="desk-dock">{selected && <button className="icon-button" type="button" aria-label={labels.home} title={labels.home} onClick={up}><Icon name="left" size={16} /></button>}<span aria-hidden="true"><i /><i /><i /></span></div>
          </div>}
          {device === 'notebook' && <div className="desk-notebook-page">
            {selected ? <><button type="button" className="text-link" onClick={up} data-desk-focus><Icon name="left" size={16} />{labels.home}</button><ProjectCase project={selected} /></> : <ul>{items.map(project => <li key={project.slug}><a className="text-link" data-entry={project.slug} data-desk-focus href={deskHash({ device, slug: project.slug })} onClick={event => { if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) { event.preventDefault(); select(project.slug) } }}><span><ProjectName project={project} /><small>{project.pitch}</small></span><Icon name="upRight" size={19} /></a></li>)}</ul>}
          </div>}
        </>}
      </div>
    </dialog>
  </section>
}
