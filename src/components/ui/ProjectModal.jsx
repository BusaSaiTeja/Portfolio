import React, { useEffect } from 'react';

export function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handlePrimaryClick = (e) => {
    if (!project.primaryLink.external && project.primaryLink.href.startsWith('#')) {
      e.preventDefault();
      const targetId = project.primaryLink.href.slice(1);
      onClose();
      onNavigate(targetId);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel case-study-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-eyebrow">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="modal-body">
          <p className="case-lead">{project.description}</p>

          {project.architectureFlow && (
            <div className="case-section">
              <h4 className="case-section-label">System Architecture</h4>
              <div className="arch-flow">
                {project.architectureFlow.map((node, idx) => (
                  <React.Fragment key={node.label}>
                    <div className="arch-node">
                      <div className="arch-node-icon">
                        <i className={node.icon} aria-hidden="true"></i>
                      </div>
                      <div>
                        <div className="arch-node-title">{node.label}</div>
                        <div className="arch-node-sub">{node.sub}</div>
                      </div>
                    </div>
                    {idx < project.architectureFlow.length - 1 && (
                      <div className="arch-connector" aria-hidden="true">
                        <i className="fas fa-arrow-right"></i>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          <div className="case-two-col">
            <div className="case-box">
              <h4 className="case-section-label">Problem Context</h4>
              <p>{project.problem}</p>
            </div>
            <div className="case-box">
              <h4 className="case-section-label">Engineering Solution</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="case-section">
            <h4 className="case-section-label">Key Implemented Capabilities</h4>
            <ul className="case-features-grid">
              {project.features.map((feat) => (
                <li key={feat.label} className="case-feature-item">
                  <strong>{feat.label}</strong>
                  <span>{feat.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="case-section">
            <h4 className="case-section-label">Technology Stack</h4>
            <div className="tech-pill-row">
              {project.techTags.map((tag) => (
                <span key={tag.name} className={`tech-pill ${tag.highlight || ''}`}>
                  {tag.icon && <i className={tag.icon} aria-hidden="true"></i>}
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
          <a
            href={project.primaryLink.href}
            target={project.primaryLink.external ? '_blank' : '_self'}
            rel={project.primaryLink.external ? 'noopener noreferrer' : undefined}
            className="btn btn-primary btn-sm"
            onClick={handlePrimaryClick}
          >
            <i className={project.primaryLink.icon} aria-hidden="true"></i>
            <span>{project.primaryLink.label}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
