import React from 'react';
import { skillsMatrixData } from '../../data/portfolioData';
import { SkillDomainCard } from '../ui/SkillDomainCard';

export function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills Matrix</span>
          </h2>
          <p className="section-subtitle">
            Proficiencies categorized by engineering domain and production experience.
          </p>
        </div>

        <div className="skills-matrix-grid">
          {skillsMatrixData.map((domain, index) => (
            <SkillDomainCard key={domain.domain} domain={domain} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
