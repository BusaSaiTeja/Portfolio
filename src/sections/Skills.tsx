import { useState } from 'react'
import { content } from '../data/content'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { SceneBoundary, SectionTitle } from '../ui/Primitives'
import '../styles/skills.css'

function SkillIcon({ name }: { name: string }) {
  const icon = name.split(' ').at(-1)?.slice(3)
  const id = icon === 'mobile-alt' ? 'mobile-screen-button' : icon
  return <svg aria-hidden="true" focusable="false"><use href={`${import.meta.env.BASE_URL}skills-icons.svg#${id}`} /></svg>
}

export function Skills() {
  const [filter, setFilter] = useState('all')
  const { skills: labels } = content.sections
  const domains = content.domains.filter(domain => filter === 'all' || domain.group === filter)

  const scene = SCENE_BY_ID.skills
  return <section id="skills" className="skills" data-scene="skills" data-handoff={scene.handoff} aria-label={scene.ariaLabel} aria-labelledby="skills-title">
    <SceneBoundary id="skills" />
    <div className="wrap section-pad" data-scene-content>
      <div className="skills-heading" data-scene-block>
        <SectionTitle section="skills" />
        <p className="skills-caption">{labels.caption}</p>
      </div>
      <div className="skills-toolbar" data-scene-block>
        <div className="skill-filters" role="group" aria-label={labels.filterLabel}>
          {labels.filters.map(({ id, label }) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
        </div>
        <div className="skills-legend" aria-hidden="true">
          <span><i data-tier="cyan" />{labels.legend.cyan}</span>
          <span><i data-tier="amber" />{labels.legend.amber}</span>
        </div>
      </div>
      <div className="skills-matrix-grid" data-scene-block>
        {domains.map((domain, index) => <article className="skill-domain-card" key={domain.domain} data-mobile-reveal>
          <header className="skill-domain-header">
            <div className="skill-domain-icon"><SkillIcon name={domain.icon} /></div>
            <div className="skill-domain-meta">
              <div className="skill-domain-top">
                <h3>{domain.domain}</h3>
                <span className="skill-domain-index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <p>{domain.subtitle}</p>
            </div>
          </header>
          <ul className="skill-tags-wrapper">{domain.skills.map(skill => <li className="skill-tag-pill" key={skill.name} data-tier={skill.tier}>
            {skill.icon && <SkillIcon name={skill.icon} />}{skill.name}
          </li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>
}
