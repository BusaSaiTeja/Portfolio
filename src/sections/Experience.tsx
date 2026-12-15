import { content } from '../data/content'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { Chips, Pending, SceneBoundary, SectionTitle } from '../ui/Primitives'

export function Experience() {
  const scene = SCENE_BY_ID.experience
  return <section id="experience" className="experience" data-scene="experience" data-handoff={scene.handoff} aria-label={scene.ariaLabel} aria-labelledby="experience-title">
    <SceneBoundary id="experience" />
    <div className="wrap section-pad" data-scene-content>
      <div data-scene-block><SectionTitle section="experience" /></div>
      <div className="work-timeline" data-scene-block>
        <span className="timeline-line" aria-hidden="true" />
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
