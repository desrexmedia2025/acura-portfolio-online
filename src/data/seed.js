// Acurastudio — site content, seeded from code and fully editable in /admin.
// Every string in here is a default: once the admin edits a field the stored
// value wins. Keep this file plain JSON so the serverless API can import it.

export const DEFAULT_CONTENT = {
  // Bumped when the shape or the defaults of a section change materially.
  // Stored content below this version is migrated forward on read.
  contentVersion: 7,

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
      'Acurastudio is an Accra-based media and technology studio. We build websites, shape identities and make the photography and film that go with them.',
    // The reference puts the primary action first and the portfolio second.
    primaryCta: { label: 'Start a Project', href: '/contact' },
    secondaryCta: { label: 'View Portfolio', href: '#work' },
    heroImage: '/seed/hero-studio.jpg',
    heroImageCaption: 'A project taking shape in the studio',

    // Studio-specific signals around the hero image.
    badge: 'Design · Web · Production',
    floatingBadge: 'Made in Accra',
    ratingBadge: 'Photo · Film · Brand',
    cards: [
      { icon: 'code', title: 'Web Development', note: 'Websites & platforms' },
      { icon: 'palette', title: 'Graphic Design', note: 'Identity & print' },
      { icon: 'camera', title: 'Photography', note: 'Portraits & products' },
      { icon: 'video', title: 'Videography', note: 'Films & short-form video' },
    ],
    trust: [
      { icon: 'check', label: 'Design, development and production in house' },
      { icon: 'shield', label: 'Scope and price agreed before work starts' },
      { icon: 'camera', label: 'Based in Accra, working across Ghana' },
    ],
  },

  about: {
    eyebrow: 'The studio',
    title: 'Media and tech, in the same room.',
    body:
      'Design, development and production can be planned together from the first brief. Based in Accra, the studio works with businesses, schools, artists and organisations across Ghana.',
    points: [
      { title: 'Design and development', body: 'Identity work and websites are planned together when a project needs both.' },
      { title: 'Production', body: 'Photography and video, from planning and the shoot to the edit.' },
      { title: 'Based in Accra', body: 'The studio works with businesses and organisations in Ghana.' },
    ],
  },

  portfolio: {
    eyebrow: 'Studio work',
    title: 'Projects from the studio.',
    body: 'Websites, identities, photography and film from projects in Ghana.',
  },

  // Labels for the project filter chips. Editable so the admin stays the
  // source of truth for every string on the site.
  categories: [
    { id: 'web', label: 'Web Development' },
    { id: 'design', label: 'Graphic Design' },
    { id: 'media', label: 'Media Shots' },
    { id: 'videography', label: 'Videography' },
    { id: 'photography', label: 'Photography' },
    { id: 'more', label: 'Web Platforms' },
  ],
  services: [
    {
      icon: 'code',
      title: 'Web Development',
      note: 'Business websites, online stores and landing pages.',
      detail:
        'Plan, design and build a site around its content and features, then test it across screen sizes before launch.',
      media: [
        { type: 'image', url: '/seed/web-platform.jpg', caption: 'Web platform interface example' },
        { type: 'image', url: '/seed/hero-studio.jpg', caption: 'Working session, Accra' },
      ],
      features: ['Business websites', 'E-commerce stores', 'Landing pages', 'CMS builds', 'Performance & SEO', 'Care after launch'],
    },
    {
      icon: 'palette',
      title: 'Graphic Design',
      note: 'Logos, identity systems and artwork for print and digital.',
      detail:
        'A logo and visual system, applied across print, shop signage and social artwork.',
      media: [
        { type: 'image', url: '/seed/graphic-identity.jpg', caption: 'Graphic identity example' },
      ],
      features: ['Logo systems', 'Brand identity', 'Flyers & posters', 'Social artwork', 'Business cards', 'Print preparation'],
    },
    {
      icon: 'camera',
      title: 'Media Shots',
      note: 'Still images for products, launches and social content.',
      detail:
        'Plan the shots, photograph the subject and edit selected images for the intended channels.',
      media: [
        { type: 'image', url: '/seed/media-event.jpg', caption: 'Event photography example' },
      ],
      features: ['Product stills', 'Social content sets', 'Launch imagery', 'Profile portraits', 'Edited images', 'Retouching'],
    },
    {
      icon: 'video',
      title: 'Videography',
      note: 'Video production for brands, events and social channels.',
      detail:
        'Plan and film a project, then edit the footage for its intended format — from short social videos to longer brand pieces.',
      media: [
        { type: 'image', url: '/seed/videography-set.jpg', caption: 'Videography on set' },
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
        { type: 'image', url: '/seed/photography-portrait.jpg', caption: 'Portrait photography example' },
      ],
      features: ['Portraits', 'Product photography', 'Event photography', 'Editorial', 'Studio or location', 'Retouching included'],
    },
    {
      icon: 'growth',
      title: 'Web Platforms',
      note: 'Custom web applications for tasks beyond a standard website.',
      detail:
        'Scope the workflows and access your team needs, then build a browser-based tool around them.',
      media: [
        { type: 'image', url: '/seed/web-platform.jpg', caption: 'Web application interface example' },
      ],
      features: ['Dashboards', 'Booking systems', 'User accounts', 'Payments', 'Admin panels', 'Handover & training'],
    },
  ],

  process: [
    { step: '01', title: 'Set the brief', body: 'We discuss what you need, who it is for and what the project includes.' },
    { step: '02', title: 'Agree the scope', body: 'We outline the work, deliverables and schedule before production begins.' },
    { step: '03', title: 'Make the work', body: 'Design, development or production moves forward against the agreed brief.' },
    { step: '04', title: 'Review and deliver', body: 'We share the finished work and discuss any agreed follow-up support.' },
  ],

  contact: {
    eyebrow: 'Start a project',
    title: 'Tell us what you are making.',
    body: 'Share the project you have in mind. We will discuss the brief, scope and next steps.',
    ctaEyebrow: 'Start a project',
    ctaTitle: 'Start a conversation.',
    ctaBody: 'Send a brief or a few notes about the project. We can discuss scope and next steps.',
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
    eyebrow: 'Studio disciplines',
    title: 'Services',
    titleEm: 'at a glance',
    lede: 'Websites, identity design and photography for businesses and organisations.',
    items: [
      {
        icon: 'code',
        title: 'Web Development',
        body: 'Responsive websites, online stores and web platforms, built to the agreed brief.',
      },
      {
        icon: 'palette',
        title: 'Graphic Design',
        body: 'Logos, identity systems, flyers and social artwork for print and digital use.',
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
    eyebrow: 'What we do',
    title: 'One studio.',
    titleEm: 'Six disciplines.',
    lede: 'Six disciplines, with examples of the work each covers.',
    items: [
      { icon: 'code', title: 'Web Development', body: 'Business websites, online stores and landing pages.' },
      { icon: 'palette', title: 'Graphic Design', body: 'Logo systems, brand identity and artwork for print and digital.' },
      { icon: 'camera', title: 'Media Shots', body: 'Still images for products, launches and social content.' },
      { icon: 'video', title: 'Videography', body: 'Video production for brands, events and social channels.' },
      { icon: 'camera', title: 'Photography', body: 'Portrait, product, event and editorial photography.' },
      { icon: 'growth', title: 'Web Platforms', body: 'Custom browser-based applications built around specific workflows.' },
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
        a: 'Timing depends on the scope, content and features. We will agree on a schedule after discussing the brief.',
      },
      {
        q: 'How much does a website cost?',
        a: 'Cost depends on the scope, content and features. Share a brief and we can discuss what the project involves.',
      },
      {
        q: 'What information do I need to provide to start a project?',
        a: 'Your business name and what you do, the pages or screens you need, any branding or logos you already have, and a few examples of sites you like. That is enough to get moving.',
      },
      {
        q: 'Do you offer website maintenance after delivery?',
        a: 'Support after launch can include updates, fixes or new features. We can discuss what is needed for your site.',
      },
      {
        q: 'Can you redesign my existing website?',
        a: 'Yes. We can review the existing site, discuss what should change and plan a redesign around the content and functionality you need.',
      },
      {
        q: 'Can you build a web platform?',
        a: 'Yes. Web platforms can include dashboards, booking systems, user accounts, payments and admin tools. We will scope what your project needs before work starts.',
      },
    ],
  },

  seo: {
    title: 'Acurastudio — Web, brand, photo & film in Accra',
    description:
      'Acurastudio is a media and technology studio in Accra, Ghana, offering web development, graphic design, media shots, videography, photography and web platforms.',
  },

  footerNote: 'Media and tech · Accra, Ghana',
};

