// Acurastudio — site content, seeded from code and fully editable in /admin.
// Every string in here is a default: once the admin edits a field the stored
// value wins. Keep this file plain JSON so the serverless API can import it.

export const DEFAULT_CONTENT = {
  // Bumped when the shape or the defaults of a section change materially.
  // Stored content below this version is migrated forward on read.
  contentVersion: 6,

  brand: {
    name: 'Acurastudio',
    tagline: 'Media and tech',
    location: 'Accra, Ghana',
    logoText: 'ACURA',
    logoSub: 'STUDIO',
  },

  hero: {
    eyebrow: 'Creative studio · Accra, Ghana',
    titleLead: 'We build the',
    titleEm: 'look',
    titleTail: 'and the launch.',
    lede:
      'Acurastudio is a media and technology studio in Accra. We design and build websites, craft brands, and shoot the photography, video and media that make them feel real.',
    // The reference puts the primary action first and the portfolio second.
    primaryCta: { label: 'Start a Project', href: '/contact' },
    secondaryCta: { label: 'View Portfolio', href: '#work' },
    stats: [
      { value: '6', label: 'Disciplines under one roof' },
      { value: '40+', label: 'Projects delivered' },
      { value: '5.0', label: 'Client rating' },
    ],
    heroImage: '/seed/hero-studio.jpg',
    heroImageCaption: 'Inside the studio — Accra',

    // Home hero presentation (inspired by the reference layout).
    badge: 'Professional IT Solutions',
    floatingBadge: 'Shot on set, Accra',
    ratingBadge: 'Film · Photo · Brand',
    trust: [
      { icon: 'check', label: 'Brand, code & camera in house' },
      { icon: 'shield', label: 'Fixed quote before we start' },
      { icon: 'bolt', label: 'Accra-based, working worldwide' },
    ],
    cards: [
      { icon: 'code', title: 'Web Development', note: 'Sites, storefronts, platforms' },
      { icon: 'palette', title: 'Graphic Design', note: 'Identity, print, social' },
      { icon: 'camera', title: 'Media Shots', note: 'Social-first stills' },
      { icon: 'video', title: 'Photo & Film', note: 'Shot and edited in house' },
    ],
  },

  about: {
    eyebrow: 'The studio',
    title: 'Media and tech, in the same room.',
    body:
      'Most brands hire a designer, then a developer, then a photographer — and hope it holds together. Acurastudio keeps all three in-house, so a website, its brand and the media that fills it are made by one team with one point of view. We work with businesses, schools, artists and organisations across Ghana and beyond.',
    points: [
      { title: 'One team, end to end', body: 'Brand, code and camera under one roof — nothing gets lost in handover.' },
      { title: 'Built for Ghana', body: 'Fast on the networks and devices people here actually use.' },
      { title: 'Made to be seen', body: 'Work that is photographed, filmed and launched, not just delivered.' },
    ],
  },

  // Labels for the project filter chips. Editable so the admin stays the
  // source of truth for every string on the site.
  categories: [
    { id: 'web', label: 'Web Development' },
    { id: 'design', label: 'Graphic Design' },
    { id: 'media', label: 'Media Shots' },
    { id: 'videography', label: 'Videography' },
    { id: 'photography', label: 'Photography' },
    { id: 'more', label: 'More' },
  ],
  services: [
    {
      icon: 'code',
      title: 'Web Development',
      note: 'Sites that load fast and turn visits into enquiries.',
      detail:
        'Design and build, from a single landing page to a storefront with payments — written to run on the networks and devices people here actually use.',
      media: [
        { type: 'image', url: '/seed/web-platform.jpg', caption: 'Sankofa Pay — platform build' },
        { type: 'image', url: '/seed/hero-studio.jpg', caption: 'Working session, Accra' },
      ],
      features: ['Business websites', 'E-commerce stores', 'Landing pages', 'CMS builds', 'Performance & SEO', 'Care after launch'],
    },
    {
      icon: 'palette',
      title: 'Graphic Design',
      note: 'Identity systems that hold together everywhere.',
      detail:
        'Logo, type, colour and layout decided once and applied consistently — so a flyer, a shopfront and an Instagram post all look like the same business.',
      media: [
        { type: 'image', url: '/seed/graphic-identity.jpg', caption: 'Adinkra Coffee — identity' },
      ],
      features: ['Logo systems', 'Brand identity', 'Flyers & posters', 'Social artwork', 'Business cards', 'Print preparation'],
    },
    {
      icon: 'camera',
      title: 'Media Shots',
      note: 'Social-first stills, delivered ready for the feed.',
      detail:
        'Scroll-stopping image sets for launches, products and profiles — shot, selected and edited so you can post the same week.',
      media: [
        { type: 'image', url: '/seed/media-event.jpg', caption: 'Creative Week — content set' },
      ],
      features: ['Product stills', 'Social content sets', 'Launch imagery', 'Profile portraits', 'Same-week delivery', 'Edited & retouched'],
    },
    {
      icon: 'video',
      title: 'Videography',
      note: 'Films and reels, from first concept to final cut.',
      detail:
        'Concept, shoot and edit under one roof — a thirty-second reel for the feed or a full brand film, with the sound and colour work done properly.',
      media: [
        { type: 'image', url: '/seed/videography-set.jpg', caption: 'Night Market Film — on set' },
      ],
      features: ['Brand films', 'Event coverage', 'Short-form reels', 'Adverts', 'Concept & scripting', 'Edit, colour & sound'],
    },
    {
      icon: 'star',
      title: 'Photography',
      note: 'Lit, directed and retouched — studio or location.',
      detail:
        'Portraits, products, events and editorial, lit and directed on set, then retouched and delivered in the sizes you need for web, print and press.',
      media: [
        { type: 'image', url: '/seed/photography-portrait.jpg', caption: 'Portraits of Accra' },
      ],
      features: ['Portraits', 'Product photography', 'Event photography', 'Editorial', 'Studio or location', 'Retouching included'],
    },
    {
      icon: 'growth',
      title: 'Web Platforms',
      note: 'The systems behind a business, not just its front door.',
      detail:
        'Dashboards, booking systems and data tools with accounts, payments, admin panels and reporting — built to be handed over and run by your team.',
      media: [
        { type: 'image', url: '/seed/web-platform.jpg', caption: 'Dashboard build' },
      ],
      features: ['Dashboards', 'Booking systems', 'User accounts', 'Payments', 'Admin panels', 'Handover & training'],
    },
  ],

  process: [
    { step: '01', title: 'Talk it through', body: 'You tell us what you are building and who it is for. We ask the questions that shape the brief.' },
    { step: '02', title: 'Plan and design', body: 'We map the solution and design the look, so you see where it is going before we build.' },
    { step: '03', title: 'Build and shoot', body: 'Development and production run together with regular updates, tested on the devices your customers use.' },
    { step: '04', title: 'Launch and support', body: 'We go live and stay with you after — fixes, maintenance and the next round of work.' },
  ],

  contact: {
    eyebrow: 'Start a project',
    title: 'Want us to build yours next?',
    body: 'Tell us what you are working on. We reply within 24 hours, usually much sooner.',
    email: 'hello@acurastudio.com',
    phone: '+233 20 000 0000',
    whatsapp: '+233 20 000 0000',
    whatsappNumber: '233200000000',
    address: 'Accra, Ghana',
    socials: [
      { label: 'TikTok', href: 'https://www.tiktok.com/@acurastudio' },
      { label: 'Instagram', href: '' },
      { label: 'Behance', href: '' },
    ],
  },

  // The three headline disciplines shown as large cards on the home page.
  coreServices: {
    eyebrow: 'Our Core Services',
    title: 'Our Core',
    titleEm: 'Services',
    lede: 'We provide end-to-end digital solutions tailored to your business needs.',
    items: [
      {
        icon: 'code',
        title: 'Web Development',
        body: 'Fast, responsive websites, storefronts and platforms — built to load quickly on the networks and devices people actually use.',
      },
      {
        icon: 'palette',
        title: 'Graphic Design',
        body: 'Logos, identity systems, flyers and social artwork that keep a brand looking like itself everywhere it shows up.',
      },
      {
        icon: 'camera',
        title: 'Photo & Film',
        body: 'Portraits, products, events, brand films and reels — shot, lit, directed and edited in house, ready for web and print.',
      },
    ],
  },

  // What the studio actually does, beyond the three headline disciplines.
  // Grouped so a visitor can find the thing that matches what they need.
  everyday: {
    eyebrow: 'Everything we do',
    title: 'More than',
    titleEm: 'the headline',
    lede: 'The studio runs on a wider bench than three services — here is the full spread, from the launch campaign to what happens after go-live.',
    items: [
      {
        icon: 'camera',
        title: 'Media Shots',
        body: 'Social-first stills and content packages for launches, products and profiles — delivered ready for the feed.',
      },
      {
        icon: 'video',
        title: 'Videography',
        body: 'Brand films, adverts, event coverage and short-form reels, from concept through to the final edit.',
      },
      {
        icon: 'palette',
        title: 'Identity & Print',
        body: 'Logo systems, stationery, flyers, banners and packaging artwork, prepared properly for print.',
      },
      {
        icon: 'code',
        title: 'Websites & Storefronts',
        body: 'Marketing sites, e-commerce builds and content-managed platforms that you can update yourself.',
      },
      {
        icon: 'growth',
        title: 'Web Platforms',
        body: 'Dashboards, booking systems and data platforms with accounts, payments and admin tools.',
      },
      {
        icon: 'check',
        title: 'Care After Launch',
        body: 'Updates, fixes, new content and the next round of features, with someone who already knows the build.',
      },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently Asked',
    titleEm: 'Questions',
    lede: '',
    items: [
      {
        q: 'How long does it take to build a website?',
        a: 'It depends on the type of website. A simple business website takes about 3–7 days, while a more complex web application can take 2–4 weeks. We always discuss timelines with you before starting.',
      },
      {
        q: 'How much does a website cost?',
        a: 'Cost depends on scope — number of pages, custom features, content and integrations. Send us a short brief and we will come back with a fixed quote before any work begins.',
      },
      {
        q: 'What information do I need to provide to start a project?',
        a: 'Your business name and what you do, the pages or screens you need, any branding or logos you already have, and a few examples of sites you like. That is enough to get moving.',
      },
      {
        q: 'Do you offer website maintenance after delivery?',
        a: 'Yes. We stay with you after launch — fixes, updates, new content and the next round of features. Tell us what you need and we will set up a simple support arrangement.',
      },
      {
        q: 'Can you redesign my existing website?',
        a: 'Yes. We can rebuild the look and structure while keeping the content and search visibility you already have, or move it onto a faster, more modern setup.',
      },
      {
        q: 'Do you build mobile apps for both Android and iPhone?',
        a: 'Yes. We build for Android and iOS, from simple utility apps to full platforms with accounts, payments and dashboards.',
      },
    ],
  },

  seo: {
    title: 'Acurastudio — Web, brand, photo & film in Accra',
    description:
      'Acurastudio is a media and technology studio in Accra, Ghana. Web development, graphic design, media shots, videography and photography under one roof.',
  },

  footerNote: 'Media and tech · Accra, Ghana',
};

// Studio work shown before the admin adds anything of their own.
export const DEFAULT_PROJECTS = [
  {
    id: 'seed-01-web',
    title: 'Sankofa Pay',
    category: 'web',
    scope: 'Fintech platform',
    blurb:
      'A money-transfer platform for a Ghanaian fintech — wallet, transfers and a clean dashboard built for mobile money first.',
    imageUrl: '/seed/web-platform.jpg',
    order: 1,
    featured: true,
  },
  {
    id: 'seed-02-design',
    title: 'Adinkra Coffee',
    category: 'design',
    scope: 'Brand identity',
    blurb:
      'Identity, packaging and shop signage for a specialty coffee brand, built on warm neutrals and a single lime accent.',
    imageUrl: '/seed/graphic-identity.jpg',
    order: 2,
    featured: false,
  },
  {
    id: 'seed-03-photo',
    title: 'Portraits of Accra',
    category: 'photography',
    scope: 'Editorial portrait series',
    blurb:
      'An editorial portrait series shot on location around Accra — natural light, film cameras, real people.',
    imageUrl: '/seed/photography-portrait.jpg',
    order: 3,
    featured: false,
  },
  {
    id: 'seed-04-video',
    title: 'Night Market Film',
    category: 'videography',
    scope: 'Brand film',
    blurb:
      'A short brand film shot at dusk across Accra — gimbal work, practical light and a crew that moves fast.',
    imageUrl: '/seed/videography-set.jpg',
    order: 4,
    featured: false,
  },
  {
    id: 'seed-05-media',
    title: 'Creative Week Coverage',
    category: 'media',
    scope: 'Event media',
    blurb:
      'Photo and video coverage of a creative industry week — stage, backstage and the after-party, delivered daily.',
    imageUrl: '/seed/media-event.jpg',
    order: 5,
    featured: false,
  },
];

export const DEFAULT_CATEGORIES = DEFAULT_CONTENT.categories;
