import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';

export function Navbar({ activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  const handleResumeClick = (e) => {
    e.preventDefault();
    showToast('Resume will be available for download soon!', 'info');
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'certifications', label: 'Honors' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="navbar">
      <div
        className="nav-container"
        style={{
          background: scrolled ? 'rgba(10, 15, 26, 0.85)' : 'rgba(15, 22, 36, 0.65)',
          borderColor: scrolled ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.08)',
          boxShadow: scrolled
            ? '0 12px 35px -10px rgba(0, 0, 0, 0.7)'
            : '0 10px 30px -10px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="nav-logo">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>
            <span>SB</span>
            <span className="logo-dot"></span>
          </a>
        </div>

        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => scrollToSection(e, item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-cta-group">
          <button
            className="btn-nav-resume"
            onClick={handleResumeClick}
            title="Resume"
          >
            <i className="fas fa-file-arrow-down"></i>
            <span>Resume</span>
          </button>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="btn-nav-hire"
          >
            Hire Me
          </a>
          <button
            className="hamburger"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
