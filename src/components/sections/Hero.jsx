import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';
import { StatCounter } from '../ui/StatCounter';
import { useToast } from '../../context/ToastContext';

export function Hero() {
  const typewriterText = useTypewriter(personalInfo.typewriterRoles);
  const { showToast } = useToast();

  const handleResumeClick = (e) => {
    e.preventDefault();
    showToast('Resume will be available for download soon!', 'info');
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const navOffset = 65;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left: Hero Content */}
          <div className="hero-content" data-aos="fade-up">
            <div className="status-badge">
              <span className="status-dot"></span>
              Available for Software Engineering Opportunities
            </div>

            <p className="hero-greeting">{personalInfo.roleGreeting}</p>
            <h1 className="hero-name">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            <div className="hero-role-wrapper">
              <span className="hero-role-prefix">Specialized in</span>
              <span className="hero-role-text">{typewriterText}</span>
            </div>

            <p className="hero-description">
              Application Developer at <span className="hero-company-highlight">{personalInfo.company}</span> with hands-on experience delivering production-ready enterprise applications and cross-platform mobile solutions using <strong className="cyan-text">Flutter</strong>, <strong className="amber-text">Oracle APEX</strong>, <strong>React</strong>, and <strong>PL/SQL</strong>. Strong computer science foundation with a <strong>9.38 CGPA</strong> at Vasavi College of Engineering.
            </p>

            <div className="hero-actions">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="btn btn-primary"
              >
                <span>View Featured Projects</span>
                <i className="fas fa-arrow-right"></i>
              </a>
              <button
                onClick={handleResumeClick}
                className="btn btn-secondary"
              >
                <i className="fas fa-file-lines"></i>
                <span>Resume</span>
              </button>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="btn btn-secondary"
              >
                <i className="fas fa-paper-plane"></i>
                <span>Contact Me</span>
              </a>
            </div>

            {/* Recruiter Metrics */}
            <div className="hero-stats">
              {personalInfo.heroStats.map((stat, i) => (
                <StatCounter
                  key={i}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  color={stat.color}
                />
              ))}
            </div>
          </div>

          {/* Right: Visual Profile Card with Floating Orbits */}
          <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
            <div className="floating-orbit-badge badge-top-left">
              <i className="fas fa-mobile-screen-button"></i>
              <span>Flutter Mobile</span>
            </div>

            <div className="floating-orbit-badge badge-bottom-right">
              <i className="fas fa-database"></i>
              <span>Oracle APEX / PL-SQL</span>
            </div>

            <div className="hero-card-main">
              <div className="hero-avatar-wrapper">
                <div className="hero-avatar-glow"></div>
                <div className="hero-avatar-icon">
                  <i className="fas fa-laptop-code"></i>
                </div>
              </div>

              <h3 className="hero-card-title">{personalInfo.name}</h3>
              <p className="hero-card-subtitle">{personalInfo.title}</p>

              <div className="hero-tags-cloud">
                <span className="tech-pill highlight-flutter">
                  <i className="fas fa-mobile-alt"></i> Flutter
                </span>
                <span className="tech-pill highlight-apex">
                  <i className="fas fa-database"></i> Oracle APEX
                </span>
                <span className="tech-pill">
                  <i className="fab fa-react"></i> React
                </span>
                <span className="tech-pill">
                  <i className="fas fa-server"></i> PL/SQL
                </span>
                <span className="tech-pill">
                  <i className="fab fa-python"></i> Python
                </span>
                <span className="tech-pill">
                  <i className="fab fa-java"></i> Java
                </span>
                <span className="tech-pill">
                  <i className="fas fa-network-wired"></i> REST APIs
                </span>
              </div>

              <div className="hero-card-socials">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="LinkedIn Profile"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="GitHub Profile"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="social-icon-btn"
                  title="Send Email"
                >
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
