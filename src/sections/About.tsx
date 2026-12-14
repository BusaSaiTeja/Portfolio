import { content } from '../data/content'
import { SectionTitle } from '../ui/Primitives'

const { profile } = content
const highlights = profile.bioHighlights.map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const bioParts = highlights.length ? profile.bio.split(new RegExp(`\\b(${highlights.join('|')})\\b`, 'g')) : [profile.bio]

export function About() {
  const facts = [profile.location, profile.roleLine, profile.degree]
  return <section id="about" className="about" aria-labelledby="about-title">
    <div className="about-scene wrap">
      <div>
        <SectionTitle section="about" />
        <dl>{content.sections.about.facts.map((fact, i) => <div key={fact}><dt>{fact}</dt><dd>{facts[i]}</dd></div>)}</dl>
      </div>
      <p className="about-bio">{bioParts.map((part, i) => i % 2 === 1 ? <span key={i}>{part}</span> : part)}</p>
    </div>
  </section>
}
