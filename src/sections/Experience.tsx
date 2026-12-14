import { content } from '../data/content'
import { Chips, Pending, SectionTitle } from '../ui/Primitives'

export function Experience() {
  return <section id="experience" className="experience" aria-labelledby="experience-title">
    <div className="wrap section-pad">
      <div data-mobile-reveal><SectionTitle section="experience" /></div>
      <div className="work-timeline">
        <svg className="timeline-line" aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none"><path d="M1 0v100" pathLength="1" /></svg>
        {content.experience.map((job, i) => <article key={`${job.company}-${job.role}`} className="work-entry" tabIndex={0} data-mobile-reveal>
          <i className="work-node" aria-hidden="true" />
          <div className="work-top"><span>{job.dates} · {job.location}</span>{i === 0 && <span className="work-current"><i />{content.sections.experience.current}</span>}</div>
          <h3>{job.company}</h3><p className="work-role">{job.role}</p>
          <ul className="work-points">{job.achievements.map(point => <li key={point}>{point}</li>)}</ul>
          <Chips items={job.stack} />
          <Pending items={job.pending} />
        </article>)}
      </div>
    </div>
  </section>
}
