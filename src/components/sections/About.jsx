import React from 'react';
import { personalInfo, educationData } from '../../data/portfolioData';
import { EducationCard } from '../ui/EducationCard';

export function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">04 / Background</span>
            <h2 className="section-title">Education &amp; Profile</h2>
          </div>
          <p className="section-subtitle">
            Academic rigor paired with hands-on enterprise software engineering.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-bio-card" data-aos="fade-up">
            <div className="about-bio-copy">
              {personalInfo.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights-grid">
              {personalInfo.aboutHighlights.map((item) => (
                <div key={item.title} className="highlight-box">
                  <i className={item.icon} aria-hidden="true"></i>
                  <h4>{item.title}</h4>
                  <span>{item.subtitle}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="education-timeline" data-aos="fade-up" data-aos-delay="80">
            {educationData.map((edu) => (
              <EducationCard key={edu.degree} edu={edu} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
