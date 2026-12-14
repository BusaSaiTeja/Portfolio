import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { motion } from './motion'
import type { ScrollController } from '../Portfolio'

gsap.registerPlugin(ScrollTrigger)

export function startScenes(root: HTMLElement): ScrollController {
  const lenis = new Lenis({ lerp: motion.scrollLerp, smoothWheel: true })
  const tick = (seconds: number) => lenis.raf(seconds * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)

  const get = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)]
  const interrupted = () => (document.activeElement?.closest('dialog[open]') || document.documentElement.dataset.navOpen === 'true')
  const goTo = (y: number, immediate = false) => lenis.scrollTo(y, { immediate, duration: motion.jumpSeconds, lerp: 0, easing: progress => 1 - Math.pow(1 - progress, 4), force: !interrupted() })
  const ctx = gsap.context(() => {
    const scene = get('.hero-scene')
    // Allow for the tilted silhouette and floating motion before scaling the phone.
    const zoom = () => {
      const visual = root.querySelector<HTMLElement>('.hero-visual')
      const phone = visual?.querySelector<HTMLElement>('.device')
      if (!visual || !phone) return 1
      return gsap.utils.clamp(1, motion.heroZoomMax, Math.min(
        (visual.clientHeight - 34) / (phone.offsetHeight * 1.085),
        (visual.clientWidth - 40) / (phone.offsetWidth * 1.55),
      ))
    }
    gsap.timeline({
      defaults: { duration: 1, ease: 'none' },
      scrollTrigger: { trigger: get('.hero'), pin: scene, start: 'top top',
        end: () => `+=${scene.offsetHeight * motion.heroZoomDistance}`, scrub: motion.scrub, invalidateOnRefresh: true },
    })
      .to('.hero-device-depth', { scale: zoom, xPercent: -3 }, 0)
      .to('.hero-copy', { yPercent: -3, opacity: .8 }, 0)
      .to('.hero-grid', { yPercent: 5 }, 0)

    gsap.fromTo('.timeline-line path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: get('.work-timeline'), start: 'top 74%', end: 'bottom 43%', scrub: true } })
    all('.work-entry').forEach(entry => {
      const play = gsap.timeline({ scrollTrigger: { trigger: entry, start: 'top 76%', toggleActions: 'play none none reverse' } })
      play.fromTo(entry.querySelector('.work-node'), { scale: .5 }, { scale: 1.45, duration: .26, yoyo: true, repeat: 1, ease: motion.gsapEase }, 0)
        .from(entry.querySelector('h3'), { clipPath: 'inset(0 0 100% 0)', duration: motion.reveal, ease: motion.gsapEase }, 0)
        .from(entry.querySelectorAll('.work-points li'), { opacity: 0, x: -14, stagger: .09, duration: .42, ease: motion.gsapEase }, .15)
        .from(entry.querySelectorAll('.chips li'), { opacity: 0, scale: .83, stagger: motion.stagger, duration: .28, ease: motion.gsapEase }, .25)
    })

    all('.education-card').forEach(card => gsap.from(card.querySelector('.education-year'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 36%', scrub: true } }))
    gsap.from('.ticket', { y: 28, opacity: 0, stagger: .085, duration: .55, ease: motion.gsapEase, scrollTrigger: { trigger: get('.ticket-row'), start: 'top 83%', toggleActions: 'play none none reverse' } })
    gsap.from('.contact-heading', { clipPath: 'inset(0 0 100% 0)', ease: motion.gsapEase, duration: .85, scrollTrigger: { trigger: get('.contact-heading'), start: 'top 85%', toggleActions: 'play none none reverse' } })
  }, root)

  const controller: ScrollController = {
    jump(element, immediate) {
      const offset = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
      goTo(element.getBoundingClientRect().top + window.scrollY - offset, immediate)
    },
    destroy() {
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
    },
  }
  ScrollTrigger.refresh()
  return controller
}
