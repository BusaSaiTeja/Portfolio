import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';
import { StatCounter } from '../ui/StatCounter';

function useLocalISTTime(timezone) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr('IST');
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, [timezone]);

  return timeStr;
}

export function Hero({ onNavigate, onOpenResume, onCopyEmail, onOpenCommandPalette }) {
  const typewriterText = useTypewriter(personalInfo.typewriterRoles);
  const [specTab, setSpecTab] = useState('overview');
  const localTime = useLocalISTTime(personalInfo.timezone);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left: Editorial Hero Content */}
          <div className="hero-content" data-aos="fade-up">
            <div className="status-badge">
              <span className="status-dot" aria-hidden="true"></span>
              <span>{personalInfo.availability}</span>
            </div>

            <p className="hero-greeting">{personalInfo.roleGreeting}</p>
            <h1 className="hero-name">
              {personalInfo.name}
            </h1>

            <div className="hero-role-wrapper">
              <span className="hero-role-prefix">Currently</span>
              <span className="hero-role-text">{typewriterText || '\u00A0'}</span>
            </div>

            <p className="hero-description">{personalInfo.heroSummary}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="btn btn-primary"
              >
                <span>Explore Featured Work</span>
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn btn-secondary"
              >
                <i className="fas fa-file-lines" aria-hidden="true"></i>
                <span>View Resume</span>
              </button>
              <button
                type="button"
                onClick={onCopyEmail}
                className="btn btn-ghost"
              >
                <i className="fas fa-copy" aria-hidden="true"></i>
                <span>Copy Email</span>
              </button>
            </div>

            <div className="hero-stats">
              {personalInfo.heroStats.map((stat) => (
                <StatCounter
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  color={stat.color}
                />
              ))}
            </div>
          </div>

          {/* Right: Interactive Engineering Spec Card */}
          <div className="hero-visual" data-aos="fade-up" data-aos-delay="120">
            <div className="spec-card">
              <div className="spec-card-bar">
                <div className="spec-window-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="spec-filename">engineer.config.ts</span>
                <div className="spec-tabs" role="tablist" aria-label="Profile view mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={specTab === 'overview'}
                    className={`spec-tab-btn ${specTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setSpecTab('overview')}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={specTab === 'code'}
                    className={`spec-tab-btn ${specTab === 'code' ? 'active' : ''}`}
                    onClick={() => setSpecTab('code')}
                  >
                    JSON
                  </button>
                </div>
              </div>

              {specTab === 'overview' ? (
                <div className="spec-body">
                  <div className="spec-identity">
                    <div className="spec-monogram" aria-hidden="true">
                      {personalInfo.initials}
                    </div>
                    <div>
                      <h2 className="spec-name">{personalInfo.name}</h2>
                      <p className="spec-role">{personalInfo.title}</p>
                    </div>
                  </div>

                  <div className="spec-telemetry-grid">
                    <div className="spec-kv">
                      <span className="spec-k">Location</span>
                      <span className="spec-v">Hyderabad, IN</span>
                    </div>
                    <div className="spec-kv">
                      <span className="spec-k">Local Time</span>
                      <span className="spec-v tabular-nums">{localTime} IST</span>
                    </div>
                    <div className="spec-kv">
                      <span className="spec-k">Education</span>
                      <span className="spec-v tabular-nums">9.38 CGPA · CSE</span>
                    </div>
                    <div className="spec-kv">
                      <span className="spec-k">Status</span>
                      <span className="spec-v spec-v-live">Active Engineer</span>
                    </div>
                  </div>

                  <div className="spec-stack-section">
                    <span className="spec-section-label">Production Stack</span>
                    <div className="spec-pills">
                      <span className="tech-pill highlight-cyan">
                        <i className="fas fa-mobile-alt" aria-hidden="true"></i> Flutter
                      </span>
                      <span className="tech-pill highlight-amber">
                        <i className="fas fa-database" aria-hidden="true"></i> Oracle APEX
                      </span>
                      <span className="tech-pill">
                        <i className="fab fa-react" aria-hidden="true"></i> React
                      </span>
                      <span className="tech-pill">
                        <i className="fas fa-server" aria-hidden="true"></i> PL/SQL
                      </span>
                      <span className="tech-pill">
                        <i className="fab fa-python" aria-hidden="true"></i> Python
                      </span>
                      <span className="tech-pill">
                        <i className="fas fa-network-wired" aria-hidden="true"></i> ORDS APIs
                      </span>
                    </div>
                  </div>

                  <div className="spec-footer">
                    <div className="spec-socials">
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn"
                        aria-label="GitHub Profile"
                        title="GitHub"
                      >
                        <i className="fab fa-github" aria-hidden="true"></i>
                      </a>
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn"
                        aria-label="LinkedIn Profile"
                        title="LinkedIn"
                      >
                        <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                      </a>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="social-icon-btn"
                        aria-label="Send Email"
                        title="Email"
                      >
                        <i className="fas fa-envelope" aria-hidden="true"></i>
                      </a>
                    </div>

                    <button
                      type="button"
                      className="spec-cmd-hint"
                      onClick={onOpenCommandPalette}
                    >
                      <span>Navigate</span>
                      <kbd className="kbd-chip">⌘K</kbd>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="spec-code-body">
                  <pre className="spec-code-pre">
                    <code>{`{
  "engineer": "${personalInfo.name}",
  "role": "${personalInfo.title}",
  "location": "Hyderabad, India (IST)",
  "cgpa": 9.38,
  "focus": [
    "Cross-Platform Mobile (Flutter)",
    "Enterprise Portals (Oracle APEX)",
    "Full-Stack Web (React / Flask)"
  ],
  "databases": ["Oracle DB", "PL/SQL", "MySQL", "Firestore"],
  "openToOpportunities": true
}`}</code>
                  </pre>
                  <div className="spec-footer">
                    <span className="spec-json-note">Read-only · Live portfolio config</span>
                    <button
                      type="button"
                      className="spec-cmd-hint"
                      onClick={onOpenCommandPalette}
                    >
                      <span>Quick Jump</span>
                      <kbd className="kbd-chip">⌘K</kbd>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
