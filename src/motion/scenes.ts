import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { motion } from './motion'
import { SCENES, SCENE_BY_ID, type SceneDefinition, type SceneId } from './sceneConfig'
import type { ScrollController } from '../Portfolio'

export { INDICATOR_SCENES, SCENES, SCENE_BY_ID, type HandoffVariant, type SceneDefinition, type SceneId } from './sceneConfig'

gsap.registerPlugin(ScrollTrigger);

const easeOutPower3 = (t: number) => 1 - Math.pow(1 - t, 3)
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

function isLightTheme() {
  return document.documentElement.dataset.theme === 'light'
}

function sceneBg(scene: SceneDefinition) {
  return isLightTheme() ? scene.bgLight : scene.bgDark
}

function isTouchOnlyDevice() {
  return matchMedia('(hover: none) and (pointer: coarse)').matches
}

function canPinViewport() {
  return (
    window.innerWidth >= motion.mobileBreakpoint &&
    window.innerHeight >= motion.minPinHeight &&
    !isTouchOnlyDevice()
  )
}

function canUseExitBlur() {
  return (
    window.innerWidth >= motion.mobileBreakpoint &&
    !isTouchOnlyDevice() &&
    (navigator.hardwareConcurrency ?? 4) >= 4
  )
}

function setActiveWillChange(el: HTMLElement | null, active: boolean, props: string) {
  if (!el) return
  if (active) el.style.willChange = props
  else el.style.removeProperty('will-change')
}

