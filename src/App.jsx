import React, { useEffect, useState, useCallback } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { ToastProvider, useToast } from './context/ToastContext';
import { useScrollSpy } from './hooks/useScrollSpy';
import { personalInfo } from './data/portfolioData';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';

import { Hero } from './components/sections/Hero';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { About } from './components/sections/About';
import { GitHubRepos } from './components/sections/GitHubRepos';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';

import { CommandPalette } from './components/ui/CommandPalette';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';

const sectionIds = [
  'home',
  'experience',
  'projects',
  'skills',
  'about',
  'github-projects',
  'certifications',
  'contact'
];

function PortfolioShell() {
  const activeSection = useScrollSpy(sectionIds);
  const { showToast } = useToast();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AOS.init({
      duration: 550,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      disable: prefersReducedMotion
    });
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const navigateToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      const navOffset = 72;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard
      .writeText(personalInfo.email)
      .then(() => {
        showToast(`Copied ${personalInfo.email} to clipboard.`, 'success');
      })
      .catch(() => {
        window.location.href = `mailto:${personalInfo.email}`;
      });
  }, [showToast]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCmdOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <Hero
          onNavigate={navigateToSection}
          onOpenResume={() => setResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
          onOpenCommandPalette={() => setCmdOpen(true)}
        />
        <Experience />
        <Projects onInspectProject={setSelectedProject} />
        <Skills />
        <About />
        <GitHubRepos />
        <Certifications />
        <Contact onCopyEmail={handleCopyEmail} />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenCommandPalette={() => setCmdOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ScrollToTop />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={navigateToSection}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export function App() {
  return (
    <ToastProvider>
      <PortfolioShell />
    </ToastProvider>
  );
}

export default App;
