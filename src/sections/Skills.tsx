import { useState } from 'react'
import { content } from '../data/content'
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

  return <section id="skills" className="skills" aria-labelledby="skills-title">
    <div className="wrap">
      <header className="skills-heading">
        <div><p className="eyebrow">{labels.label}</p><h2 id="skills-title">{labels.title}</h2></div>
        <p>{labels.caption}</p>
      </header>
      <div className="skill-filters" role="group" aria-label={labels.filterLabel}>
        {labels.filters.map(({ id, label }) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
      </div>
      <div className="skills-matrix-grid">
        {domains.map(domain => <article className="skill-domain-card" key={domain.domain}>
          <header className="skill-domain-header">
            <div className="skill-domain-icon"><SkillIcon name={domain.icon} /></div>
            <div><h3>{domain.domain}</h3><p>{domain.subtitle}</p></div>
          </header>
          <ul className="skill-tags-wrapper">{domain.skills.map(skill => <li className="skill-tag-pill" key={skill.name} data-tier={skill.tier}>
            {skill.icon && <SkillIcon name={skill.icon} />}{skill.name}
          </li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>
}
