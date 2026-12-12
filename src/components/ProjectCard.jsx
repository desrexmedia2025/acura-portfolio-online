import ProjectImage from './ProjectImage';

export default function ProjectCard({ project, onOpen, featured = false }) {
  return (
    <article className={`card ${featured ? 'card--featured' : ''}`} data-reveal>
      <button
        type="button"
        className="card__button"
        onClick={() => onOpen(project.id)}
        aria-label={`Open project: ${project.title}`}
      >
        <span className="card__frame">
          <ProjectImage project={project} className="card__img" />
          <span className="card__overlay" aria-hidden="true">
            <span className="card__view">View project</span>
          </span>
        </span>
        <span className="card__meta">
          <span className="card__cat">{project.categoryLabel}</span>
          <span className="card__num">{String(project.index).padStart(2, '0')}</span>
        </span>
        <span className="card__title">{project.title}</span>
        <span className="card__scope">{project.scope}</span>
      </button>
    </article>
  );
}
