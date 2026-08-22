import React from 'react';

export function SkillDomainCard({ domain, index }) {
  return (
    <div className="skill-domain-card" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
      <div>
        <div className="skill-domain-header">
          <div className="skill-domain-icon">
            <i className={domain.icon}></i>
          </div>
          <div>
            <h3>{domain.domain}</h3>
            <span>{domain.subtitle}</span>
          </div>
        </div>
        <div className="skill-tags-wrapper">
          {domain.skills.map((skill, i) => (
            <span
              key={i}
              className={`skill-tag-pill ${
                skill.prominent ? 'prominent' : skill.prominentApex ? 'prominent-apex' : ''
              }`}
            >
              {skill.icon && <i className={skill.icon}></i>}
              {skill.name}
            </span>
          ))}
        </div>
      </div>
      <div className="skill-domain-footer">
        <i className="fas fa-circle-check" style={{ color: 'var(--emerald)' }}></i>
        <span>{domain.footerText}</span>
      </div>
    </div>
  );
}
