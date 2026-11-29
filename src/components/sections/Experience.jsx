import React from 'react';
import { experienceData } from '../../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">01 / Experience</span>
            <h2 className="section-title">Work Experience</h2>
          </div>
          <p className="section-subtitle">
            Production software delivery across cross-platform mobile apps, enterprise Oracle APEX portals, and relational database architecture.
          </p>
        </div>

        <div className="timeline">
          {experienceData.map((exp) => (
            <article key={exp.company} className="timeline-item" data-aos="fade-up">
              <div className="timeline-dot" aria-hidden="true"></div>
              <div className="experience-card">
                <div className="experience-header">
                  <div className="exp-role-company">
                    <h3>{exp.role}</h3>
                    <div className="exp-company">
                      <i className="fas fa-building" aria-hidden="true"></i>
                      <span>{exp.company}</span>
                      <span className="exp-location">· {exp.location}</span>
                    </div>
                  </div>
                  <div className="exp-meta-badge">
                    <span className="exp-badge current">
                      <span className="exp-live-dot" aria-hidden="true"></span>
                      {exp.type}
                    </span>
                  </div>
                </div>

                <p className="exp-description">{exp.summary}</p>

                <div className="exp-impact-grid">
                  {exp.achievements.map((item) => (
                    <div key={item.title} className="exp-impact-card">
                      <span className="exp-impact-domain">{item.domain}</span>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="exp-tech-stack">
                  {exp.techStack.map((tech) => (
                    <span key={tech.name} className={`tech-pill ${tech.highlight || ''}`}>
                      {tech.icon && <i className={tech.icon} aria-hidden="true"></i>}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
