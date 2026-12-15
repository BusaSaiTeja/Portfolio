import { useEffect, useRef } from 'react'
import { content } from '../data/content'
import { useScene } from '../context/SceneContext'

export function Cursor() {
  const { activeScene } = useScene()
  const element = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const cursor = element.current!
    let frame = 0
    let x = 0, y = 0, ringX = 0, ringY = 0
    const ring = cursor.querySelector<HTMLElement>('.cursor-ring')!
    const dot = cursor.querySelector<HTMLElement>('.cursor-dot')!
    const show = () => {
      ringX += (x - ringX) * 0.24
      ringY += (y - ringY) * 0.24
      ring.style.transform = `translate3d(${ringX}px,${ringY}px,0)`
      if (Math.abs(ringX - x) + Math.abs(ringY - y) > 0.12) frame = requestAnimationFrame(show)
      else frame = 0
    }
    const hide = () => { delete cursor.dataset.visible; cancelAnimationFrame(frame); frame = 0 }
    const move = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
      const target = event.target
      x = event.clientX; y = event.clientY
      if (!cursor.dataset.visible) { ringX = x; ringY = y }
      cursor.dataset.visible = 'true'
      let mode = target.closest('a, button, summary') ? 'link' : 'default'
      if (target.closest('input,textarea')) mode = 'caret'
      else if (target.closest('[data-cursor="open"]')) mode = 'open'
      cursor.dataset.mode = mode
      dot.style.transform = `translate3d(${x}px,${y}px,0)`
      if (!frame) frame = requestAnimationFrame(show)
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    query.addEventListener('change', hide)
    window.addEventListener('blur', hide)
    return () => { hide(); document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', hide); query.removeEventListener('change', hide); window.removeEventListener('blur', hide) }
  }, [])
  return <div className="cursor" ref={element} aria-hidden="true">
    <i className="cursor-dot" />
    <div className="cursor-ring">
      <i />
      <span className="cursor-open">{content.sections.projects.open}</span>
      {activeScene.cursorLabel && <span className="cursor-scene-label">{activeScene.cursorLabel}</span>}
    </div>
  </div>
}
