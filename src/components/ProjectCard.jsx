import ProjectImage from './ProjectImage';
import { categoryLabel, useSite } from '../lib/SiteContext';

export default function ProjectCard({ project, onOpen, index = 0 }) {
  const { categories } = useSite();
  return (
    <article className={`card ${project.featured ? 'card--featured' : ''}`} data-reveal>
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
          {project.featured && <span className="card__badge">Featured</span>}
        </span>
        <span className="card__meta">
          <span className="card__cat">{categoryLabel(project.category, categories)}</span>
          <span className="card__num">{String(index + 1).padStart(2, '0')}</span>
        </span>
        <span className="card__title">{project.title}</span>
        <span className="card__scope">{project.scope}</span>
      </button>
    </article>
  );
}
