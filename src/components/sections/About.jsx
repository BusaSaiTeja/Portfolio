import React from 'react';
import { personalInfo, educationData } from '../../data/portfolioData';
import { EducationCard } from '../ui/EducationCard';

export function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            Education & <span className="cyan-text">Profile</span>
          </h2>
          <p className="section-subtitle">
            Academic excellence paired with practical industry problem-solving.
          </p>
        </div>

        <div className="about-grid">
          {/* Left: Bio & Highlights */}
          <div className="about-bio-card" data-aos="fade-right">
            <div>
              {personalInfo.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights-grid">
              {personalInfo.aboutHighlights.map((item, i) => (
                <div key={i} className="highlight-box">
                  <i className={item.icon}></i>
                  <h4>{item.title}</h4>
                  <span>{item.subtitle}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education Timeline */}
          <div className="education-timeline" data-aos="fade-left">
            {educationData.map((edu, i) => (
              <EducationCard key={i} edu={edu} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