// Studio work shown before the admin adds anything of their own.
export const DEFAULT_PROJECTS = [
  {
    id: 'seed-01-web',
    title: 'Web platform interface',
    category: 'web',
    scope: 'Web Development',
    blurb: 'Illustrative dashboard interface shown on a laptop and phone.',
    imageUrl: '/seed/web-platform.jpg',
    order: 1,
    featured: false,
  },
  {
    id: 'seed-02-design',
    title: 'Graphic identity example',
    category: 'design',
    scope: 'Graphic Design',
    blurb: 'Illustrative identity artwork shown through colour, shapes and print pieces.',
    imageUrl: '/seed/graphic-identity.jpg',
    order: 2,
    featured: false,
  },
  {
    id: 'seed-03-photo',
    title: 'Portrait photography example',
    category: 'photography',
    scope: 'Photography',
    blurb: 'A portrait subject photographed on location.',
    imageUrl: '/seed/photography-portrait.jpg',
    order: 3,
    featured: false,
  },
  {
    id: 'seed-04-video',
    title: 'Videography on set',
    category: 'videography',
    scope: 'Videography',
    blurb: 'A camera operator filming at dusk.',
    imageUrl: '/seed/videography-set.jpg',
    order: 4,
    featured: false,
  },
  {
    id: 'seed-05-media',
    title: 'Event photography example',
    category: 'media',
    scope: 'Media Shots',
    blurb: 'An event speaker and audience photographed in a live setting.',
    imageUrl: '/seed/media-event.jpg',
    order: 5,
    featured: false,
  },
];

export const DEFAULT_CATEGORIES = DEFAULT_CONTENT.categories;
