import { useEffect } from 'react';
import ProjectImage from './ProjectImage';
import { categoryLabel, useSite } from '../lib/SiteContext';

export default function Lightbox({ project, total, onClose, onPrev, onNext }) {
  const { categories } = useSite();
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onNext, onPrev]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title}>
      <button type="button" className="lightbox__scrim" onClick={onClose} aria-label="Close project" />
      <div className="lightbox__panel">
        <header className="lightbox__bar">
          <span className="lightbox__index">{categoryLabel(project.category, categories)}</span>
          <div className="lightbox__nav">
            <button type="button" onClick={onPrev} aria-label="Previous project">
              ←
            </button>
            <button type="button" onClick={onNext} aria-label="Next project">
              →
            </button>
            <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
              Close ✕
            </button>
          </div>
        </header>

        <div className="lightbox__body">
          <figure className="lightbox__figure">
            <ProjectImage project={project} className="lightbox__img" priority />
          </figure>

          <div className="lightbox__detail">
            <span className="eyebrow">
              {String(project.order ?? '').padStart(2, '0')} / {total}
            </span>
            <h2>{project.title}</h2>
            <p className="lightbox__blurb">{project.blurb}</p>
            <dl className="lightbox__facts">
              <div>
                <dt>Discipline</dt>
                <dd>{project.scope || categoryLabel(project.category, categories)}</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>Acurastudio · Accra</dd>
              </div>
            </dl>
            <a className="btn btn--solid" href="#contact" onClick={onClose}>
              Start a project like this
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
