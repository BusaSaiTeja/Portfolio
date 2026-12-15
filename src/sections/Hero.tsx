import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { content } from '../data/content'
import { motion } from '../motion/motion'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { Phone } from '../ui/Artwork'
import { Icon, pointAt, resetPoint, useReducedMotion } from '../ui/Primitives'
import type { Jump } from '../ui/Navigation'

const { profile, hero } = content

function Letters({ word, offset = 0 }: { word: string; offset?: number }) {
  return <span className="hero-word" aria-hidden="true">{[...word.toUpperCase()].map((letter, index) => <span className="letter-mask" key={index}><span className="letter" style={{ '--letter': offset + index } as CSSProperties}>{letter}</span></span>)}</span>
}

function CodeFragment({ index, lines }: { index: number; lines: string[] }) {
  return <div className={`code-fragment code-${index}`} aria-hidden="true"><div><i />{hero.captions[index]}</div><code>{lines.map((line, i) => <span key={line}><i>{i + 1}</i>{line}</span>)}</code></div>
}

export function Hero({ introReady, jump }: { introReady: boolean; jump: Jump }) {
  const [role, setRole] = useState(0)
  const [small, setSmall] = useState(() => matchMedia('(max-width: 767px)').matches)
  const [fallback, setFallback] = useState(false)
  const [armed, setArmed] = useState(false)
  const reduced = useReducedMotion()
  const strip = useRef<HTMLDivElement>(null)
  const wordRail = useRef<HTMLSpanElement>(null)
  const wordMeasure = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const query = matchMedia('(max-width: 767px)')
    const update = () => setSmall(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!small || !introReady || reduced) return
    const timer = window.setTimeout(() => setArmed(true), motion.screenMs / 2)
    return () => window.clearTimeout(timer)
  }, [small, introReady, reduced])
  useEffect(() => {
    if (!introReady || reduced) return
    const interval = window.setInterval(() => { if (!document.hidden) setRole(index => (index + 1) % profile.specialties.length) }, motion.roleMs)
    return () => window.clearInterval(interval)
  }, [introReady, reduced])
  useEffect(() => {
    const element = strip.current!
    const update = () => { element.dataset.scrolled = String(window.scrollY > 40) }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useLayoutEffect(() => {
    const rail = wordRail.current
    const measure = wordMeasure.current
    if (!rail || !measure) return
    const update = () => rail.style.setProperty('--role-width', `${Math.ceil(measure.getBoundingClientRect().width)}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(measure)
    return () => observer.disconnect()
  }, [role, reduced])

  const roleLabel = `${profile.roleLine} / ${profile.specialties.join(', ')}`

  return <section id="top" className="hero" data-scene="top" data-handoff={SCENE_BY_ID.top.handoff} aria-label={SCENE_BY_ID.top.ariaLabel} aria-labelledby="hero-title" data-intro={introReady} style={{ '--mobile-letter-reveal': `${motion.mobileLetterReveal}s` } as CSSProperties}>
    <div className="hero-scene" onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><i />{hero.descriptor}</p>
          <h1 id="hero-title" aria-label={profile.name}><Letters word={profile.firstName} /><span className="surname"><Letters word={profile.surname} offset={profile.firstName.length} /><i aria-hidden="true" /></span></h1>
          <div className="hero-description">
            <p>{profile.headline[0]}<br />{profile.headline[1]}</p>
            <div className="hero-role" role="note" aria-label={roleLabel}>
              <span aria-hidden="true">{profile.roleLine} <span className="hero-role-divider">/</span></span>
              {reduced ? <span className="role-static" aria-hidden="true">{profile.specialties.join(', ')}</span> : <span className="role-with-caret" aria-hidden="true">
                <span className="role-swap" ref={wordRail}>
                  <span className="role-mask"><AnimatePresence initial={false}><m.span key={role} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: motion.reveal / 2, ease: motion.ease }}>{profile.specialties[role]}</m.span></AnimatePresence></span>
                  <span className="role-measure" ref={wordMeasure}>{profile.specialties[role]}</span>
                </span><i className="role-caret" />
              </span>}
            </div>
            <div className="hero-actions">
              <a href="#projects" className="hero-cta-primary" onClick={event => { if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) { event.preventDefault(); jump('projects') } }}>{hero.ctaPrimary}<Icon name="right" size={15} /></a>
              <a href="#contact" className="hero-cta-secondary" onClick={event => { if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) { event.preventDefault(); jump('contact') } }}>{hero.ctaSecondary}</a>
            </div>
          </div>
        </div>
        {small && !fallback ? <div className="hero-mobile-art" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}${hero.mobileArtwork[0]}`} width="490" height="423" alt="" {...{ fetchpriority: 'high' }} onError={() => setFallback(true)} />
          {armed && !reduced && <img src={`${import.meta.env.BASE_URL}${hero.mobileArtwork[1]}`} width="490" height="423" alt="" decoding="async" />}
        </div> : <div className="hero-visual" aria-hidden="true">
          <div className="blueprint"><div className="blueprint-circle" /><div className="blueprint-circle circle-inner" /><div className="blueprint-axis axis-horizontal" /><div className="blueprint-axis axis-vertical" /><i className="blueprint-cross cross-a">+</i><i className="blueprint-cross cross-b">+</i><i className="blueprint-cross cross-c">+</i></div>
          <span className="diagram-label diagram-a">{hero.diagramA}</span><span className="diagram-label diagram-b">{hero.diagramB}</span>
          <CodeFragment index={0} lines={hero.schema} /><CodeFragment index={1} lines={hero.client} />
          <div className="hero-device-depth"><div className="hero-device"><Phone cycle /></div></div>
        </div>}
      </div>
      <div className="hero-bottom wrap" ref={strip}><a href="#about" className="scroll-cue" onClick={event => { if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) { event.preventDefault(); jump('about') } }}><Icon name="down" size={16} /><span>{hero.scroll}</span><i /></a><span className="hero-coordinates"><span>{profile.location}</span><i aria-hidden="true" /><span>{hero.coordinate}</span></span></div>
    </div>
  </section>
}
