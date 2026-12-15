import type { CSSProperties } from 'react'
import { content } from '../data/content'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { SceneBoundary, SectionTitle } from '../ui/Primitives'

export function Education() {
  const scene = SCENE_BY_ID.education
  return <section id="education" className="education" data-scene="education" data-handoff={scene.handoff} data-sticky-scene="true" aria-label={scene.ariaLabel} aria-labelledby="education-title">
    <SceneBoundary id="education" />
    <div className="wrap section-pad">
      <div className="education-heading" data-scene-block><SectionTitle section="education" /></div>
      <div className="education-stack" data-scene-block>
        {[...content.education].reverse().map((item, index) => <article key={item.institution} className="education-card" style={{ '--order': index } as CSSProperties}>
          <span className="education-year" aria-hidden="true">{item.year}</span>
          <p className="eyebrow">{item.dates}</p><h3>{item.institution}</h3><p className="education-degree">{item.degree}</p><p>{item.highlight}</p>
        </article>)}
      </div>
    </div>
  </section>
}
