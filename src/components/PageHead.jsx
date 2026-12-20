/**
 * Standalone page header. Section pages open with a large title and a short
 * lede so they read as their own page rather than a jumped-to fragment.
 */
export default function PageHead({ eyebrow, title, lede, actions }) {
  return (
    <header className="page-head wrap">
      <div className="page-head__copy" data-reveal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="page-head__title">{title}</h1>
        {lede && <p className="page-head__lede">{lede}</p>}
        {actions && <div className="page-head__actions">{actions}</div>}
      </div>
    </header>
  );
}
