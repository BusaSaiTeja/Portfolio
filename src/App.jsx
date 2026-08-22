import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { ToastProvider } from './context/ToastContext';
import { useScrollSpy } from './hooks/useScrollSpy';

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

export function App() {
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }, []);

  return (
    <ToastProvider>
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <GitHubRepos />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </ToastProvider>
  );
}

export default App;
