import { DEFAULT_CONTENT } from '../../src/data/seed.js';

/**
 * Content migrations.
 *
 * Stored site copy lives in the `settings` table and always wins over the seed
 * defaults, which means improving a default never reaches a site that has
 * already saved its content once. These steps fill that gap: when the stored
 * version is behind, only the sections whose defaults changed are replaced,
 * and everything the editor has customised elsewhere is left alone.
 *
 * Each entry runs once, in order, and is keyed by the version it upgrades FROM.
 */
const STEPS = [
  {
    from: 1,
    label: 'Ground the home page services in the studio’s real disciplines',
    apply(content) {
      const seed = DEFAULT_CONTENT;
      const next = { ...content };

      // Fripal's telecom offering was seeded by mistake when the home page
      // layout was copied from the reference. Those are not studio services.
      if (Array.isArray(content.everyday?.items)) {
        next.everyday = structuredClone(seed.everyday);
      }

      // "Mobile App Development" is not one of the six disciplines, and the
      // copy is now written from the studio's own capabilities.
      if (Array.isArray(content.coreServices?.items)) {
        next.coreServices = structuredClone(seed.coreServices);
      }

      // The sixth discipline still described Fripal's telecom offering.
      if (Array.isArray(content.services)) {
        const stale = content.services.find(
          (svc) => svc?.title === 'More' || /SMS|AFA registration|source code/i.test(svc?.note || '')
        );
        if (stale) {
          const replacement = seed.services.find((svc) => svc.title === 'Web Platforms');
          next.services = content.services.map((svc) => (svc === stale ? { ...replacement } : svc));
        }
      }

      // Hero framing: real disciplines in the deck, specific trust lines.
      if (content.hero) {
        next.hero = {
          ...content.hero,
          cards: structuredClone(seed.hero.cards),
          trust: structuredClone(seed.hero.trust),
        };
      }

      return next;
    },
  },
  {
    from: 2,
    label: 'Make the hero status badges read like a studio, not analytics',
    apply(content) {
      const seed = DEFAULT_CONTENT;
      if (!content.hero) return content;
      return {
        ...content,
        hero: {
          ...content.hero,
          floatingBadge: seed.hero.floatingBadge,
          ratingBadge: seed.hero.ratingBadge,
        },
      };
    },
  },
  {
    from: 3,
    label: 'Give every discipline an icon, detail copy and feature chips',
    apply(content) {
      // The services page now renders a media panel, detail copy and capability
      // chips. Copy the richer seed fields onto each stored service by title so
      // the new shape appears, while keeping any wording the editor wrote.
      const seed = DEFAULT_CONTENT.services || [];
      if (!Array.isArray(content.services)) return content;

      return {
        ...content,
        services: content.services.map((svc) => {
          const match = seed.find((s) => s.title === svc?.title);
          if (!match) return svc;
          return {
            ...match,
            ...svc,
            icon: svc.icon || match.icon,
            features:
              Array.isArray(svc.features) && svc.features.length ? svc.features : match.features,
            detail: svc.detail || match.detail,
          };
        }),
      };
    },
  },
  {
    from: 4,
    label: 'Give each discipline a starting media grid',
    apply(content) {
      // Media grids are new. Seed each service with the studio's existing
      // images so the page does not launch with six empty panels — the editor
      // can replace or clear them from the Services tab.
      const seed = DEFAULT_CONTENT.services || [];
      if (!Array.isArray(content.services)) return content;

      return {
        ...content,
        services: content.services.map((svc) => {
          if (Array.isArray(svc?.media) && svc.media.length) return svc;
          const match = seed.find((s) => s.title === svc?.title);
          if (!match?.media?.length) return svc;
          return { ...svc, media: structuredClone(match.media) };
        }),
      };
    },
  },
  {
    from: 5,
    label: 'Move project filter labels into editable content',
    apply(content) {
      // The filter chips used to be a hardcoded export. They now live in
      // content so the admin can rename them.
      if (Array.isArray(content?.categories) && content.categories.length) return content;
      return { ...content, categories: structuredClone(DEFAULT_CONTENT.categories) };
    },
  },
];

export const CURRENT_VERSION = DEFAULT_CONTENT.contentVersion ?? 1;

/**
 * Returns content upgraded to CURRENT_VERSION, or the same object when it is
 * already current / has no version stamp.
 */
export function migrateContent(content) {
  if (!content || typeof content !== 'object') return DEFAULT_CONTENT;

  let version = Number(content.contentVersion ?? 1);
  if (version >= CURRENT_VERSION) return content;

  let next = structuredClone(content);
  for (const step of STEPS) {
    if (version <= step.from && step.from < CURRENT_VERSION) {
      next = step.apply(next);
    }
  }
  next.contentVersion = CURRENT_VERSION;
  return next;
}
