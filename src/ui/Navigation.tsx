import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { m } from 'framer-motion'
import { content } from '../data/content'
import { motion } from '../motion/motion'
import { Icon, reducedMotion } from './Primitives'

export type Jump = (id: string, curtain?: boolean) => void
type Theme = 'dark' | 'light'

export function getTheme(): Theme {
  try { return localStorage.getItem('portfolio:theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}

export function Navigation({ jump, introReady }: { jump: Jump; introReady: boolean }) {
  const bar = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(getTheme)
  const [active, setActive] = useState('')
  const [animate, setAnimate] = useState(() => !window.location.hash || window.location.hash === '#top')
  const reveal = (order: number) => ({ '--nav-order': order } as CSSProperties)

  useEffect(() => {
    const nav = bar.current!
    let previous = window.scrollY
    let scheduled = 0
    const update = () => {
      scheduled = 0
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      const headerHeight = nav.offsetHeight
      const hero = document.querySelector('.hero-scene')
      const overHero = Boolean(hero && hero.getBoundingClientRect().bottom > headerHeight)
      let section = ''
      for (const { id } of content.nav) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= headerHeight + 145) section = id
      }
      nav.dataset.overHero = String(overHero)
      if (progress.current) progress.current.dataset.overHero = String(overHero)
      setActive(overHero ? '' : section)
      progress.current?.style.setProperty('--progress', String(total > 0 ? y / total : 0))
      if (Math.abs(y - previous) > 3 || y < 40) {
        nav.dataset.hidden = String(y > 40 && y > previous)
        previous = y
      }
    }
    const schedule = () => { if (!scheduled) scheduled = requestAnimationFrame(update) }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => { resize.disconnect(); window.removeEventListener('scroll', schedule); cancelAnimationFrame(scheduled) }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.navOpen = String(open)
    return () => { delete document.documentElement.dataset.navOpen }
  }, [open])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const closeOnWide = () => { if (wide.matches) menu.current?.close() }
    wide.addEventListener('change', closeOnWide)
    return () => wide.removeEventListener('change', closeOnWide)
  }, [])

  function changeTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    const { x, y, width, height } = event.currentTarget.getBoundingClientRect()
    const centerX = x + width / 2
    const centerY = y + height / 2
    root.style.setProperty('--theme-x', `${centerX}px`)
    root.style.setProperty('--theme-y', `${centerY}px`)
    root.style.setProperty('--theme-radius', `${Math.hypot(Math.max(centerX, innerWidth - centerX), Math.max(centerY, innerHeight - centerY))}px`)
    function apply() {
      root.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim())
      flushSync(() => setTheme(next))
      try { localStorage.setItem('portfolio:theme', next) } catch { /* The toggle still works without storage. */ }
    }
    if (reducedMotion()) apply()
    else if (document.startViewTransition) document.startViewTransition(apply)
    else { apply(); root.animate([{ opacity: 0.68 }, { opacity: 1 }], { duration: motion.quick * 1000 }) }
  }

  function follow(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    menu.current?.close()
    setOpen(false)
    jump(id, true)
  }

  function openMenu() {
    const dialog = menu.current
    const button = trigger.current
    if (!dialog || !button) return
    const rect = button.getBoundingClientRect()
    dialog.style.setProperty('--menu-x', `${rect.x + rect.width / 2}px`)
    dialog.style.setProperty('--menu-y', `${rect.y + rect.height / 2}px`)
    dialog.showModal()
    setOpen(true)
  }

  const themeLabel = theme === 'light' ? content.ui.themeDark : content.ui.themeLight
  return <>
    <div className="scroll-progress" ref={progress} aria-hidden="true" />
    <header className="site-header" ref={bar} data-over-hero="true" data-intro={introReady} data-animate={animate} onFocusCapture={() => setAnimate(false)}
      style={{ '--desktop-name-end': `${motion.letterReveal + (content.profile.firstName.length + content.profile.surname.length - 1) * motion.stagger}s`, '--mobile-name-end': `${motion.mobileLetterReveal + motion.stagger}s`, '--nav-reveal': `${motion.navReveal}s`, '--nav-step': `${motion.navItemDelay}s` } as CSSProperties}>
      <div className="nav-inner">
        <a className="wordmark nav-reveal" style={reveal(0)} href="#top" onClick={event => follow(event, 'top')} aria-label={`${content.profile.initials}. ${content.ui.home}`}><span>{content.profile.initials}</span><i>.</i></a>
        <nav className="desktop-nav" aria-label={content.ui.nav}>{content.nav.map(({ id, label }, index) => <a className="nav-reveal" style={reveal(index + 1)} key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={event => follow(event, id)}>{label}</a>)}</nav>
        <div className="nav-actions">
          <m.button className="icon-button theme-button nav-reveal" style={reveal(content.nav.length + 1)} type="button" onClick={changeTheme} aria-label={themeLabel} title={themeLabel} whileTap={{ scale: 0.91 }}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} /></m.button>
          <button className="icon-button menu-toggle nav-reveal" style={reveal(content.nav.length + 2)} type="button" ref={trigger} onClick={openMenu} aria-label={content.ui.menu} aria-expanded={open} aria-controls="mobile-menu"><Icon name="menu" /></button>
        </div>
      </div>
    </header>
    <dialog id="mobile-menu" ref={menu} className="mobile-menu" onClose={() => setOpen(false)} aria-label={content.ui.mobileNav} data-lenis-prevent>
      <div className="menu-header"><span className="wordmark">{content.profile.initials}<i>.</i></span><button type="button" className="icon-button" autoFocus onClick={() => menu.current?.close()} aria-label={content.ui.close}><Icon name="close" /></button></div>
      <nav aria-label={content.ui.mobileNav}>{content.nav.map(({ id, label }, i) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={event => follow(event, id)} style={{ '--order': i } as CSSProperties}>{label}<Icon name="upRight" size={25} /></a>)}</nav>
      <p className="eyebrow">{content.profile.location}</p>
    </dialog>
  </>
}
