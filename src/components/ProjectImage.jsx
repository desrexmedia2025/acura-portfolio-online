import { useState } from 'react';

const initialsOf = (title) =>
  title
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

/**
 * Project imagery is hosted on the studio's own server. If it cannot be
 * reached (offline preview, hotlink protection, moved file) we render a
 * designed placeholder instead of a broken image.
 */
export default function ProjectImage({ project, className = '', priority = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`img-fallback ${className}`} aria-hidden="true">
        <span className="img-fallback__mark">{initialsOf(project.title)}</span>
        <span className="img-fallback__meta">{project.scope}</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={project.imageUrl}
      alt={`${project.title} — ${project.categoryLabel} project by Fripal Solutions`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
