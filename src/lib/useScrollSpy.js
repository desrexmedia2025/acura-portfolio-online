import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view so the navbar can highlight it.
 * Sections are matched by element id; the last one whose top has passed the
 * viewport offset wins, falling back to the first id near the top of the page.
 */
export function useScrollSpy(ids, offset = 140) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!ids.length) return undefined;

    let frame = 0;

    const measure = () => {
      frame = 0;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        // A section owns the header once its top passes the offset and it
        // still extends below it.
        if (top - offset <= 0 && bottom > offset) {
          current = id;
          break;
        }
        if (top - offset <= 0) current = id;
      }

      // At the very bottom of the page, always light up the last section.
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) current = ids[ids.length - 1];

      setActive(current);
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
  }, [ids, offset]);

  return active;
}
