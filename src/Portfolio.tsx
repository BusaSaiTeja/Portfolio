import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { m, useAnimationControls } from 'framer-motion'
import { SceneProvider, useScene } from './context/SceneContext'
import { content } from './data/content'
import { motion } from './motion/motion'
import { isSceneId, type SceneId } from './motion/sceneConfig'
import { Hero } from './sections/Hero'
import { Cursor } from './ui/Cursor'
import { Intro, shouldPlayIntro } from './ui/Intro'
import { Navigation, type Jump } from './ui/Navigation'
import { reducedMotion, useReducedMotion } from './ui/Primitives'
import { SceneIndicator } from './ui/SceneIndicator'
import type LowerSections from './sections/LowerSections'

export interface ScrollController {
  jump: (element: HTMLElement, options?: { immediate?: boolean; duration?: number }) => void
  enterScene: (id: SceneId) => void
  setCurtainActive: (active: boolean) => void
  destroy: () => void
}

const hashSection = (hash: string) => hash.startsWith('#work/') ? 'projects' : hash.slice(1).split('/')[0]

function smoothScrollToY(targetY: number, durationSeconds: number, tokenRef: { current: number }, token: number) {
  const startY = window.scrollY
  const delta = targetY - startY
  if (Math.abs(delta) < 1 || durationSeconds <= 0) {
    window.scrollTo(0, targetY)
    return
  }
  const startTime = performance.now()
  const durationMs = durationSeconds * 1000
  const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
  const step = (now: number) => {
    if (tokenRef.current !== token) return
    const t = Math.min(1, (now - startTime) / durationMs)
    window.scrollTo(0, startY + delta * easeOutExpo(t))
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function PortfolioShell({ intro, ready, finishIntro, revealIntro }: { intro: boolean; ready: boolean; finishIntro: () => void; revealIntro: () => void }) {
  const { setSceneOverride } = useScene()
  const reduced = useReducedMotion()
  const page = useRef<HTMLDivElement>(null)
  const mainEl = useRef<HTMLElement>(null)
  const loadMarker = useRef<HTMLDivElement>(null)
  const [Sections, setSections] = useState<typeof LowerSections | null>(null)
  const controller = useRef<ScrollController | null>(null)
  const jumpToken = useRef(0)
  const curtain = useAnimationControls()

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
    if (window.innerWidth >= motion.mobileBreakpoint || (hash && hash !== '#top' && hash !== '#main')) {
      void loadSections(Boolean(hash)).then(() => {
        if (hash && jumpToken.current === 0) {
          const target = document.getElementById(hashSection(hash))
          target?.scrollIntoView({ behavior: 'instant' })
        }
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
    const desktopQuery = matchMedia(motion.sceneQuery)
    const heightQuery = matchMedia(`(min-height: ${motion.minPinHeight}px)`)
    const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    let current = 0
    let disposed = false

    function clearSimpleStates() {
      root.classList.remove('mobile-scenes', 'reduced-scenes')
      root.querySelectorAll<HTMLElement>('[data-scene]').forEach(el => {
        delete el.dataset.sceneEntered
      })
    }

    function reset() {
      current++
      controller.current?.destroy()
      controller.current = null
      observer?.disconnect()
      observer = undefined
      clearSimpleStates()
    }

    function setupSimpleScenes(modeClass: 'mobile-scenes' | 'reduced-scenes') {
      root.classList.add(modeClass)
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.dataset.sceneEntered = 'true'
          observer?.unobserve(el)
        })
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 })

      root.querySelectorAll<HTMLElement>('[data-scene]').forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.96) {
          el.dataset.sceneEntered = 'true'
        } else {
          el.dataset.sceneEntered = 'false'
          observer?.observe(el)
        }
      })
    }

    function configure() {
      reset()
      if (reducedQuery.matches) {
        setupSimpleScenes('reduced-scenes')
        return
      }
      if (!desktopQuery.matches) {
        setupSimpleScenes('mobile-scenes')
        return
      }
      const generation = current
      void import('./motion/scenes').then(({ startScenes }) => {
        if (disposed || generation !== current) return
        controller.current = startScenes(root)
        const hash = hashSection(window.location.hash)
        const target = hash && document.getElementById(hash)
        if (target && jumpToken.current === 0) {
          controller.current.jump(target, { immediate: true })
          if (isSceneId(hash)) controller.current.enterScene(hash)
        }
      })
    }

    configure()
    desktopQuery.addEventListener('change', configure)
    heightQuery.addEventListener('change', configure)
    reducedQuery.addEventListener('change', configure)
    return () => {
      disposed = true
      reset()
      desktopQuery.removeEventListener('change', configure)
      heightQuery.removeEventListener('change', configure)
      reducedQuery.removeEventListener('change', configure)
    }
  }, [ready, Sections])

  useEffect(() => {
    if (!ready || reduced) return
    let disposed = false
    let remove = () => {}
    void import('./motion/confetti').then(({ listenForConfetti }) => { if (!disposed) remove = listenForConfetti() })
    return () => { disposed = true; remove() }
  }, [ready, reduced])

  const jump: Jump = useCallback(async (id, wipe = false) => {
    const token = ++jumpToken.current
    curtain.stop()
    const main = mainEl.current

    try {
      if (!Sections && id !== 'top') await loadSections(true)
      if (jumpToken.current !== token) return
      const element = document.getElementById(id)
      if (!element) return

      const offset = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
      const targetY = Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset)
      const distance = Math.abs(targetY - window.scrollY)
      const isMobile = window.innerWidth < motion.mobileBreakpoint
      const isReduced = reducedMotion()
      const useCurtain = Boolean(wipe && !isReduced && !isMobile && distance >= window.innerHeight)

      const focusDestination = () => {
        const destination = element.querySelector<HTMLElement>('h1,h2') ?? element
        destination.setAttribute('tabindex', '-1')
        destination.focus({ preventScroll: true })
      }

      const updateHash = () => {
        const nextHash = `#${id}`
        if (window.location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
      }

      if (isSceneId(id)) setSceneOverride(id)

      if (useCurtain) {
        if (main) main.style.pointerEvents = 'none'
        controller.current?.setCurtainActive(true)
        curtain.set({ y: '100%' })
        await curtain.start({ y: '0%', transition: { duration: motion.curtainIn, ease: motion.curtainEase } })
        if (jumpToken.current !== token) return

        updateHash()
        if (controller.current) controller.current.jump(element, { immediate: true })
        else window.scrollTo(0, targetY)
        focusDestination()
        if (isSceneId(id)) controller.current?.enterScene(id)

        await curtain.start({ y: '-100%', transition: { duration: motion.curtainOut, ease: motion.curtainEase } })
        if (jumpToken.current === token) curtain.set({ y: '100%' })
        return
      }

      updateHash()
      focusDestination()

      if (isReduced) {
        if (controller.current) controller.current.jump(element, { immediate: true })
        else window.scrollTo(0, targetY)
      } else if (controller.current) {
        controller.current.jump(element, { immediate: false, duration: motion.shortJumpSeconds })
      } else {
        smoothScrollToY(targetY, isMobile ? motion.mobileJumpSeconds : motion.shortJumpSeconds, jumpToken, token)
      }
      if (isSceneId(id)) controller.current?.enterScene(id)
    } finally {
      if (jumpToken.current === token) {
        if (main) main.style.pointerEvents = ''
        controller.current?.setCurtainActive(false)
        setSceneOverride(null)
      }
    }
  }, [Sections, curtain, loadSections, setSceneOverride])

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash.startsWith('#work/')) return
      const targetId = hashSection(window.location.hash)
      if (!targetId || !isSceneId(targetId)) return
      const element = document.getElementById(targetId)
      if (!element) return
      if (controller.current) controller.current.jump(element, { immediate: true })
      else element.scrollIntoView({ behavior: 'instant' })
      controller.current?.enterScene(targetId)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return <>
    <div className="scene-backdrop" aria-hidden="true" />
    <div ref={page} className="page-shell">
      <a className="skip-link" href="#main">{content.ui.skipPage}</a>
      <Navigation jump={jump} introReady={!intro} />
      <SceneIndicator jump={jump} />
      <main id="main" ref={mainEl} tabIndex={-1}>
        <Hero introReady={!intro} jump={jump} />
        {Sections ? <Sections jump={jump} /> : <div ref={loadMarker} className="section-load-marker" aria-hidden="true" />}
      </main>
      <Cursor />
    </div>
    <m.div className="curtain" initial={{ y: '100%' }} animate={curtain} aria-hidden="true" />
    {!ready && <Intro active={intro} onDone={finishIntro} onRevealed={revealIntro} />}
  </>
}

export function Portfolio() {
  const [intro, setIntro] = useState(shouldPlayIntro)
  const [ready, setReady] = useState(!intro)
  const finishIntro = useCallback(() => setIntro(false), [])
  const revealIntro = useCallback(() => setReady(true), [])

  return <SceneProvider ready={ready}>
    <PortfolioShell intro={intro} ready={ready} finishIntro={finishIntro} revealIntro={revealIntro} />
  </SceneProvider>
}
