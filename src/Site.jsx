import { useEffect, useMemo, useState } from 'react';
import ProjectCard from './components/ProjectCard';
import Lightbox from './components/Lightbox';
import ProjectImage from './components/ProjectImage';
import { useReveal } from './lib/useReveal';
import { categoryLabel, useSite } from './lib/SiteContext';

export default function Site() {
  const { content, projects, categories, loading } = useSite();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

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

      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand__mark" aria-hidden="true">
            {brand.logoText?.slice(0, 1) || 'A'}
          </span>
          <span className="brand__text">
            <strong>{brand.logoText}</strong>
            <small>
              {brand.logoSub} · {brand.location}
            </small>
          </span>
        </a>
        <nav className="topbar__nav" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="topbar__cta" href={whatsappHref} target="_blank" rel="noreferrer noopener">
          WhatsApp
        </a>
      </header>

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
