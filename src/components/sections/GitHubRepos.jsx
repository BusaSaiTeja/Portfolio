import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import { useGitHubRepos } from '../../hooks/useGitHubRepos';

const languageColors = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#2b7489',
  Dart: '#00B4AB',
  Flutter: '#02569B',
  'PL/SQL': '#e34c26',
  SQL: '#e38c00',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#563d7c'
};

export function GitHubRepos() {
  const { repos } = useGitHubRepos('BusaSaiTeja');

  return (
    <section id="github-projects" className="github-section">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            GitHub <span className="cyan-text">Repositories</span>
          </h2>
          <p className="section-subtitle">
            Live repository stream fetched directly from my GitHub profile.
          </p>
        </div>

        <div className="github-grid">
          {repos.map((repo, index) => {
            const langColor = languageColors[repo.language] || '#6366f1';
            return (
              <div
                key={repo.name}
                className="github-project-card"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100 + 100}
              >
                <div className="github-project-header">
                  <i className="fas fa-code-branch github-project-icon"></i>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-project-title"
                  >
                    {repo.name}
                  </a>
                </div>
                <p className="github-project-description">
                  {repo.description ||
                    'Production-grade software application with modular architecture and clean documentation.'}
                </p>
                <div className="github-project-meta">
                  {repo.language && (
                    <span>
                      <span
                        className="github-project-language"
                        style={{ backgroundColor: langColor }}
                      ></span>
                      {repo.language}
                    </span>
                  )}
                  <span>
                    <i className="fas fa-star"></i>
                    {repo.stargazers_count || 0}
                  </span>
                  <span>
                    <i className="fas fa-code-fork"></i>
                    {repo.forks_count || 0}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }} data-aos="fade-up">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cyan"
          >
            <i className="fab fa-github"></i>
            <span>Visit My GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}
