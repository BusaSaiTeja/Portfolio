import { useEffect, useState, type ComponentPropsWithoutRef, type PointerEvent } from 'react'
import { content } from '../data/content'
import { SCENE_BY_ID, type SceneId } from '../motion/sceneConfig'

const reducedQuery = '(prefers-reduced-motion: reduce)'
export const reducedMotion = () => window.matchMedia(reducedQuery).matches
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function useReducedMotion() {
  const [reduced, setReduced] = useState(reducedMotion)
  useEffect(() => {
    const query = window.matchMedia(reducedQuery)
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

const paths = {
  upRight: 'M6 18 18 6M6 6h12v12', down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6', right: 'M4 12h15m-6-6 6 6-6 6', left: 'M20 12H5m6 6-6-6 6-6',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  moon: 'M20.9 14A9 9 0 0 1 10 3.1 9 9 0 1 0 20.9 14Z',
  menu: 'M4 9h16M4 15h16', close: 'm5 5 14 14M19 5 5 19', copy: 'M9 9h11v11H9zM15 5V4H4v11h1',
  plus: 'M12 4v16M4 12h16', pause: 'M8 5v14m8-14v14', play: 'm8 5 12 7-12 7V5Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2',
  link: 'm10 13 4-4m-6 7-1 1a4 4 0 1 1-6-6l4-4a4 4 0 0 1 6 0m2 2 1-1a4 4 0 1 1 6 6l-4 4a4 4 0 0 1-6 0',
} as const

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export function Chips({ items }: { items: string[] }) {
  return <ul className="chips">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function Pending({ items }: { items?: string[] }) {
  if (!import.meta.env.DEV || !items?.length) return null
  return <ul className="pending">{items.map(item => <li key={item}>{content.ui.development} {item}</li>)}</ul>
}

export function SectionTitle({ section }: { section: keyof typeof content.sections }) {
  const { title, label } = content.sections[section]
  return <header className="section-heading"><p className="eyebrow">{label}</p><h2 id={`${section}-title`}>{title}<span aria-hidden="true">.</span></h2></header>
}

export function SceneBoundary({ id }: { id: SceneId }) {
  const scene = SCENE_BY_ID[id]
  return <>
    <div className="scene-hairline" aria-hidden="true" />
    <span className="scene-badge" aria-hidden="true">{scene.label}</span>
  </>
}

export function pointAt(event: PointerEvent<HTMLElement>, strength = 1) {
  if (!finePointer() || reducedMotion()) return
  const target = event.currentTarget
  const bounds = target.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  target.style.setProperty('--px', String(x * strength))
  target.style.setProperty('--py', String(y * strength))
}

export function resetPoint(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--px')
  event.currentTarget.style.removeProperty('--py')
}

export function MagneticLink(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint} />
}
