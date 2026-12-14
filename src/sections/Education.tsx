import type { CSSProperties } from 'react'
import { content } from '../data/content'
import { SectionTitle } from '../ui/Primitives'

export function Education() {
  return <section id="education" className="education" aria-labelledby="education-title">
    <div className="wrap section-pad">
      <div className="education-heading" data-mobile-reveal><SectionTitle section="education" /></div>
      <div className="education-stack">
        {[...content.education].reverse().map((item, index) => <article key={item.institution} data-mobile-reveal className="education-card" style={{ '--order': index } as CSSProperties}>
          <span className="education-year" aria-hidden="true">{item.year}</span>
          <p className="eyebrow">{item.dates}</p><h3>{item.institution}</h3><p className="education-degree">{item.degree}</p><p>{item.highlight}</p>
        </article>)}
      </div>
    </div>
  </section>
}
