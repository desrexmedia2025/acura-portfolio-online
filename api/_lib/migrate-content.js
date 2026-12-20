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
  {
    from: 6,
    label: 'Replace generic and unsupported home-page copy',
    apply(content) {
      const next = structuredClone(content);

      // Replace only known seed wording so custom admin copy remains intact.
      if (next.hero?.badge === 'Professional IT Solutions') {
        next.hero.badge = DEFAULT_CONTENT.hero.badge;
      }
      if (
        Array.isArray(next.hero?.cards) &&
        next.hero.cards.some((card) => card?.title === 'Photo & Film') &&
        next.hero.cards.some((card) => card?.title === 'Media Shots')
      ) {
        next.hero.cards = structuredClone(DEFAULT_CONTENT.hero.cards);
      }
      if (next.hero?.lede?.includes('make them feel real')) {
        next.hero.lede = DEFAULT_CONTENT.hero.lede;
      }
      if (
        next.about?.body ===
        'Most brands hire a designer, then a developer, then a photographer — and hope it holds together. Acurastudio keeps all three in-house, so a website, its brand and the media that fills it are made by one team with one point of view. We work with businesses, schools, artists and organisations across Ghana and beyond.'
      ) {
        next.about.body = DEFAULT_CONTENT.about.body;
      }
      if (Array.isArray(next.about?.points) && next.about.points.some((point) => point?.title === 'One team, end to end')) {
        next.about.points = structuredClone(DEFAULT_CONTENT.about.points);
      }
      if (next.contact?.title === 'Want us to build yours next?') {
        next.contact.title = DEFAULT_CONTENT.contact.title;
      }
      if (next.contact?.body === 'Tell us what you are working on. We reply within 24 hours, usually much sooner.') {
        next.contact.body = DEFAULT_CONTENT.contact.body;
      }
      if (next.seo?.description?.includes('photography under one roof')) {
        next.seo.description = DEFAULT_CONTENT.seo.description;
      }
      if (
        Array.isArray(next.hero?.stats) &&
        next.hero.stats.some((stat) => stat?.value === '40+' || stat?.value === '5.0')
      ) {
        delete next.hero.stats;
      }

      if (Array.isArray(next.faq?.items)) {
        next.faq.items = next.faq.items.map((item) => {
          if (/mobile apps for both android and iphone/i.test(item?.q || '')) {
            return { ...DEFAULT_CONTENT.faq.items.at(-1) };
          }
          if (item?.q === 'How long does it take to build a website?' && /3–7 days/.test(item.a || '')) {
            return { ...item, a: DEFAULT_CONTENT.faq.items[0].a };
          }
          if (item?.q === 'How much does a website cost?' && /fixed quote/.test(item.a || '')) {
            return { ...item, a: DEFAULT_CONTENT.faq.items[1].a };
          }
          if (item?.q === 'Do you offer website maintenance after delivery?' && /simple support arrangement/.test(item.a || '')) {
            return { ...item, a: DEFAULT_CONTENT.faq.items[3].a };
          }
          if (item?.q === 'Can you redesign my existing website?' && /faster, more modern setup/.test(item.a || '')) {
            return { ...item, a: DEFAULT_CONTENT.faq.items[4].a };
          }
          return item;
        });
      }

      if (Array.isArray(next.categories)) {
        next.categories = next.categories.map((category) =>
          category?.id === 'more' && category.label === 'More'
            ? { ...category, label: 'Web Platforms' }
            : category
        );
      }

      if (next.coreServices) {
        if (next.coreServices.lede === 'We provide end-to-end digital solutions tailored to your business needs.') {
          next.coreServices.lede = DEFAULT_CONTENT.coreServices.lede;
        }
        if (next.coreServices.eyebrow === 'Our Core Services') {
          next.coreServices.eyebrow = DEFAULT_CONTENT.coreServices.eyebrow;
        }
        if (next.coreServices.title === 'Our Core' && next.coreServices.titleEm === 'Services') {
          next.coreServices.title = DEFAULT_CONTENT.coreServices.title;
          next.coreServices.titleEm = DEFAULT_CONTENT.coreServices.titleEm;
        }
        if (Array.isArray(next.coreServices.items)) {
          next.coreServices.items = next.coreServices.items.map((item) => {
            const seed = DEFAULT_CONTENT.coreServices.items.find((candidate) => candidate.title === item?.title);
            if (!seed) return item;
            if (/built to load quickly on the networks and devices/.test(item.body || '')) return { ...item, body: seed.body };
            if (/keep a brand looking like itself everywhere/.test(item.body || '')) return { ...item, body: seed.body };
            return item;
          });
        }
      }

      if (Array.isArray(next.process)) {
        const oldProcessText = next.process.map((item) => item?.body || '').join(' ');
        if (/map the solution and design the look/.test(oldProcessText)) {
          next.process = structuredClone(DEFAULT_CONTENT.process);
        }
      }

      if (
        Array.isArray(next.everyday?.items) &&
        next.everyday.items.some((item) => item?.title === 'Care After Launch' && /someone who already knows the build/.test(item.body || ''))
      ) {
        next.everyday = structuredClone(DEFAULT_CONTENT.everyday);
      }

      if (Array.isArray(next.services)) {
        next.services = next.services.map((service) => {
          const seed = DEFAULT_CONTENT.services.find((item) => item.title === service?.title);
          if (!seed) return service;
          const updated = { ...service };
          if (Array.isArray(service.media)) {
            const seededCaptions = new Map([
              ['Sankofa Pay — platform build', 'Web platform interface example'],
              ['Adinkra Coffee — identity', 'Graphic identity example'],
              ['Creative Week — content set', 'Event photography example'],
              ['Night Market Film — on set', 'Videography on set'],
              ['Portraits of Accra', 'Portrait photography example'],
              ['Dashboard build', 'Web application interface example'],
            ]);
            updated.media = service.media.map((media) =>
              seededCaptions.has(media?.caption)
                ? { ...media, caption: seededCaptions.get(media.caption) }
                : media
            );
          }
          if (service.note === 'Sites that load fast and turn visits into enquiries.') updated.note = seed.note;
          if (service.note === 'Identity systems that hold together everywhere.') updated.note = seed.note;
          if (service.note === 'Social-first stills, delivered ready for the feed.') updated.note = seed.note;
          if (service.note === 'Films and reels, from first concept to final cut.') updated.note = seed.note;
          if (service.note === 'The systems behind a business, not just its front door.') updated.note = seed.note;
          if (/Scroll-stopping image sets/.test(service.detail || '')) updated.detail = seed.detail;
          if (/written to run on the networks/.test(service.detail || '')) updated.detail = seed.detail;
          if (/built to be handed over and run by your team/.test(service.detail || '')) updated.detail = seed.detail;
          if (/Logo, type, colour and layout decided once/.test(service.detail || '')) updated.detail = seed.detail;
          if (/Concept, shoot and edit under one roof/.test(service.detail || '')) updated.detail = seed.detail;
          if (Array.isArray(service.features) && service.features.includes('Same-week delivery')) updated.features = seed.features;
          return updated;
        });
      }

      return next;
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
