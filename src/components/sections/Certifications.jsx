import React from 'react';
import { certificationsData, achievementsData } from '../../data/portfolioData';
import { CertCard, AchievementCard } from '../ui/CertCard';

export function Certifications() {
  return (
    <section id="certifications" className="certifications-achievements">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            Certifications & <span className="amber-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Verified credentials from premier engineering institutes and hackathon accolades.
          </p>
        </div>

        <div className="cert-achieve-grid">
          {/* Left: Certifications List */}
          <div className="cert-list">
            {certificationsData.map((cert, index) => (
              <CertCard key={cert.title} cert={cert} index={index} />
            ))}
          </div>

          {/* Right: Hackathon Honors */}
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
