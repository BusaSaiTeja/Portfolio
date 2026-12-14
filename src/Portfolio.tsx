import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { m, useAnimationControls } from 'framer-motion'
import { content } from './data/content'
import { motion } from './motion/motion'
import { Hero } from './sections/Hero'
import { Cursor } from './ui/Cursor'
import { Intro, shouldPlayIntro } from './ui/Intro'
import { Navigation, type Jump } from './ui/Navigation'
import { reducedMotion, useReducedMotion } from './ui/Primitives'
import type LowerSections from './sections/LowerSections'

export interface ScrollController {
  jump: (element: HTMLElement, immediate: boolean) => void
  destroy: () => void
}

const hashSection = (hash: string) => hash.startsWith('#work/') ? 'projects' : hash.slice(1).split('/')[0]

export function Portfolio() {
  const [intro, setIntro] = useState(shouldPlayIntro)
  const [ready, setReady] = useState(!intro)
  const reduced = useReducedMotion()
  const page = useRef<HTMLDivElement>(null)
  const loadMarker = useRef<HTMLDivElement>(null)
  const [Sections, setSections] = useState<typeof LowerSections | null>(null)
  const controller = useRef<ScrollController | null>(null)
  const jumping = useRef(false)
  const curtain = useAnimationControls()
  const finishIntro = useCallback(() => setIntro(false), [])
  const revealIntro = useCallback(() => setReady(true), [])
  const loadSections = useCallback(async (immediate = false) => {
    const { default: SectionContent } = await import('./sections/LowerSections')
    if (immediate) flushSync(() => setSections(() => SectionContent))
    else setSections(() => SectionContent)
  }, [])

  useEffect(() => {
    page.current?.toggleAttribute('inert', !ready)
    document.documentElement.dataset.boot = String(!ready)
    return () => { delete document.documentElement.dataset.boot }
  }, [ready])

  useEffect(() => { if (reduced && intro) finishIntro() }, [reduced, intro, finishIntro])

  useEffect(() => {
    if (Sections) return
    const hash = window.location.hash
    if (window.innerWidth >= 768 || (hash && hash !== '#top' && hash !== '#main')) {
      void loadSections(Boolean(hash)).then(() => {
        if (hash && !jumping.current) document.getElementById(hashSection(hash))?.scrollIntoView()
      })
      return
    }
    const marker = loadMarker.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 1) return
      observer.disconnect()
      void loadSections()
    }, { threshold: 1 })
    observer.observe(marker)
    const idle = window.setTimeout(() => void loadSections(), 4400)
    return () => { observer.disconnect(); window.clearTimeout(idle) }
  }, [Sections, loadSections])

  useEffect(() => {
    if (!ready || !Sections) return
    const root = page.current!
    const media = matchMedia(motion.sceneQuery)
    const simple = matchMedia('(prefers-reduced-motion: no-preference)')
    let observer: IntersectionObserver | undefined
    let current = 0
    let disposed = false

    function reset() {
      current++
      controller.current?.destroy()
      controller.current = null
      observer?.disconnect()
      root.classList.remove('mobile-scenes')
    }

    function configure() {
      reset()
      if (!simple.matches) return
      if (!media.matches) {
        root.classList.add('mobile-scenes')
        observer = new IntersectionObserver(entries => {
          entries.forEach(entry => { if (entry.isIntersecting) { (entry.target as HTMLElement).dataset.entered = 'true'; observer?.unobserve(entry.target) } })
        }, { rootMargin: '0px 0px -6% 0px' })
        root.querySelectorAll<HTMLElement>('[data-mobile-reveal]').forEach(element => {
          if (element.dataset.entered === 'true') return
          element.dataset.entered = 'false'
          observer?.observe(element)
        })
        return
      }
      const generation = current
      void import('./motion/scenes').then(({ startScenes }) => {
        if (disposed || generation !== current) return
        controller.current = startScenes(root)
        const hash = hashSection(window.location.hash)
        const target = hash && document.getElementById(hash)
        if (target && !jumping.current) controller.current.jump(target, true)
      })
    }
    configure()
    media.addEventListener('change', configure)
    simple.addEventListener('change', configure)
    return () => { disposed = true; reset(); media.removeEventListener('change', configure); simple.removeEventListener('change', configure) }
  }, [ready, Sections])

  useEffect(() => {
    if (!ready || reduced) return
    let disposed = false
    let remove = () => {}
    void import('./motion/confetti').then(({ listenForConfetti }) => { if (!disposed) remove = listenForConfetti() })
    return () => { disposed = true; remove() }
  }, [ready, reduced])

  const jump: Jump = async (id, wipe = false) => {
    if (jumping.current) return
    jumping.current = true
    if (!Sections && id !== 'top') await loadSections(true)
    const element = document.getElementById(id)
    if (!element) { jumping.current = false; return }
    const useCurtain = wipe && !reducedMotion()
    if (useCurtain) await curtain.start({ scaleY: 1, transition: { duration: motion.curtain, ease: motion.curtainEase } })
    if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
    const destination = element.querySelector<HTMLElement>('h1,h2') ?? element
    destination.setAttribute('tabindex', '-1')
    destination.focus({ preventScroll: true })
    const instant = useCurtain || reducedMotion()
    if (controller.current) controller.current.jump(element, instant)
    else element.scrollIntoView({ behavior: instant ? 'instant' : 'smooth' })
    if (useCurtain) {
      await curtain.start({ scaleY: 0, originY: 0, transition: { duration: motion.curtain, ease: motion.curtainEase } })
      curtain.set({ originY: 1 })
    }
    jumping.current = false
  }

  return <>
    <div ref={page}>
      <a className="skip-link" href="#main">{content.ui.skipPage}</a>
      <Navigation jump={jump} introReady={!intro} />
      <main id="main" tabIndex={-1}>
        <Hero introReady={!intro} jump={jump} />
        {Sections ? <Sections jump={jump} /> : <div ref={loadMarker} className="section-load-marker" aria-hidden="true" />}
      </main>
      <Cursor />
    </div>
    <m.div className="curtain" initial={{ scaleY: 0, originY: 1 }} animate={curtain} aria-hidden="true" />
    {!ready && <Intro active={intro} onDone={finishIntro} onRevealed={revealIntro} />}
  </>
}
