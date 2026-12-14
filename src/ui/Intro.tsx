import { useEffect, useRef } from 'react'
import { content } from '../data/content'
import { motion } from '../motion/motion'

const sessionKey = 'portfolio:intro'

export function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return false
  try { return sessionStorage.getItem(sessionKey) !== 'seen' } catch { return true }
}

export function Intro({ active, onDone, onRevealed }: { active: boolean; onDone: () => void; onRevealed: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!active) {
      const timer = window.setTimeout(() => {
        try { sessionStorage.setItem(sessionKey, 'seen') } catch { /* Storage can be unavailable in private contexts. */ }
        onRevealed()
      }, motion.introExit * 1000)
      return () => window.clearTimeout(timer)
    }
    const layer = root.current!
    const duration = window.matchMedia('(max-width: 767px)').matches ? motion.mobileIntroMs : motion.introMs
    layer.style.setProperty('--boot-duration', `${duration}ms`)
    const counter = layer.querySelector<HTMLElement>('.boot-count')!
    const skip = layer.querySelector<HTMLButtonElement>('button')!
    const lines = layer.querySelectorAll<HTMLElement>('.boot-lines > div')
    const start = performance.now()
    const timer = window.setInterval(() => {
      const value = Math.min((performance.now() - start) / duration, 1)
      counter.textContent = `${Math.floor(value * 100).toString().padStart(2, '0')}%`
      content.boot.forEach((line, index) => {
        const current = line.slice(0, Math.max(0, Math.floor((value * 3.1 - index) * line.length)))
        if (lines[index].textContent !== current) lines[index].textContent = current
      })
    }, 48)
    const finish = window.setTimeout(onDone, duration)
    function keyboard(event: KeyboardEvent) {
      if (event.key === 'Escape') onDone()
      if (event.key === 'Tab') { event.preventDefault(); skip.focus({ preventScroll: true }) }
    }
    window.addEventListener('keydown', keyboard)
    return () => { window.clearInterval(timer); window.clearTimeout(finish); window.removeEventListener('keydown', keyboard) }
  }, [active, onDone, onRevealed])

  return <div ref={root} className="boot" data-exit={!active} role="dialog" aria-modal="true" aria-label={content.ui.bootLabel}>
    <div className="boot-panel boot-top" /><div className="boot-panel boot-bottom" />
    <div className="boot-content">
      <div className="boot-mark"><span>{content.profile.initials}</span><span className="boot-count" aria-hidden="true">{active ? '00%' : '100%'}</span></div>
      <div className="boot-meter" aria-hidden="true"><i /></div>
      <div className="boot-lines" aria-hidden="true">{content.boot.map(line => <div key={line} />)}</div>
      <button type="button" onClick={onDone}>{content.ui.skipIntro} <span aria-hidden="true">↵</span></button>
    </div>
  </div>
}
