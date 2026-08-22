import React from 'react';

export function CertCard({ cert, index }) {
  return (
    <div className="cert-card" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
      <div className="cert-top">
        <i className={cert.icon}></i>
        <span className="cert-score-badge">{cert.scoreBadge}</span>
      </div>
      <h3>{cert.title}</h3>
      <p className="cert-issuer">{cert.issuer}</p>
      <p className="cert-desc">{cert.description}</p>
    </div>
  );
}

export function AchievementCard({ achievement, index }) {
  return (
    <div className="achievement-card" data-aos="fade-left" data-aos-delay={(index + 1) * 100}>
      <div className="achievement-icon-wrap">
        <i className={achievement.icon}></i>
      </div>
      <div className="achievement-details">
        <h4>{achievement.title}</h4>
        <p>{achievement.description}</p>
      </div>
    </div>
  );
}
