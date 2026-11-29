import React, { useState, useEffect, useMemo, useRef } from 'react';
import { personalInfo, projectsData } from '../../data/portfolioData';

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenResume,
  onOpenProject,
  onCopyEmail
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        group: 'Navigation',
        id: 'nav-home',
        label: 'Go to Overview',
        hint: '#home',
        icon: 'fas fa-terminal',
        run: () => onNavigate('home')
      },
      {
        group: 'Navigation',
        id: 'nav-exp',
        label: 'Go to Experience (Nalsoft)',
        hint: '#experience',
        icon: 'fas fa-briefcase',
        run: () => onNavigate('experience')
      },
      {
        group: 'Navigation',
        id: 'nav-projects',
        label: 'Go to Featured Projects',
        hint: '#projects',
        icon: 'fas fa-layer-group',
        run: () => onNavigate('projects')
      },
      {
        group: 'Navigation',
        id: 'nav-skills',
        label: 'Go to Technical Capabilities',
        hint: '#skills',
        icon: 'fas fa-microchip',
        run: () => onNavigate('skills')
      },
      {
        group: 'Navigation',
        id: 'nav-about',
        label: 'Go to Education & Profile',
        hint: '#about',
        icon: 'fas fa-graduation-cap',
        run: () => onNavigate('about')
      },
      {
        group: 'Navigation',
        id: 'nav-github',
        label: 'Go to GitHub Repositories',
        hint: '#github-projects',
        icon: 'fab fa-github',
        run: () => onNavigate('github-projects')
      },
      {
        group: 'Navigation',
        id: 'nav-certs',
        label: 'Go to Credentials & Honors',
        hint: '#certifications',
        icon: 'fas fa-award',
        run: () => onNavigate('certifications')
      },
      {
        group: 'Navigation',
        id: 'nav-contact',
        label: 'Go to Contact',
        hint: '#contact',
        icon: 'fas fa-paper-plane',
        run: () => onNavigate('contact')
      },
      ...projectsData.map((project) => ({
        group: 'Case Studies',
        id: `project-${project.id}`,
        label: `Inspect: ${project.title}`,
        hint: project.category,
        icon: project.bannerIcon,
        run: () => onOpenProject(project)
      })),
      {
        group: 'Actions',
        id: 'action-resume',
        label: 'Open Printable Resume / CV',
        hint: 'PDF Ready',
        icon: 'fas fa-file-lines',
        run: () => onOpenResume()
      },
      {
        group: 'Actions',
        id: 'action-copy-email',
        label: `Copy Email (${personalInfo.email})`,
        hint: 'Clipboard',
        icon: 'fas fa-copy',
        run: () => onCopyEmail()
      },
      {
        group: 'External',
        id: 'ext-github',
        label: 'Open GitHub Profile',
        hint: 'github.com/BusaSaiTeja',
        icon: 'fab fa-github',
        run: () => window.open(personalInfo.github, '_blank', 'noopener,noreferrer')
      },
      {
        group: 'External',
        id: 'ext-linkedin',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/busa-saiteja',
        icon: 'fab fa-linkedin-in',
        run: () => window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer')
      }
    ],
    [onNavigate, onOpenResume, onOpenProject, onCopyEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <i className="fas fa-magnifying-glass cmd-search-icon" aria-hidden="true"></i>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command, section, or project..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search portfolio commands"
          />
          <kbd className="kbd-chip">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === selectedIndex}
                className={`cmd-item ${idx === selectedIndex ? 'active' : ''}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span className="cmd-item-left">
                  <i className={item.icon} aria-hidden="true"></i>
                  <span className="cmd-item-label">{item.label}</span>
                </span>
                <span className="cmd-item-meta">
                  <span className="cmd-group-tag">{item.group}</span>
                  <span className="cmd-hint">{item.hint}</span>
                </span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd className="kbd-chip">↑</kbd> <kbd className="kbd-chip">↓</kbd> Navigate
          </span>
          <span>
            <kbd className="kbd-chip">↵</kbd> Execute
          </span>
          <span>
            <kbd className="kbd-chip">ESC</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
