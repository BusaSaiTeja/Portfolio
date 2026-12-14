import type { CSSProperties, MouseEvent } from 'react'
import { content, type Project } from '../data/content'
import { Icon, pointAt, resetPoint } from '../ui/Primitives'

export type DeskDevice = 'phone' | 'laptop' | 'notebook'
const labels = content.sections.projects

const glyphPaths: Record<Project['media']['glyph'], string> = {
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v5l4 2',
  notes: 'M6 3h10l3 3v15H5V3h1m9 0v5h4M8 11h8m-8 4h8m-8 3h5',
  signal: 'M9 2h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm3 18v3m0-17h.01M12 11h.01M12 16h.01',
  search: 'M15.5 15.5 21 21m-4-10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  records: 'M3 5h18v14H3V5Zm0 5h18m-12 0v9m6-9v9',
  plus: 'M12 4v16M4 12h16',
}

export function ProjectGlyph({ project }: { project: Project }) {
  const { glyph, icon } = project.media
  return <span className={`desk-glyph glyph-${glyph}`} aria-hidden="true">
    {icon ? <img src={`${import.meta.env.BASE_URL}${icon}`} alt="" width="28" height="28" /> : <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={glyphPaths[glyph]} /></svg>}
  </span>
}

const devices = [
  { id: 'laptop', title: labels.laptop, platform: 'web' },
  { id: 'phone', title: labels.phone, platform: 'mobile' },
  { id: 'notebook', title: labels.notebook, platform: 'other' },
] as const

function caption(platform: Project['platform']) {
  const entries = content.projects.filter(project => project.platform === platform)
  const slots = entries.filter(project => project.placeholder).length
  const total = entries.length - slots
  return `${total} ${total === 1 ? labels.single : labels.count}${slots ? ` · ${slots} ${slots === 1 ? labels.singleSlot : labels.slots}` : ''}`
}

export function DeskIllustration({ open }: { open: (device: DeskDevice, event: MouseEvent<HTMLButtonElement>) => void }) {
  return <div className="desk-stage" onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint}>
    <div className="desk-surface" aria-hidden="true" />
    <div className="desk-lamp" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="desk-coffee" aria-hidden="true"><i /><i /><i /><i /></div>
    {devices.map(({ id, title, platform }, index) => <button type="button" key={id} className={`desk-object desk-${id}`} data-desk-device={id} data-cursor="open" aria-haspopup="dialog" onClick={event => open(id, event)} style={{ '--desk-index': index } as CSSProperties}>
      <span className="desk-body" aria-hidden="true">
        <span className="desk-screen">
          {id === 'laptop' && <span className="desk-screen-ui"><i /><i /><i /><b /><b /><b /><b /><em /><em /><em /></span>}
          {id === 'phone' && <span className="desk-screen-ui"><i /><i /><i /><i /><i /><i /></span>}
          {id === 'notebook' && <span className="desk-notes"><i /><i /><i /><i /><i /></span>}
        </span>
        <span className="desk-hardware" />
      </span>
      <span className="desk-caption"><span><b>{title}</b><span>{caption(platform)}</span></span><Icon name="upRight" size={16} /></span>
    </button>)}
  </div>
}
