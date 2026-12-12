// Project catalogue sourced from fripalsolutions.online/portfolio.
// Images are served from the studio's own server; each card has a built-in
// fallback so the page never breaks if a file is moved or hotlinking is blocked.

const MEDIA = 'https://fripalsolutions.online/storage/projects/';

export const CATEGORIES = [
  { id: 'web', label: 'Web Development' },
  { id: 'design', label: 'Graphics Design' },
  { id: 'mobile', label: 'Mobile Apps' },
];

const raw = [
  {
    title: 'Sublify',
    category: 'web',
    scope: 'Marketplace',
    image: 'f0lBB96wfOqTh8jTlJyS3uLHErLJWG8ExcHSjbrW.png',
    blurb:
      'A storefront for selling source code, where developers list ready-made builds and buyers get instant access after checkout.',
  },
  {
    title: 'SK Data Hub',
    category: 'web',
    scope: 'Reseller platform',
    image: 'zclfg2Z57xuvnbYQpE6kPv2XDKYBYFPnovvQBIsr.png',
    blurb:
      'A Ghanaian data-bundle reseller platform built around fast top-ups, wallet balances and agent pricing.',
  },
  {
    title: 'Net Portal',
    category: 'web',
    scope: 'Reseller platform',
    image: 'IiRs2sTCxk52oc3huP4WRoNy4LrVTdaABwpi6nHb.png',
    blurb:
      'A data-bundle platform for Ghana, designed for quick purchasing, wallet top-ups and reseller pricing in a few taps.',
  },
  {
    title: 'Fripal Data Renting System',
    category: 'web',
    scope: 'Billing system',
    image: '6tNVYa4qyoSE6OFbivVnepiNm5dPxHWU4Ag8FxRS.png',
    blurb:
      'A billing engine for renting out data websites — recurring rental cycles, invoices and renewals handled end to end.',
  },
  {
    title: 'Fripal Solutions Logo',
    category: 'design',
    scope: 'Identity mark',
    image: 'Z200M0gaCiLNtqeWEDBY1IrqmjSXRuw5taABwthK.png',
    blurb:
      "The studio's own identity mark, drawn to stay legible from a favicon all the way up to a billboard.",
  },
  {
    title: 'Streams Sub Flyer',
    category: 'design',
    scope: 'Promo flyer',
    image: 'Ht2mRsNzqQoYOPOX7l7zSeXAR101RqInxpE48IQj.png',
    blurb:
      'Subscription promo artwork for Streams, composed to read clearly in a fast-scrolling social feed and in print.',
  },
  {
    title: 'Ofilicks Data Store',
    category: 'web',
    scope: 'E-commerce',
    image: 'ws0FCJuPDZx82AQ9nEP5AEsrYxmk6w840AhAxAFz.png',
    blurb:
      'A Ghanaian storefront for affordable data bundles and digital services, with a checkout tuned for mobile money.',
  },
  {
    title: 'Bundles Ghana',
    category: 'web',
    scope: 'E-commerce',
    image: 'c1TMW2Yrc98c3HEPpnCLDdM6GdpfQNsluUTxI6kl.png',
    blurb:
      'A data-bundle platform for bundlesghana.store, covering instant delivery and reseller-tier pricing.',
  },
  {
    title: 'Console Data',
    category: 'web',
    scope: 'E-commerce',
    image: 'MvrVPyIUSSMhKKm6ltbPPq1jJ3LErhvPKd67zeAX.png',
    blurb:
      'A no-expiry data-bundle platform offering instant delivery and simple wallet top-ups.',
  },
  {
    title: 'Swift Net',
    category: 'web',
    scope: 'Reseller platform',
    image: 'N1y34zhik5664Mbjn0SnevBMq8a9E0hDwPSWUpH8.png',
    blurb:
      'A data-bundle platform with instant, no-expiry bundles and a lightweight reseller dashboard.',
  },
  {
    title: 'Console Core',
    category: 'web',
    scope: 'Platform core',
    image: '1pr9iUjnB1nNiPvcTaR0FwmBG3Qrz4PkIkHS8j8m.png',
    blurb:
      'The platform underneath the Console data brand — catalogue, wallets and order fulfilment in one place.',
  },
  {
    title: 'Agent Upgrade Flyer',
    category: 'design',
    scope: 'Campaign flyer',
    image: 'z8lSmH6tQTpvLJRTypyvqHlKYWxOTFLyT0o0X1NP.png',
    blurb:
      'An agent-upgrade campaign flyer announcing new tiers and the benefits that come with them.',
  },
  {
    title: 'Data Site Promo Flyer',
    category: 'design',
    scope: 'Seasonal promo',
    image: 'gq70SGXgAHoE6L6sqF0lGF7ixGEGtnv4TLtH9aqK.png',
    blurb:
      'A seasonal promo flyer for a data site, built around a bold, offer-first layout.',
  },
  {
    title: 'Happy April Flyer',
    category: 'design',
    scope: 'Social graphic',
    image: 'ynxcJ6EiJQhOi810EoAJDkl8iOLRYY5vlvHEvWoM.png',
    blurb: 'A new-month social graphic welcoming April, kept simple and shareable.',
  },
  {
    title: 'Creatix Logo',
    category: 'design',
    scope: 'Logo exploration',
    image: 'Oe0kIuewlY7DrkvpdlzRmqyuYCR83kgXTv2fKVJQ.png',
    blurb: 'A sample mark exploring a compact, geometric identity for Creatix.',
  },
  {
    title: 'BG Agent Hub',
    category: 'web',
    scope: 'Agent portal',
    image: '71S5vIhywI07zXbyM1a7bL9R1AKJtbCJ33vBrWuv.png',
    blurb:
      'An agent hub for a Ghanaian data-bundle platform, giving resellers one place to buy, track and manage stock.',
  },
  {
    title: 'AFA Flyer',
    category: 'design',
    scope: 'Service flyer',
    image: 'HIXUR3qBROIcvCO4cSe7DgJ9QivpWzcrgP24W01j.png',
    blurb:
      'A registration-drive flyer for AFA services, designed for fast readability on small screens.',
  },
  {
    title: 'BG Agent Flyer',
    category: 'design',
    scope: 'Recruitment flyer',
    image: '7GcZeChBxyc3sM4b5tGmFtU6U05z9DLL4vgzss0E.jpg',
    blurb: 'A recruitment flyer for BG Agent Hub, aimed at bringing new resellers on board.',
  },
  {
    title: 'Stream Sub',
    category: 'design',
    scope: 'Social artwork',
    image: 'udoSP7Kivxj3Dy9PuUOEzvFXFojzS59SyvFOqzBN.jpg',
    blurb: 'Social-first artwork for a streaming subscription offer.',
  },
  {
    title: 'Happy Birthday Flyer',
    category: 'design',
    scope: 'Same-day flyer',
    image: 'azpCgmDH4jNwdEVpg2g5G1yuwpQojz3qcpiVXAct.jpg',
    blurb: 'A quick-turnaround birthday flyer, designed and delivered to the client the same day.',
  },
  {
    title: 'Fripal Rentals',
    category: 'design',
    scope: 'Promo flyer',
    image: 'TAiyHDPoZ2bdlnj8zL5fnORl7HUedBjZ43bdhA41.jpg',
    blurb:
      'Promotional artwork for Fripal Rentals, positioning website rentals as an affordable way onto the web.',
  },
  {
    title: 'Temascho Fresher Night',
    category: 'design',
    scope: 'Event flyer',
    image: 'cdtLNrwV8ObNQtUaEi09Ofkli6oQvoY5nWz90y4L.jpg',
    blurb: "Event artwork for Tema Secondary School's fresher night.",
  },
  {
    title: 'Outline Night',
    category: 'design',
    scope: 'Event flyer',
    image: 'i3oz4vWmQCLE0H8cn9y5blDW4AmSqewkmAOrViV6.jpg',
    blurb: 'A refined event flyer leaning on outline typography and a clean, calm layout.',
  },
  {
    title: 'Temascho Night',
    category: 'design',
    scope: 'Event flyer',
    image: 'ofnD6JPqbLSHmztq9kJJATBqf68yVCM9bm1cjgnn.jpg',
    blurb: 'An alternate cut of the Temascho night flyer for feeds and printed handbills.',
  },
  {
    title: 'Welcome to December',
    category: 'design',
    scope: 'Social graphic',
    image: 'JLYCLMU5i0rkaYA87C3GhFyBqu5MYIogDsWmxbJZ.png',
    blurb: "A December greeting graphic for the studio's social channels.",
  },
  {
    title: 'Build a Brand That Stands Out',
    category: 'design',
    scope: 'Brand campaign',
    image: 'MPxFmzcMnRn4TeF8B4beGtHLvKi8ITcDeTaka4Sy.png',
    blurb:
      "A positioning graphic for Fripal's own brand, pairing a bold headline with a crisp green palette.",
  },
  {
    title: 'Home Economics T-Shirt',
    category: 'design',
    scope: 'Apparel',
    image: 'MkUaaYQuFS22p0dH7t52vyGK0FHFbKdKxa28vAWA.png',
    blurb: 'T-shirt artwork for a Home Economics class, designed with pride and built to wear.',
  },
  {
    title: 'Website Rentals',
    category: 'design',
    scope: 'Promo flyer',
    image: 'WKKMRiRPyLFX9F82uxxE5lwF7XVWHHIjgGFp4EnG.png',
    blurb: 'A promo flyer for the website-rental offer, aimed at small businesses.',
  },
  {
    title: 'Bring Work Flyer',
    category: 'design',
    scope: 'Campaign flyer',
    image: 'uQQJHqGPKJg4BLSyTsL3QIE6zQJ0dL4PQKe4IfLW.png',
    blurb: "A 'bring your work' campaign flyer built to drive project enquiries.",
  },
  {
    title: 'Enterprise Corner',
    category: 'web',
    scope: 'Multi-service platform',
    image: 'jnel4GdI9K5BH67OzWrMmngnZ7sUTwkOBvKBS6NP.png',
    blurb:
      'A secure data-bundle and multipurpose platform that combines bundles with everyday digital services.',
  },
  {
    title: 'Send & Claim System',
    category: 'mobile',
    scope: 'Mobile app',
    image: 'tc0nOQ9kDWJ6N3Xnl9Rt9WzE1CJKY0UOc0MHN0mJ.jpg',
    blurb:
      'A mobile system for taking payments offline, letting customers send and claim value with a code.',
  },
  {
    title: 'Multi-API Integration & Management Dashboard',
    category: 'web',
    scope: 'Dashboard',
    image: 'd0w3XiwRdVqZn19bdYwmZJzcDgUD49dCHDDRmV3q.png',
    blurb:
      'A central dashboard for integrating and monitoring multiple service providers from one console.',
  },
  {
    title: 'Network Provider Mapping & Routing System',
    category: 'web',
    scope: 'Routing console',
    image: 'eWKnwlJ29CiOaQg3dWjDjy0zSBDdmgKB71uMe613.png',
    blurb:
      'A routing console that controls how telecom networks and providers are mapped and switched.',
  },
  {
    title: 'Fripal Solutions SMS Platform',
    category: 'web',
    scope: 'SMS platform',
    image: 'lgKxiMNdeSsnCK7wsA81LA2XVN1rLCbHF8wMVkIS.png',
    blurb:
      'A bulk SMS platform for Ghanaian businesses, with sender IDs, campaigns and delivery reporting.',
  },
  {
    title: 'Digital Subscription Marketplace',
    category: 'web',
    scope: 'Marketplace',
    image: 'RU2EmZOT4xQwloEwuNtKtrdFxYWdvzkiQ6CVDg04.png',
    blurb:
      'An e-commerce marketplace for discovering and buying digital subscriptions and entertainment plans.',
  },
  {
    title: 'Bulk SMS Gateway Promotional Design',
    category: 'design',
    scope: 'Marketing graphic',
    image: 'StJK5Ep2fpovQCHVDvwOFyvEkCXlPWyNWBWatVbs.png',
    blurb:
      'Marketing artwork for a bulk SMS gateway, laying out packages and pricing at a glance.',
  },
  {
    title: 'Hello Sunday',
    category: 'design',
    scope: 'Social graphic',
    image: 'lEpOUtQYRE3bc7IQ6pd3BQ08hE6QBLFtdoc55zjj.png',
    blurb:
      'A bright social graphic for Fripal Solutions Technology Ltd, built on a vibrant green palette.',
  },
  {
    title: 'Optima Talk — The Voice of TemaScho',
    category: 'design',
    scope: 'Identity & promo',
    image: 'uqeehsMqbrAGU7I1LDOeCoN1g9rgU5lHTgCv8elk.png',
    blurb:
      'Identity and promo artwork for a school podcast platform created to give students a voice.',
  },
  {
    title: 'Induction Day Flyer',
    category: 'design',
    scope: 'Event flyer',
    image: 'xkUDpatO0yZmXxAI6GwzFSME1Qw4tXHdWos6gCRb.png',
    blurb:
      'A prefect-swearing-in induction flyer for Tema Secondary School.',
  },
];

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const projects = raw.map((project, index) => ({
  ...project,
  id: `${String(index + 1).padStart(2, '0')}-${slugify(project.title)}`,
  index: index + 1,
  imageUrl: `${MEDIA}${project.image}`,
  categoryLabel: CATEGORIES.find((c) => c.id === project.category)?.label ?? project.category,
}));

