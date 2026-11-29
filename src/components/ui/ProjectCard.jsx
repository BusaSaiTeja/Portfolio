import React from 'react';

export function ProjectCard({ project, index, onInspect }) {
  const isFlagship = Boolean(project.featured);

  return (
    <article
      className={`project-card ${isFlagship ? 'project-card-flagship' : ''}`}
      data-aos="fade-up"
      data-aos-delay={index * 70}
    >
      <div className="project-card-top">
        <div className="project-meta-row">
          <span className="project-category-badge">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>

        <div className="project-heading-row">
          <div className="project-icon-box" aria-hidden="true">
            <i className={project.bannerIcon}></i>
          </div>
          <h3 className="project-title">{project.title}</h3>
        </div>

        <p className="project-desc">{project.description}</p>

        {isFlagship && project.architectureFlow && (
          <div className="project-arch-strip" aria-label="System Architecture Flow">
            {project.architectureFlow.map((node, idx) => (
              <React.Fragment key={node.label}>
                <div className="arch-mini-node">
                  <i className={node.icon} aria-hidden="true"></i>
                  <div>
                    <span className="arch-mini-title">{node.label}</span>
                    <span className="arch-mini-sub">{node.sub}</span>
                  </div>
                </div>
                {idx < project.architectureFlow.length - 1 && (
                  <span className="arch-mini-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        <ul className="project-features-list">
          {project.features.map((feature) => (
            <li key={feature.label}>
              <strong>{feature.label}:</strong> {feature.desc}
            </li>
          ))}
        </ul>
      </div>

      <div className="project-card-bottom">
        <div className="project-tech-tags">
          {project.techTags.map((tag) => (
            <span key={tag.name} className={`tech-pill ${tag.highlight || ''}`}>
              {tag.icon && <i className={tag.icon} aria-hidden="true"></i>}
              {tag.name}
            </span>
          ))}
        </div>

        <div className="project-links">
          <button
            type="button"
            className="btn-project btn-project-primary"
            onClick={() => onInspect(project)}
          >
            <i className="fas fa-diagram-project" aria-hidden="true"></i>
            <span>Case Study</span>
          </button>

          <a
            href={project.primaryLink.href}
            target={project.primaryLink.external ? '_blank' : '_self'}
            rel={project.primaryLink.external ? 'noopener noreferrer' : undefined}
            className="btn-project btn-project-secondary"
          >
            <i className={project.primaryLink.icon} aria-hidden="true"></i>
            <span>{project.primaryLink.label}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
