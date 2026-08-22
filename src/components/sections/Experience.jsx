import React from 'react';
import { experienceData } from '../../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Real-world software engineering, enterprise deployments, and cross-platform application delivery.
          </p>
        </div>

        <div className="timeline">
          {experienceData.map((exp, index) => (
            <div key={index} className="timeline-item" data-aos="fade-up">
              <div className="timeline-dot cyan-dot"></div>
              <div className="experience-card">
                <div className="experience-header">
                  <div className="exp-role-company">
                    <h3>{exp.role}</h3>
                    <div className="exp-company">
                      <i className="fas fa-building"></i>
                      <span>{exp.company}</span>
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                        ({exp.location})
                      </span>
                    </div>
                  </div>
                  <div className="exp-meta-badge">
                    <span className="exp-badge current">{exp.type}</span>
                  </div>
                </div>

                <p className="exp-description">{exp.description}</p>

                <ul className="exp-achievements">
                  {exp.achievements.map((item, i) => (
                    <li key={i}>
                      <strong>{item.title}</strong> {item.detail}
                    </li>
                  ))}
                </ul>

                <div className="exp-tech-stack">
                  {exp.techStack.map((tech, i) => (
                    <span key={i} className={`tech-pill ${tech.highlight || ''}`}>
                      {tech.icon && <i className={tech.icon}></i>}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