export const categoryCounts = CATEGORIES.reduce(
  (acc, category) => ({
    ...acc,
    [category.id]: projects.filter((p) => p.category === category.id).length,
  }),
  { all: projects.length },
);

export const SERVICES = [
  {
    title: 'Web Development',
    note: 'Fast, responsive websites and platforms built to convert.',
  },
  {
    title: 'Graphics Design',
    note: 'Logos, brand identities, flyers and social artwork.',
  },
  {
    title: 'Mobile App Development',
    note: 'Custom Android and iOS apps, native or cross-platform.',
  },
  {
    title: 'SMS Gateway',
    note: 'Bulk SMS with sender IDs and delivery reporting.',
  },
  {
    title: 'Data Bundle',
    note: 'Affordable bundles across all networks, delivered fast.',
  },
  {
    title: 'AFA Registration',
    note: 'Quick and accurate AFA registration, handled end to end.',
  },
  {
    title: 'BECE & WASSCE Results',
    note: 'Fast, secure result checking and retrieval.',
  },
  {
    title: 'Subscriptions & Premium Accounts',
    note: 'Trusted subscriptions at affordable rates.',
  },
  {
    title: 'Source Code',
    note: 'Ready-made and custom code for sites and business systems.',
  },
];

export const PROCESS = [
  {
    step: '01',
    title: 'Tell us your idea',
    body: 'Share your goals and what you want to build. We ask the questions that shape the brief.',
  },
  {
    step: '02',
    title: 'We plan & design',
    body: 'We map out the solution and craft the look, so you can see where it is going before we build.',
  },
  {
    step: '03',
    title: 'We build & test',
    body: 'Development with regular updates from us, tested on the devices your customers actually use.',
  },
  {
    step: '04',
    title: 'Launch & support',
    body: 'We go live and stay with you after — maintenance, fixes and the next round of work.',
  },
];

export const CONTACT = {
  email: 'fripalsolutiongh@gmail.com',
  phone: '+233 54 814 4940',
  phoneHref: 'tel:+233548144940',
  whatsapp: '+233 20 272 1376',
  whatsappHref: 'https://wa.me/233202721376',
  address: 'LK Ansah Michel Camp, Tema, Ghana',
  postal: 'GK-0288-0993',
  site: 'https://fripalsolutions.online',
};
