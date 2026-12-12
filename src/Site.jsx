import { useEffect, useMemo, useState } from 'react';
import ProjectCard from './components/ProjectCard';
import Lightbox from './components/Lightbox';
import ProjectImage from './components/ProjectImage';
import { useReveal } from './lib/useReveal';
import { categoryLabel, useSite } from './lib/SiteContext';
import { useScrollSpy } from './lib/useScrollSpy';

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV_LINKS.map((link) => link.id);

export default function Site() {
  const { content, projects, categories, loading } = useSite();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const mq = window.matchMedia('(min-width: 881px)');
    const close = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [menuOpen]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inFilter = filter === 'all' || p.category === filter;
      const inQuery =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.scope?.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q);
      return inFilter && inQuery;
    });
  }, [projects, filter, query]);

  useReveal([visible.length, filter, loading]);

  const counts = useMemo(() => {
    const base = { all: projects.length };
    categories.forEach((c) => {
      base[c.id] = projects.filter((p) => p.category === c.id).length;
    });
    return base;
  }, [projects, categories]);

  const openIndex = projects.findIndex((p) => p.id === openId);
  const openProject = openIndex >= 0 ? projects[openIndex] : null;
  const step = (delta) => {
    if (openIndex < 0) return;
    setOpenId(projects[(openIndex + delta + projects.length) % projects.length].id);
  };

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpenId(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openId]);

    const { brand, hero, about, services, process, contact, footerNote } = content;
  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`
    : '#contact';

  return (
    <div className="page">
      <a className="skip" href="#work">
        Skip to portfolio
      </a>

      <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label={`${brand.name} home`}>
          <span className="brand__mark" aria-hidden="true">
            {brand.logoText?.slice(0, 1) || 'A'}
          </span>
          <span className="brand__text">
            <strong>{brand.logoText}</strong>
            <b>{brand.logoSub}</b>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? 'is-active' : ''}
              aria-current={activeSection === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="topbar__cta" href={whatsappHref} target="_blank" rel="noreferrer noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="currentColor">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3Z" />
          </svg>
          Get In Touch
        </a>

        <button
          type="button"
          className="topbar__menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
        </button>
      </header>

      {menuOpen && (
        <nav className="topbar__drawer" id="mobile-nav" aria-label="Sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? 'is-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
          <a
            className="topbar__drawer-cta"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setMenuOpen(false)}
          >
            Get In Touch
          </a>
        </nav>
      )}

      <main id="top">
        {/* ------------------------------- Hero ------------------------------- */}
        <section className="hero wrap">
          <div className="hero__intro" data-reveal>
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="hero__title">
              {hero.titleLead} <em>{hero.titleEm}</em> {hero.titleTail}
            </h1>
            <p className="hero__lede">{hero.lede}</p>
            <div className="hero__actions">
              <a className="btn btn--solid" href={hero.primaryCta?.href || '#work'}>
                {hero.primaryCta?.label || 'See the work'}
              </a>
              <a className="btn btn--ghost" href={hero.secondaryCta?.href || '#contact'}>
                {hero.secondaryCta?.label || 'Start a project'}
              </a>
            </div>
          </div>

          <aside className="hero__stats" data-reveal>
            {hero.stats?.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </aside>

          {hero.heroImage && (
            <figure className="hero__feature" data-reveal>
              <img
                className="hero__feature-img"
                src={hero.heroImage}
                alt={hero.heroImageCaption || 'Acurastudio work'}
                loading="eager"
                decoding="async"
              />
              {hero.heroImageCaption && (
                <figcaption className="hero__feature-cap">
                  <span className="eyebrow">Studio</span>
                  <span>{hero.heroImageCaption}</span>
                </figcaption>
              )}
            </figure>
          )}
        </section>

        {/* ------------------------------ Marquee ----------------------------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((i) => (
              <span key={i} className="marquee__group">
                {services.map((s) => (
                  <span key={s.title} className="marquee__pair">
                    <span>{s.title}</span>
                    <i>✳</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* -------------------------------- Work ------------------------------ */}
        <section id="work" className="work wrap">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">Selected work</span>
              <h2>The index</h2>
            </div>
            <p>
              Filter by discipline or search by name. Every project opens into a detail view —
              websites, identities, shoots and films in one place.
            </p>
          </div>

          <div className="controls" data-reveal>
            <div className="tabs" role="tablist" aria-label="Filter projects by discipline">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={filter === 'all' ? 'is-active' : ''}
                onClick={() => setFilter('all')}
              >
                All <span>{counts.all}</span>
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === category.id}
                  className={filter === category.id ? 'is-active' : ''}
                  onClick={() => setFilter(category.id)}
                >
                  {category.label} <span>{counts[category.id] ?? 0}</span>
                </button>
              ))}
            </div>

            <label className="search">
              <span className="visually-hidden">Search projects</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects…"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                  ✕
                </button>
              )}
            </label>
          </div>

          <p className="result-count" role="status" aria-live="polite">
            Showing <strong>{visible.length}</strong> of {projects.length} projects
            {filter !== 'all' && ` · ${categoryLabel(filter)}`}
          </p>

          {loading ? (
            <div className="grid">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="card-skeleton" aria-hidden="true" />
              ))}
            </div>
          ) : (
            <div className="grid">
              {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} onOpen={setOpenId} />
              ))}
            </div>
          )}

          {!loading && visible.length === 0 && (
            <div className="empty">
              <p>No projects match “{query}”.</p>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* ------------------------------ Services ---------------------------- */}
        <section id="services" className="services">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <div>
                <span className="eyebrow">Capabilities</span>
                <h2>What we do</h2>
              </div>
              <p>
                Media and technology under one roof — from the first sketch of a logo to the film
                that launches it.
              </p>
            </div>
            <ul className="service-grid">
              {services.map((service, i) => (
                <li key={service.title} className="service" data-reveal>
                  <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* -------------------------------- About ----------------------------- */}
        <section className="about wrap" id="about">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">{about.eyebrow}</span>
              <h2>{about.title}</h2>
            </div>
            <p>{about.body}</p>
          </div>
          <div className="about__points">
            {about.points?.map((point, i) => (
              <div className="about__point" key={point.title} data-reveal data-delay={['', 'd1', 'd2'][i]}>
                <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------- Process ---------------------------- */}
        <section id="process" className="process wrap">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">How it works</span>
              <h2>Idea to launch</h2>
            </div>
            <p>Four steps, no mystery. You always know what is happening and what comes next.</p>
          </div>
          <ol className="process-list">
            {process.map((item) => (
              <li key={item.step} className="process-item" data-reveal>
                <span className="process-item__step">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------- Contact ---------------------------- */}
        <section id="contact" className="contact">
          <div className="wrap contact__inner">
            <div className="contact__copy" data-reveal>
              <span className="eyebrow">{contact.eyebrow}</span>
              <h2>{contact.title}</h2>
              <p>{contact.body}</p>
              <div className="contact__actions">
                <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noreferrer noopener">
                  Chat on WhatsApp
                </a>
                {contact.email && (
                  <a className="btn btn--ghost" href={`mailto:${contact.email}`}>
                    Email the studio
                  </a>
                )}
              </div>
            </div>
            <dl className="contact__details" data-reveal>
              {contact.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
              )}
              {contact.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                  </dd>
                </div>
              )}
              {contact.whatsapp && (
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={whatsappHref} target="_blank" rel="noreferrer noopener">
                      {contact.whatsapp}
                    </a>
                  </dd>
                </div>
              )}
              {contact.address && (
                <div>
                  <dt>Studio</dt>
                  <dd>{contact.address}</dd>
                </div>
              )}
              {contact.socials?.filter((s) => s.href).length > 0 && (
                <div>
                  <dt>Social</dt>
                  <dd className="contact__socials">
                    {contact.socials
                      .filter((s) => s.href)
                      .map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener">
                          {s.label}
                        </a>
                      ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span className="footer__mark">{brand.name?.toUpperCase()}</span>
          <span className="footer__note">
            {footerNote} · {new Date().getFullYear()}
          </span>
          <a className="footer__link" href="/admin">
            Admin
          </a>
        </div>
      </footer>

      {openProject && (
        <Lightbox
          project={openProject}
          total={projects.length}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </div>
  );
}
