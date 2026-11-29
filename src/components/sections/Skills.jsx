import React, { useState, useMemo, useEffect } from 'react';
import AOS from 'aos';
import { skillsMatrixData, skillFilterGroups } from '../../data/portfolioData';
import { SkillDomainCard } from '../ui/SkillDomainCard';

export function Skills() {
  const [activeGroup, setActiveGroup] = useState('all');

  const visibleDomains = useMemo(() => {
    if (activeGroup === 'all') return skillsMatrixData;
    return skillsMatrixData.filter((d) => d.group === activeGroup);
  }, [activeGroup]);

  useEffect(() => {
    AOS.refresh();
  }, [activeGroup]);

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">03 / Capabilities</span>
            <h2 className="section-title">Technical Matrix</h2>
          </div>
          <p className="section-subtitle">
            Tools and technologies grouped by engineering domain and active production usage.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter skills by engineering domain">
          {skillFilterGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.id}
              className={`filter-pill ${activeGroup === group.id ? 'active' : ''}`}
              onClick={() => setActiveGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="skills-matrix-grid">
          {visibleDomains.map((domain, index) => (
            <SkillDomainCard key={domain.domain} domain={domain} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
