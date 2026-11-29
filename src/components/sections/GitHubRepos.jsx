import React, { useState, useMemo, useEffect } from 'react';
import AOS from 'aos';
import { personalInfo } from '../../data/portfolioData';
import { useGitHubRepos } from '../../hooks/useGitHubRepos';

const languageColors = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Dart: '#00B4AB',
  Flutter: '#02569B',
  'PL/SQL': '#e34c26',
  SQL: '#e38c00',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#71717a',
  HTML: '#e34c26',
  CSS: '#563d7c'
};

function formatRelativeDate(isoDate) {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric'
  }).format(date);
}

export function GitHubRepos() {
  const { repos, loading, isLive } = useGitHubRepos('BusaSaiTeja');
  const [selectedLang, setSelectedLang] = useState('All');

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, selectedLang]);

  const languages = useMemo(() => {
    const set = new Set(repos.map((r) => r.language).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (selectedLang === 'All') return repos;
    return repos.filter((r) => r.language === selectedLang);
  }, [repos, selectedLang]);

  return (
    <section id="github-projects" className="github-section">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">05 / Open Source</span>
            <h2 className="section-title">GitHub Repositories</h2>
          </div>
          <div className="github-header-right">
            <p className="section-subtitle">
              Selected repositories and engineering experiments on GitHub.
            </p>
            {!loading && (
              <span className={`api-status-pill ${isLive ? 'is-live' : 'is-fallback'}`}>
                <span className="api-status-dot" aria-hidden="true"></span>
                {isLive ? 'Synced via GitHub API' : 'Featured Snapshot (API offline)'}
              </span>
            )}
          </div>
        </div>

        {!loading && languages.length > 2 && (
          <div className="filter-bar" role="tablist" aria-label="Filter repositories by language">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={selectedLang === lang}
                className={`filter-pill ${selectedLang === lang ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        <div className="github-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="github-project-card skeleton-card" aria-hidden="true">
                  <div className="skeleton-shimmer skeleton-title"></div>
                  <div className="skeleton-shimmer skeleton-line"></div>
                  <div className="skeleton-shimmer skeleton-line short"></div>
                  <div className="skeleton-shimmer skeleton-meta"></div>
                </div>
              ))
            : filteredRepos.map((repo) => {
                const langColor = languageColors[repo.language] || '#22d3ee';
                const updatedLabel = formatRelativeDate(repo.pushed_at || repo.updated_at);

                return (
                  <article
                    key={repo.name}
                    className="github-project-card animate-enter"
                  >
                    <div>
                      <div className="github-project-header">
                        <i className="fas fa-code-branch github-project-icon" aria-hidden="true"></i>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="github-project-title"
                        >
                          {repo.name}
                        </a>
                        <i className="fas fa-arrow-up-right-from-square github-ext-icon" aria-hidden="true"></i>
                      </div>
                      <p className="github-project-description">
                        {repo.description ||
                          'Software engineering project built with modular architecture and clean documentation.'}
                      </p>
                    </div>

                    <div className="github-project-meta">
                      {repo.language && (
                        <span>
                          <span
                            className="github-project-language"
                            style={{ backgroundColor: langColor }}
                            aria-hidden="true"
                          ></span>
                          {repo.language}
                        </span>
                      )}
                      {!repo.isFallback && (
                        <>
                          <span className="tabular-nums" title="Stars">
                            <i className="fas fa-star" aria-hidden="true"></i>
                            {repo.stargazers_count || 0}
                          </span>
                          <span className="tabular-nums" title="Forks">
                            <i className="fas fa-code-fork" aria-hidden="true"></i>
                            {repo.forks_count || 0}
                          </span>
                        </>
                      )}
                      {updatedLabel && (
                        <span className="github-updated">Updated {updatedLabel}</span>
                      )}
                    </div>
                  </article>
                );
              })}
        </div>

        <div className="section-cta-center" data-aos="fade-up">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <i className="fab fa-github" aria-hidden="true"></i>
            <span>View Full GitHub Profile</span>
            <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
