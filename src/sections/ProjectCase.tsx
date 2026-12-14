import { content, type Project } from '../data/content'
import { Chips, Icon } from '../ui/Primitives'
import { ProjectGlyph } from './DeskIllustration'

const labels = content.sections.projects

export function ProjectName({ project }: { project: Project }) {
  return <>{project.placeholder ? `[FILL: ${project.name}]` : project.name}</>
}

export function ProjectCase({ project }: { project: Project }) {
  const { cover, screenshots = [] } = project.media
  const links = [[project.links.store, labels.store], [project.links.live, labels.live], [project.links.github, labels.source], [project.links.results, labels.results]]

  return <article className="desk-case" data-placeholder={Boolean(project.placeholder)}>
    <div className="desk-case-cover">
      {cover ? <figure><img src={`${import.meta.env.BASE_URL}${cover.src}`} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy" decoding="async" />{cover.caption && <figcaption>{cover.caption}</figcaption>}</figure> : <ProjectGlyph project={project} />}
    </div>
    <div className="desk-case-copy">
      <h3><ProjectName project={project} /></h3>
      {project.pitch && <p className="desk-pitch">{project.pitch}</p>}
      {!project.placeholder && <dl className="desk-case-meta">
        <div><dt>{labels.role}</dt><dd>{project.role}</dd></div>
        <div><dt>{labels.problem}</dt><dd>{project.problem}</dd></div>
        <div><dt>{labels.solution}</dt><dd>{project.solution}</dd></div>
        {project.architecture && <div><dt>{labels.architecture}</dt><dd>{project.architecture}</dd></div>}
      </dl>}
      {!!project.stack.length && <Chips items={project.stack} />}
      {!!project.metrics.length && <div className="desk-metrics"><strong>{labels.metrics}</strong><ul>{project.metrics.map(metric => <li key={metric}>{metric}</li>)}</ul></div>}
      {!!screenshots.length && <div className="case-gallery">{screenshots.map(image => <img key={image.src} src={`${import.meta.env.BASE_URL}${image.src}`} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />)}</div>}
      {links.some(([url]) => url) && <div className="case-links">{links.map(([url, label]) => url && <a key={label} className="text-link" href={url} target="_blank" rel="noreferrer">{label}<Icon name="upRight" size={15} /></a>)}</div>}
      {!!project.pending?.length && <ul className="pending">{project.pending.map(item => <li key={item}>[FILL: {item}]</li>)}</ul>}
    </div>
  </article>
}
