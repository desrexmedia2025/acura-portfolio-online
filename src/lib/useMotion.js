import { useEffect } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Publishes reading progress (0 → 1) as the `--scroll` custom property on
 * <html>, which the topbar hairline scales with. rAF-throttled so it costs
 * nothing on scroll.
 */
export function useScrollProgress() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const value = max > 0 ? window.scrollY / max : 0;
      doc.style.setProperty('--scroll', String(Math.min(1, Math.max(0, value))));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}

/**
 * Scroll-linked parallax. Any element with `data-parallax="0.12"` is offset by
 * that fraction of its distance from the viewport centre, so hero media and
 * background glows drift at a different rate to the page.
 *
 * Kept deliberately small — a few pixels — so it reads as depth, not motion
 * sickness. Skipped entirely under reduced motion.
 */
export function useParallax() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let nodes = [];
    let frame = 0;

    const collect = () => {
      nodes = Array.from(document.querySelectorAll('[data-parallax]'));
    };

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        // Skip anything far outside the viewport.
        if (rect.bottom < -vh || rect.top > vh * 2) continue;

        const strength = Number(node.dataset.parallax) || 0.1;
        const centre = rect.top + rect.height / 2;
        const offset = (centre - vh / 2) * -strength;

        // Clamp so nothing drifts absurdly far on very tall pages.
        const clamped = Math.max(-70, Math.min(70, offset));
        node.style.setProperty('--parallax', `${clamped.toFixed(2)}px`);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    collect();
    measure();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Re-collect when a route renders new content.
    const observer = new MutationObserver(() => {
      collect();
      onScroll();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
