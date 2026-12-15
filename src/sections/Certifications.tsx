import { content } from '../data/content'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { Pending, SceneBoundary, SectionTitle, pointAt, resetPoint } from '../ui/Primitives'

export function Certifications() {
  const scene = SCENE_BY_ID.certifications
  return <section id="certifications" className="certifications" data-scene="certifications" data-handoff={scene.handoff} aria-label={scene.ariaLabel} aria-labelledby="certifications-title">
    <SceneBoundary id="certifications" />
    <div className="scene-parallax-bg" aria-hidden="true" />
    <div className="wrap section-pad" data-scene-content>
      <div data-scene-block><SectionTitle section="certifications" /></div>
      <div className="ticket-row" data-scene-block>
        {content.certifications.map(ticket => <article className="ticket" key={ticket.title}>
          <div className="ticket-body" onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint}>
            <p className="eyebrow">{ticket.issuer}</p><h3>{ticket.title}</h3><div><strong>{ticket.score}</strong>{ticket.distinction && <span>{ticket.distinction}</span>}</div>
          </div>
        </article>)}
      </div>
      <Pending items={content.certificationPending} />
      <div className="achievements" data-scene-block>
        <h3 className="eyebrow">{content.sections.certifications.achievements}</h3>
        {content.achievements.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.outcome}</span></div>)}
      </div>
    </div>
  </section>
}
