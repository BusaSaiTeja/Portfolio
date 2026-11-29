import React from 'react';

export function SkillDomainCard({ domain }) {
  return (
    <article className="skill-domain-card animate-enter">
      <div className="skill-domain-header">
        <div className="skill-domain-icon" aria-hidden="true">
          <i className={domain.icon}></i>
        </div>
        <div>
          <h3>{domain.domain}</h3>
          <span>{domain.subtitle}</span>
        </div>
      </div>

      <div className="skill-tags-wrapper">
        {domain.skills.map((skill) => (
          <span
            key={skill.name}
            className={`skill-tag-pill ${
              skill.tier === 'cyan'
                ? 'tier-cyan'
                : skill.tier === 'amber'
                ? 'tier-amber'
                : ''
            }`}
          >
            {skill.icon && <i className={skill.icon} aria-hidden="true"></i>}
            {skill.name}
          </span>
        ))}
      </div>
    </article>
  );
}
