import React, { useEffect } from 'react';
import {
  personalInfo,
  experienceData,
  projectsData,
  skillsMatrixData,
  educationData,
  certificationsData,
  achievementsData
} from '../../data/portfolioData';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="modal-backdrop resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <div className="modal-eyebrow">Executive Summary · ATS Format</div>
            <h3 id="resume-modal-title" className="modal-title">
              {personalInfo.name} — Curriculum Vitae
            </h3>
          </div>
          <div className="resume-header-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={handlePrint}>
              <i className="fas fa-print" aria-hidden="true"></i>
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <i className="fas fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="resume-sheet" id="printable-resume">
          <header className="resume-doc-header">
            <div>
              <h1>{personalInfo.name}</h1>
              <p className="resume-role">{personalInfo.title}</p>
            </div>
            <div className="resume-contact-meta">
              <span>{personalInfo.location}</span>
              <span>{personalInfo.email}</span>
              <span>linkedin.com/in/busa-saiteja</span>
              <span>github.com/BusaSaiTeja</span>
            </div>
          </header>

          <section className="resume-block">
            <h2>Professional Summary</h2>
            <p>{personalInfo.heroSummary}</p>
          </section>

          <section className="resume-block">
            <h2>Experience</h2>
            {experienceData.map((exp) => (
              <div key={exp.company} className="resume-entry">
                <div className="resume-entry-head">
                  <strong>
                    {exp.role} — {exp.company}
                  </strong>
                  <span>
                    {exp.location} · {exp.type}
                  </span>
                </div>
                <ul>
                  {exp.achievements.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Selected Projects</h2>
            {projectsData.map((proj) => (
              <div key={proj.id} className="resume-entry">
                <div className="resume-entry-head">
                  <strong>{proj.title}</strong>
                  <span>{proj.category}</span>
                </div>
                <p className="resume-proj-desc">{proj.description}</p>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Technical Skills</h2>
            <div className="resume-skills-list">
              {skillsMatrixData.map((domain) => (
                <div key={domain.domain} className="resume-skill-row">
                  <strong>{domain.domain}:</strong>{' '}
                  <span>{domain.skills.map((s) => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-block">
            <h2>Education</h2>
            {educationData.map((edu) => (
              <div key={edu.degree} className="resume-entry">
                <div className="resume-entry-head">
                  <strong>{edu.degree}</strong>
                  <span>{edu.year}</span>
                </div>
                <p>
                  {edu.school} — <strong>{edu.score}</strong>
                </p>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Certifications & Achievements</h2>
            <ul className="resume-compact-list">
              {certificationsData.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> ({cert.issuer}) — {cert.scoreBadge}
                </li>
              ))}
              {achievementsData.map((ach) => (
                <li key={ach.title}>
                  <strong>{ach.title}</strong> — {ach.rank}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
