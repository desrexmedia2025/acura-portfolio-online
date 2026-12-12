/**
 * Renders a CTA from CMS content without ever letting the label and the
 * destination disagree: the href decides the element, the label always comes
 * from the same object.
 *
 * - `#anchor`      → in-page anchor on the current page
 * - `/path`        → client-side route
 * - `http…`/`mailto:`/`tel:` → external link
 */
import { Link } from 'react-router-dom';

export default function CtaLink({ cta, className, fallbackLabel, fallbackHref, children }) {
  const label = cta?.label || fallbackLabel;
  const href = cta?.href || fallbackHref;

  if (!href) return null;

  const inner = (
    <>
      {children}
      {label}
    </>
  );

  if (href.startsWith('#')) {
    return (
      <a className={className} href={href}>
        {inner}
      </a>
    );
  }

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        className={className}
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link className={className} to={href}>
      {inner}
    </Link>
  );
}
