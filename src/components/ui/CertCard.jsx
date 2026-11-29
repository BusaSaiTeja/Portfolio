import React from 'react';

export function CertCard({ cert, index }) {
  return (
    <article className="cert-card" data-aos="fade-up" data-aos-delay={index * 60}>
      <div className="cert-top">
        <div className="cert-icon-wrap" aria-hidden="true">
          <i className={cert.icon}></i>
        </div>
        <span className="cert-score-badge">{cert.scoreBadge}</span>
      </div>
      <h3>{cert.title}</h3>
      <p className="cert-issuer">{cert.issuer}</p>
      <p className="cert-desc">{cert.description}</p>
    </article>
  );
}

export function AchievementCard({ achievement, index }) {
  return (
    <article className="achievement-card" data-aos="fade-up" data-aos-delay={index * 80}>
      <div className="achievement-icon-wrap" aria-hidden="true">
        <i className={achievement.icon}></i>
      </div>
      <div className="achievement-details">
        <div className="achievement-head">
          <h4>{achievement.title}</h4>
          {achievement.rank && <span className="achievement-rank">{achievement.rank}</span>}
        </div>
        <p>{achievement.description}</p>
      </div>
    </article>
  );
}
