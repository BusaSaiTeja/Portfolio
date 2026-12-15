import { content } from '../data/content'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { SceneBoundary, SectionTitle } from '../ui/Primitives'

const { profile } = content
const highlights = profile.bioHighlights.map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const bioParts = highlights.length ? profile.bio.split(new RegExp(`\\b(${highlights.join('|')})\\b`, 'g')) : [profile.bio]

interface BioToken {
  text: string
  highlight: boolean
  isSpace: boolean
}

const bioTokens: BioToken[] = bioParts.flatMap((part, partIndex) => {
  const highlight = partIndex % 2 === 1
  return part.split(/(\s+)/).filter(Boolean).map(chunk => ({
    text: chunk,
    highlight,
    isSpace: /^\s+$/.test(chunk),
  }))
})

export function About() {
  const facts = [profile.location, profile.roleLine, profile.degree]
  const scene = SCENE_BY_ID.about
  return <section id="about" className="about" data-scene="about" data-handoff={scene.handoff} aria-label={scene.ariaLabel} aria-labelledby="about-title">
    <SceneBoundary id="about" />
    <div className="about-scene wrap" data-scene-content>
      <div data-scene-block>
        <SectionTitle section="about" />
        <dl>{content.sections.about.facts.map((fact, i) => <div key={fact}><dt>{fact}</dt><dd>{facts[i]}</dd></div>)}</dl>
      </div>
      <p className="about-bio" data-scene-block>
        {bioTokens.map((token, i) => token.isSpace
          ? token.text
          : <span key={i} className="bio-word" data-highlight={token.highlight || undefined}>{token.text}</span>)}
      </p>
    </div>
  </section>
}
