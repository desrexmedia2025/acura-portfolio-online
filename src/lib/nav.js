/**
 * Primary navigation. Each entry is a real page with its own URL, so the
 * links behave like a normal multi-page site while staying client-side.
 *
 * `home: true` marks the landing page, which also hosts the portfolio grid.
 */
export const NAV_LINKS = [
  { to: '/', label: 'Home', home: true },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
];

/** Scroll to the top on every route change, unless the URL targets an anchor. */
export function scrollToTarget(hash) {
  if (hash) {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

export function whatsappLink(contact) {
  return contact?.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`
    : '/contact';
}
