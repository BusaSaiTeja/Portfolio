import React, { useState, useEffect, useRef } from 'react';

const navItems = [
  { id: 'home', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
];

export function Navbar({ activeSection, onNavigate, onOpenCommandPalette, onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar" ref={navRef}>
      <nav
        className={`nav-container ${scrolled ? 'is-scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="nav-logo">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="Saiteja Busa Home"
          >
            <span className="logo-mark">SB</span>
            <span className="logo-sep" aria-hidden="true">/</span>
            <span className="logo-domain">dev</span>
          </a>
        </div>

        <ul id="primary-nav-menu" className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li className="nav-mobile-only">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ width: '100%' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
            >
              <i className="fas fa-file-lines" aria-hidden="true"></i>
              <span>Resume / CV</span>
            </button>
          </li>
        </ul>

        <div className="nav-cta-group">
          <button
            type="button"
            className="btn-cmd-trigger"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <i className="fas fa-terminal" aria-hidden="true"></i>
            <span className="cmd-trigger-text">Quick Jump</span>
            <kbd className="kbd-chip">⌘K</kbd>
          </button>

          <button
            type="button"
            className="btn-nav-resume"
            onClick={onOpenResume}
          >
            <i className="fas fa-file-lines" aria-hidden="true"></i>
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="btn-nav-hire"
          >
            Hire Me
          </a>

          <button
            type="button"
            className={`hamburger ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-nav-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
