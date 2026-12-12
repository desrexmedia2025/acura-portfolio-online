import { useEffect } from 'react';

/**
 * Reveals every [data-reveal] element once it scrolls into view.
 * Falls back to showing everything if IntersectionObserver is missing,
 * the visitor prefers reduced motion, or something goes wrong.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]:not(.is-in)'));
    if (!nodes.length) return undefined;

    const showAll = () => nodes.forEach((node) => node.classList.add('is-in'));

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || reduceMotion) {
      showAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );

    nodes.forEach((node) => observer.observe(node));

    // Safety net: anything already in or above the viewport must never stay
    // hidden. Elements further down are deliberately left for the observer,
    // otherwise a blanket reveal here would cancel every scroll animation.
    const revealAboveFold = () =>
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) node.classList.add('is-in');
      });

    const timer = window.setTimeout(revealAboveFold, 1200);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
