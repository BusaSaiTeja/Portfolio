import React from 'react';
import { personalInfo } from '../../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <a href="#home">
              <span className="gradient-text">{personalInfo.handle}</span>
              <span style={{ color: 'var(--cyan)' }}>.dev</span>
            </a>
          </div>
          <div className="footer-copy">
            <p>&copy; {new Date().getFullYear()} {personalInfo.name}. Engineered with Clean Architecture & Passion.</p>
          </div>
          <div className="hero-card-socials">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
