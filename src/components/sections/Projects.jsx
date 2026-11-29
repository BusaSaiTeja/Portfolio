import React from 'react';
import { projectsData } from '../../data/portfolioData';
import { ProjectCard } from '../ui/ProjectCard';

export function Projects({ onInspectProject }) {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">02 / Featured Work</span>
            <h2 className="section-title">Selected Projects</h2>
          </div>
          <p className="section-subtitle">
            Applications spanning enterprise mobility, campus operations, and civic safety—click any case study to inspect architecture and design trade-offs.
          </p>
        </div>

        <div className="projects-bento">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