export function startScenes(root: HTMLElement): ScrollController {
  const lenis = new Lenis({ lerp: motion.scrollLerp, smoothWheel: true });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0)

  const backdrop = document.querySelector<HTMLElement>('.scene-backdrop')
  const timers = new Set<number>()
  const observers: IntersectionObserver[] = []
  const sceneEntered = new Set<SceneId>()
  const enterRunners = new Map<SceneId, () => void>()
  const pinTriggers: ScrollTrigger[] = []

  let curtainActive = false
  let pointerDown = false
  let keyboardScrollUntil = 0
  let snapTimer = 0
  let resizeTimer = 0
  let imageRefreshTimer = 0
  let disposed = false

  const addTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id)
      if (!disposed) fn()
    }, ms)
    timers.add(id)
    return id
  }

  const interrupted = () => Boolean(
    curtainActive ||
    document.querySelector('dialog[open]') ||
    document.documentElement.dataset.navOpen === 'true',
  )

  const applyBackdrop = (bg: string, gx: number, gy: number) => {
    if (!backdrop) return
    backdrop.style.setProperty('--scene-bg', bg)
    backdrop.style.setProperty('--scene-glow-x', `${gx.toFixed(1)}%`)
    backdrop.style.setProperty('--scene-glow-y', `${gy.toFixed(1)}%`)
  }

  const syncBackdropToScroll = () => {
    if (!backdrop) return
    const midY = window.innerHeight * 0.5
    let active: SceneDefinition = SCENES[0]
    for (const scene of SCENES) {
      const el = document.getElementById(scene.id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      if (rect.top <= midY) active = scene
    }
    applyBackdrop(sceneBg(active), active.glowX, active.glowY)
  }

  const showSceneBadge = (section: HTMLElement) => {
    const badge = section.querySelector<HTMLElement>('.scene-badge')
    if (!badge) return
    gsap.killTweensOf(badge)
    gsap.fromTo(
      badge,
      { opacity: 0, x: -16, y: 0 },
      { opacity: 1, x: 0, duration: motion.sceneLabelFade, ease: motion.gsapEase, overwrite: 'auto' },
    )
    addTimer(() => {
      gsap.to(badge, { opacity: 0, y: -6, duration: motion.sceneLabelFade, ease: motion.gsapEase, overwrite: 'auto' })
    }, motion.sceneLabelHoldMs)
  }

  const revealBlocks = (sceneId: SceneId, section: HTMLElement, immediate = false) => {
    if (sceneEntered.has(sceneId)) return
    sceneEntered.add(sceneId)

    const blocks = [...section.querySelectorAll<HTMLElement>('[data-scene-block]')]
    if (blocks.length) {
      gsap.killTweensOf(blocks)
      if (immediate) {
        gsap.set(blocks, { opacity: 1, y: 0, clearProps: 'transform,opacity,willChange' })
      } else {
        blocks.forEach(el => setActiveWillChange(el, true, 'transform, opacity'))
        gsap.fromTo(
          blocks,
          { opacity: 0, y: motion.handoffEnterY },
          {
            opacity: 1,
            y: 0,
            stagger: motion.handoffStagger,
            duration: motion.reveal,
            ease: motion.gsapEase,
            clearProps: 'transform,opacity,willChange',
            onComplete: () => blocks.forEach(el => setActiveWillChange(el, false, '')),
          },
        )
      }
    }

    if (sceneId === 'certifications') {
      const tickets = [...section.querySelectorAll<HTMLElement>('.ticket')]
      if (tickets.length) {
        gsap.killTweensOf(tickets)
        if (immediate) {
          gsap.set(tickets, { opacity: 1, y: 0, clearProps: 'transform,opacity,willChange' })
        } else {
          gsap.fromTo(
            tickets,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, stagger: motion.handoffStagger, duration: motion.reveal * 0.75, ease: motion.gsapEase, clearProps: 'transform,opacity,willChange' },
          )
        }
      }
    }

    if (sceneId !== 'top') showSceneBadge(section)
  }

  const phoneCenterPercent = () => {
    const phone = root.querySelector<HTMLElement>('.hero-visual .device')
    if (!phone) return { cx: 74, cy: 50 }
    const rect = phone.getBoundingClientRect()
    const cx = gsap.utils.clamp(15, 85, ((rect.left + rect.width / 2) / Math.max(1, window.innerWidth)) * 100)
    const cy = gsap.utils.clamp(15, 85, ((rect.top + rect.height / 2) / Math.max(1, window.innerHeight)) * 100)
    return { cx, cy }
  }

  const allowPin = canPinViewport()
  const allowBlur = canUseExitBlur()

  const ctx = gsap.context(() => {
    syncBackdropToScroll()

    // 1. Hero pin (~60vh extra scroll): name scales to ~0.9 & fades out with upward drift; phone zooms forward; nav stays visible.
    const heroEl = root.querySelector<HTMLElement>('#top')
    const heroScene = root.querySelector<HTMLElement>('.hero-scene')
    if (heroEl && heroScene && allowPin) {
      const zoom = () => {
        const visual = root.querySelector<HTMLElement>('.hero-visual')
        const phone = visual?.querySelector<HTMLElement>('.device')
        if (!visual || !phone) return 1
        return gsap.utils.clamp(1, motion.heroZoomMax, Math.min(
          (visual.clientHeight - 34) / (phone.offsetHeight * 1.085),
          (visual.clientWidth - 40) / (phone.offsetWidth * 1.55),
        ))
      }
      const heroCopy = heroScene.querySelector<HTMLElement>('.hero-copy')
      const heroDepth = heroScene.querySelector<HTMLElement>('.hero-device-depth')
      const heroTl = gsap.timeline({
        defaults: { duration: 1, ease: 'none' },
        scrollTrigger: {
          trigger: heroEl,
          pin: heroScene,
          pinSpacing: true,
          anticipatePin: 1,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * motion.heroPinVh)}`,
          scrub: motion.scrub,
          invalidateOnRefresh: true,
          onToggle: self => {
            setActiveWillChange(heroCopy, self.isActive, 'transform, opacity')
            setActiveWillChange(heroDepth, self.isActive, 'transform')
          },
        },
      })
      heroTl
        .to('.hero-copy', { scale: motion.heroNameExitScale, y: motion.heroNameExitY, opacity: 0 }, 0)
        .to('.hero-device-depth', { scale: zoom, xPercent: -3 }, 0)
        .to('.hero-grid', { yPercent: 5 }, 0)
      if (heroTl.scrollTrigger) pinTriggers.push(heroTl.scrollTrigger)
    }

    // 2. About pin: word-by-word paragraph reveal proportional to word count (capped at 150vh).
    const aboutEl = root.querySelector<HTMLElement>('#about')
    if (aboutEl && allowPin) {
      const words = [...aboutEl.querySelectorAll<HTMLElement>('.bio-word')]
      if (words.length) {
        gsap.set(words, { opacity: 0.24 })
        const aboutPinDistance = () => Math.round(
          Math.min(words.length * motion.aboutPinPerWordVh, motion.aboutPinMaxVh) * window.innerHeight,
        )
        const aboutTl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutEl,
            pin: aboutEl,
            pinSpacing: true,
            anticipatePin: 1,
            start: 'top top',
            end: () => `+=${aboutPinDistance()}`,
            scrub: motion.scrub,
            invalidateOnRefresh: true,
          },
        })
        aboutTl.to(words, {
          opacity: 1,
          ease: 'none',
          stagger: { each: 1 / Math.max(1, words.length) },
          duration: 0.14,
        })
        if (aboutTl.scrollTrigger) pinTriggers.push(aboutTl.scrollTrigger)
      }
    }

    // 3. Per-scene background cross-fade, boundary hairline, outgoing exit, and incoming handoff choreography.
    SCENES.forEach((scene, index) => {
      const section = root.querySelector<HTMLElement>(`#${scene.id}`)
      if (!section) return

      const contentEl = section.querySelector<HTMLElement>('[data-scene-content]')
      const blocks = [...section.querySelectorAll<HTMLElement>('[data-scene-block]')]

      // Register imperative reveal helper for nav curtain jumps & hash loads.
      enterRunners.set(scene.id, () => {
        // Ensure outgoing styling on target is cleared if jumping back up.
        if (contentEl) {
          gsap.set(contentEl, { clearProps: 'transform,opacity,filter,willChange' })
        }
        if (section.dataset.stickyScene !== 'true') {
          section.style.removeProperty('clip-path')
        }
        revealBlocks(scene.id, section, false)
      })

      if (index === 0) return

      const prevScene = SCENES[index - 1]
      const prevEl = root.querySelector<HTMLElement>(`#${prevScene.id}`)

      // 3a. Smooth background & glow cross-fade as scene boundary passes viewport middle (0.4s scrub).
      const blendProxy = { p: 0 }
      gsap.to(blendProxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => {
          const bg = gsap.utils.interpolate(sceneBg(prevScene), sceneBg(scene), blendProxy.p)
          const gx = gsap.utils.interpolate(prevScene.glowX, scene.glowX, blendProxy.p)
          const gy = gsap.utils.interpolate(prevScene.glowY, scene.glowY, blendProxy.p)
          applyBackdrop(bg, gx, gy)
        },
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 25%',
          scrub: motion.bgBlendScrub,
          invalidateOnRefresh: true,
        },
      })

      // 3b. Cyan boundary hairline draws left-to-right across the handoff.
      const hairline = section.querySelector<HTMLElement>('.scene-hairline')
      if (hairline) {
        gsap.fromTo(
          hairline,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 38%',
              scrub: motion.scrub,
              invalidateOnRefresh: true,
            },
          },
        )
      }

      // 3c. Outgoing scene exit over the last ~35% of the outgoing scene (skip hero which has its own pin, and skip sticky scenes).
      if (prevEl && prevScene.id !== 'top' && prevEl.dataset.stickyScene !== 'true') {
        const prevContent = prevEl.querySelector<HTMLElement>('[data-scene-content]')
        if (prevContent) {
          const exitVars: gsap.TweenVars = {
            y: motion.handoffExitY,
            scale: motion.handoffExitScale,
            opacity: motion.handoffExitOpacity,
            ease: 'none',
          }
          if (allowBlur) exitVars.filter = `blur(${motion.handoffExitBlur}px)`
          gsap.fromTo(
            prevContent,
            allowBlur ? { y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' } : { y: 0, scale: 1, opacity: 1 },
            {
              ...exitVars,
              immediateRender: false,
              scrollTrigger: {
                trigger: prevEl,
                start: 'bottom 65%',
                end: 'bottom top',
                scrub: motion.scrub,
                invalidateOnRefresh: true,
                onToggle: self => setActiveWillChange(prevContent, self.isActive, allowBlur ? 'transform, opacity, filter' : 'transform, opacity'),
              },
            },
          )
        }
      }

      // 3d. Incoming handoff variant over the first ~25% of the incoming scene.
      const isSticky = section.dataset.stickyScene === 'true'
      if (scene.handoff === 'circle-from-phone' && !isSticky) {
        const proxy = { p: 0 }
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => {
            if (proxy.p >= 0.99) {
              section.style.removeProperty('clip-path')
              return
            }
            const { cx, cy } = phoneCenterPercent()
            const radius = gsap.utils.interpolate(12, 150, proxy.p)
            section.style.clipPath = `circle(${radius.toFixed(1)}% at ${cx.toFixed(1)}% ${cy.toFixed(1)}%)`
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 38%',
            scrub: motion.scrub,
            invalidateOnRefresh: true,
            onLeave: () => section.style.removeProperty('clip-path'),
            onToggle: self => setActiveWillChange(section, self.isActive, 'clip-path'),
          },
        })
      } else if (scene.handoff === 'vertical-wipe' && !isSticky) {
        const proxy = { p: 0 }
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => {
            if (proxy.p >= 0.99) {
              section.style.removeProperty('clip-path')
              return
            }
            const topInset = gsap.utils.interpolate(14, 0, proxy.p)
            section.style.clipPath = `inset(${topInset.toFixed(2)}% 0% 0% 0%)`
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 94%',
            end: 'top 44%',
            scrub: motion.scrub,
            invalidateOnRefresh: true,
            onLeave: () => section.style.removeProperty('clip-path'),
            onToggle: self => setActiveWillChange(section, self.isActive, 'clip-path'),
          },
        })
      } else if (scene.handoff === 'horizontal-parallax') {
        const bgLayer = section.querySelector<HTMLElement>('.scene-parallax-bg')
        if (bgLayer) {
          gsap.fromTo(
            bgLayer,
            { xPercent: -motion.handoffParallaxPercent },
            {
              xPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 94%',
                end: 'top 32%',
                scrub: motion.scrub,
                invalidateOnRefresh: true,
                onToggle: self => setActiveWillChange(bgLayer, self.isActive, 'transform'),
              },
            },
          )
        }
        if (contentEl) {
          gsap.fromTo(
            contentEl,
            { x: 34 },
            {
              x: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 94%',
                end: 'top 36%',
                scrub: motion.scrub,
                invalidateOnRefresh: true,
                onLeave: () => gsap.set(contentEl, { clearProps: 'x' }),
              },
            },
          )
        }
      } else if (scene.handoff === 'diagonal-wipe' && !isSticky) {
        const proxy = { p: 0 }
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => {
            if (proxy.p >= 0.99) {
              section.style.removeProperty('clip-path')
              return
            }
            const leftCut = gsap.utils.interpolate(14, 0, proxy.p)
            section.style.clipPath = `polygon(0% ${leftCut.toFixed(2)}%, 100% 0%, 100% 100%, 0% 100%)`
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 94%',
            end: 'top 42%',
            scrub: motion.scrub,
            invalidateOnRefresh: true,
            onLeave: () => section.style.removeProperty('clip-path'),
            onToggle: self => setActiveWillChange(section, self.isActive, 'clip-path'),
          },
        })
      } else if (scene.handoff === 'fade-scale-rise') {
        const heading = section.querySelector<HTMLElement>('.contact-heading')
        if (heading) {
          gsap.fromTo(
            heading,
            { y: motion.handoffEnterY, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 92%',
                end: 'top 46%',
                scrub: motion.scrub,
                invalidateOnRefresh: true,
                onLeave: () => gsap.set(heading, { clearProps: 'transform,opacity' }),
              },
            },
          )
        }
      }

      // 3e. Direct-children stagger (heading first, then body blocks, 80ms apart, power3.out).
      // Prepare initial hidden state only for blocks below the initial viewport so reloads mid-page never flash or stay hidden.
      const rect = section.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        revealBlocks(scene.id, section, true)
      } else if (blocks.length) {
        gsap.set(blocks, { opacity: 0, y: motion.handoffEnterY })
        if (scene.id === 'certifications') {
          gsap.set(section.querySelectorAll('.ticket'), { opacity: 0, y: 24 })
        }
        const observer = new IntersectionObserver(
          entries => {
            if (!entries.some(entry => entry.isIntersecting)) return
            observer.disconnect()
            revealBlocks(scene.id, section, false)
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
        )
        observer.observe(section)
        observers.push(observer)
      }
    })

    // 4. Preserved section micro-details (Experience timeline bar & Education watermark year parallax).
    const timelineEl = root.querySelector<HTMLElement>('.work-timeline')
    if (timelineEl) {
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: timelineEl, start: 'top 78%', end: 'bottom 50%', scrub: true } },
      )
      root.querySelectorAll<HTMLElement>('.work-entry').forEach(entry => {
        const node = entry.querySelector<HTMLElement>('.work-node')
        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.6 },
            { scale: 1.35, duration: 0.26, yoyo: true, repeat: 1, ease: motion.gsapEase, scrollTrigger: { trigger: entry, start: 'top 86%', toggleActions: 'play none none none' } },
          )
        }
      })
    }

    root.querySelectorAll<HTMLElement>('.education-card').forEach(card => {
      const year = card.querySelector<HTMLElement>('.education-year')
      if (year) {
        gsap.from(year, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 36%', scrub: true } })
      }
    })
  }, root)

  // 5. Soft snapping (very light settle when scrolling stops for 140ms within 12% vh of a scene top).
  const isInsidePin = () => pinTriggers.some(trigger => trigger.isActive)

  const scheduleSoftSnap = () => {
    window.clearTimeout(snapTimer)
    if (interrupted() || pointerDown || isTouchOnlyDevice() || performance.now() < keyboardScrollUntil) return
    snapTimer = window.setTimeout(() => {
      if (disposed || interrupted() || pointerDown || performance.now() < keyboardScrollUntil || isInsidePin()) return
      const vh = window.innerHeight
      const maxDelta = vh * motion.snapThresholdVh
      const maxSceneHeight = vh * motion.snapMaxHeightVh

      let candidateY: number | null = null
      let bestAbs = Infinity

      for (const scene of SCENES) {
        const el = document.getElementById(scene.id)
        if (!el) continue
        if (el.offsetHeight > maxSceneHeight) continue
        const rect = el.getBoundingClientRect()
        const abs = Math.abs(rect.top)
        if (abs > 2 && abs <= maxDelta && abs < bestAbs) {
          bestAbs = abs
          candidateY = Math.max(0, window.scrollY + rect.top)
        }
      }

      if (candidateY !== null) {
        lenis.scrollTo(candidateY, {
          duration: motion.snapDuration,
          lerp: 0,
          easing: easeOutPower3,
          force: false,
        })
      }
    }, motion.snapIdleMs)
  }

  const onScrollForSnap = () => scheduleSoftSnap()
  const onPointerDown = () => { pointerDown = true; window.clearTimeout(snapTimer) }
  const onPointerUp = () => { pointerDown = false }
  const onKeyDown = (event: KeyboardEvent) => {
    if (['PageDown', 'PageUp', ' ', 'Spacebar', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      keyboardScrollUntil = performance.now() + 900
      window.clearTimeout(snapTimer)
    }
  }
  const onThemeChange = () => syncBackdropToScroll()

  // 6. Shared ScrollTrigger refresh strategy: fonts ready, image decodes, debounced resize (150ms).
  const scheduleRefresh = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      if (!disposed) {
        ScrollTrigger.refresh()
        syncBackdropToScroll()
      }
    }, motion.resizeDebounceMs)
  }

  const scheduleImageRefresh = () => {
    window.clearTimeout(imageRefreshTimer)
    imageRefreshTimer = window.setTimeout(() => {
      if (!disposed) ScrollTrigger.refresh()
    }, motion.resizeDebounceMs)
  }

  document.fonts?.ready.then(() => {
    if (!disposed) ScrollTrigger.refresh()
  })

  root.querySelectorAll<HTMLImageElement>('img').forEach(img => {
    if (img.complete) return
    img.decode().then(scheduleImageRefresh).catch(() => {})
  })

  window.addEventListener('scroll', onScrollForSnap, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('pointerup', onPointerUp, { passive: true })
  window.addEventListener('pointercancel', onPointerUp, { passive: true })
  window.addEventListener('keydown', onKeyDown, { passive: true })
  window.addEventListener('resize', scheduleRefresh, { passive: true })
  window.addEventListener('portfolio:theme', onThemeChange)

  ScrollTrigger.refresh()

  return {
    jump(element, options = {}) {
      const immediate = Boolean(options.immediate)
      const duration = options.duration ?? motion.shortJumpSeconds
      window.clearTimeout(snapTimer)
      const offset = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
      const targetY = Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset)
      lenis.scrollTo(targetY, {
        immediate,
        duration: immediate ? 0 : duration,
        lerp: 0,
        easing: easeOutExpo,
        force: !document.querySelector('dialog[open]'),
      })
      if (immediate) {
        ScrollTrigger.update()
        syncBackdropToScroll()
      }
    },
    enterScene(id) {
      // Ensure target scene and any earlier scenes never remain hidden after jumping.
      const targetIndex = SCENES.findIndex(scene => scene.id === id)
      SCENES.forEach((scene, idx) => {
        if (idx < targetIndex) {
          const el = root.querySelector<HTMLElement>(`#${scene.id}`)
          if (el) revealBlocks(scene.id, el, true)
        }
      })
      enterRunners.get(id)?.()
      const scene = SCENE_BY_ID[id]
      if (scene) applyBackdrop(sceneBg(scene), scene.glowX, scene.glowY)
    },
    setCurtainActive(active) {
      curtainActive = active
      if (active) window.clearTimeout(snapTimer)
    },
    destroy() {
      disposed = true
      window.clearTimeout(snapTimer)
      window.clearTimeout(resizeTimer)
      window.clearTimeout(imageRefreshTimer)
      timers.forEach(id => window.clearTimeout(id))
      timers.clear()
      observers.forEach(observer => observer.disconnect())
      observers.length = 0
      window.removeEventListener('scroll', onScrollForSnap)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', scheduleRefresh)
      window.removeEventListener('portfolio:theme', onThemeChange)
      ctx.revert()
      root.querySelectorAll<HTMLElement>('[data-scene], [data-scene-content], [data-scene-block], .bio-word, .ticket').forEach(el => {
        el.style.removeProperty('clip-path')
        el.style.removeProperty('will-change')
        el.style.removeProperty('opacity')
        el.style.removeProperty('transform')
        el.style.removeProperty('filter')
      })
      gsap.ticker.remove(tick)
      lenis.destroy()
    },
  }
}
