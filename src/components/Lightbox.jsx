import { useEffect } from 'react';
import ProjectImage from './ProjectImage';
import { projects } from '../data/projects';

export default function Lightbox({ project, onClose, onPrev, onNext }) {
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
          <span className="lightbox__index">
            {String(project.index).padStart(2, '0')} / {projects.length}
          </span>
          <div className="lightbox__nav">
            <button type="button" onClick={onPrev} aria-label="Previous project">
              ← Prev
            </button>
            <button type="button" onClick={onNext} aria-label="Next project">
              Next →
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
            <span className="eyebrow">{project.categoryLabel}</span>
            <h2>{project.title}</h2>
            <p className="lightbox__blurb">{project.blurb}</p>
            <dl className="lightbox__facts">
              <div>
                <dt>Discipline</dt>
                <dd>{project.scope}</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>Fripal Solutions, Tema</dd>
              </div>
              <div>
                <dt>Delivered</dt>
                <dd>Client project</dd>
              </div>
            </dl>
            <a
              className="btn btn--solid"
              href="https://fripalsolutions.online/contact"
              target="_blank"
              rel="noreferrer noopener"
            >
              Start a project like this
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
