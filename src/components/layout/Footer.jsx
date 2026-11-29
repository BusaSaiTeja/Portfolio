import React from 'react';
import { personalInfo } from '../../data/portfolioData';

export function Footer({ onNavigate, onOpenCommandPalette, onOpenResume }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-logo-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <span>{personalInfo.handle}</span>
              <span className="footer-accent">.dev</span>
            </a>
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} {personalInfo.name} · Built with React &amp; Vite
            </p>
          </div>

          <div className="footer-links">
            <button type="button" className="footer-text-btn" onClick={() => onNavigate('projects')}>
              Projects
            </button>
            <button type="button" className="footer-text-btn" onClick={() => onNavigate('experience')}>
              Experience
            </button>
            <button type="button" className="footer-text-btn" onClick={onOpenResume}>
              Resume
            </button>
            <button type="button" className="footer-text-btn" onClick={onOpenCommandPalette}>
              Command Palette <kbd className="kbd-chip">⌘K</kbd>
            </button>
          </div>

          <div className="hero-card-socials">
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
              href={`mailto:${personalInfo.email}`}
              className="social-icon-btn"
              aria-label="Email Saiteja Busa"
              title="Email"
            >
              <i className="fas fa-envelope" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
