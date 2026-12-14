import { content } from '../data/content'
import { Pending, SectionTitle, pointAt, resetPoint } from '../ui/Primitives'

export function Certifications() {
  return <section id="certifications" className="certifications" aria-labelledby="certifications-title">
    <div className="wrap section-pad">
      <div data-mobile-reveal><SectionTitle section="certifications" /></div>
      <div className="ticket-row">
        {content.certifications.map(ticket => <article className="ticket" key={ticket.title} data-mobile-reveal>
          <div className="ticket-body" onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint}>
            <p className="eyebrow">{ticket.issuer}</p><h3>{ticket.title}</h3><div><strong>{ticket.score}</strong>{ticket.distinction && <span>{ticket.distinction}</span>}</div>
          </div>
        </article>)}
      </div>
      <Pending items={content.certificationPending} />
      <div className="achievements" data-mobile-reveal>
        <h3 className="eyebrow">{content.sections.certifications.achievements}</h3>
        {content.achievements.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.outcome}</span></div>)}
      </div>
    </div>
  </section>
}
