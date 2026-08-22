import React from 'react';

export function ProjectCard({ project, index }) {
  return (
    <div className="project-card" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
      <div className={`project-card-banner ${project.bannerClass}`}>
        <i className={`${project.bannerIcon} project-banner-icon`}></i>
        <span className="project-category-badge">{project.category}</span>
      </div>
      <div className="project-body">
        <div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
          <ul className="project-features-list">
            {project.features.map((feature, i) => (
              <li key={i}>
                <strong>{feature.label}:</strong> {feature.desc}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="project-tech-tags">
            {project.techTags.map((tag, i) => (
              <span key={i} className={`tech-pill ${tag.highlight || ''}`}>
                {tag.icon && <i className={tag.icon}></i>}
                {tag.name}
              </span>
            ))}
          </div>
          <div className="project-links">
            <a
              href={project.primaryLink.href}
              target={project.primaryLink.external ? '_blank' : '_self'}
              rel={project.primaryLink.external ? 'noopener noreferrer' : ''}
              className="btn-project btn-project-primary"
            >
              <i className={project.primaryLink.icon}></i> {project.primaryLink.label}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
