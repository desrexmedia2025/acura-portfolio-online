import { useEffect, useState } from 'react';

const initialsOf = (title = '') =>
  title
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase() || 'AS';

/**
 * Renders project media with a designed fallback. Uploaded images are stored
 * as data URLs, hotlinked ones can fail — neither should ever show a broken icon.
 */
export default function ProjectImage({ project, className = '', priority = false }) {
  const [failed, setFailed] = useState(false);
  const src = project.imageUrl;

  // A new image on the same mounted card should get a fresh chance.
  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div className={`img-fallback ${className}`} aria-label={project.title} role="img">
        <span className="img-fallback__mark">{initialsOf(project.title)}</span>
        <span className="img-fallback__meta">{project.scope || project.category}</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={`${project.title} — ${project.scope || project.category} by Acurastudio`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
