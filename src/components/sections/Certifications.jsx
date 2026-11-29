import React from 'react';
import { certificationsData, achievementsData } from '../../data/portfolioData';
import { CertCard, AchievementCard } from '../ui/CertCard';

export function Certifications() {
  return (
    <section id="certifications" className="certifications-achievements">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">06 / Credentials</span>
            <h2 className="section-title">Certifications &amp; Honors</h2>
          </div>
          <p className="section-subtitle">
            Verified credentials from IIT NPTEL &amp; Infosys Springboard alongside competitive hackathon finishes.
          </p>
        </div>

        <div className="cert-achieve-grid">
          <div className="cert-list">
            {certificationsData.map((cert, index) => (
              <CertCard key={`${cert.title}-${cert.issuer}`} cert={cert} index={index} />
            ))}
          </div>

          <div className="achievements-list">
            {achievementsData.map((achievement, index) => (
              <AchievementCard
                key={achievement.title}
                achievement={achievement}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
