import { useEffect, useMemo, useState } from 'react';
import ProjectCard from './components/ProjectCard';
import Lightbox from './components/Lightbox';
import ProjectImage from './components/ProjectImage';
import { useReveal } from './lib/useReveal';
import {
  CATEGORIES,
  CONTACT,
  PROCESS,
  SERVICES,
  categoryCounts,
  projects,
} from './data/projects';

const REVEAL_DELAYS = ['', 'd1', 'd2', 'd3', 'd4', 'd5'];

export default function App() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = filter === 'all' || project.category === filter;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.scope.toLowerCase().includes(q) ||
        project.categoryLabel.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  useReveal([visible.length, filter]);

  const openIndex = projects.findIndex((project) => project.id === openId);
  const openProject = openIndex >= 0 ? projects[openIndex] : null;

  const step = (delta) => {
    if (openIndex < 0) return;
    const next = (openIndex + delta + projects.length) % projects.length;
    setOpenId(projects[next].id);
  };

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpenId(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openId]);

  const featured = projects[0];

  return (
    <div className="page">
      <a className="skip" href="#work">
        Skip to portfolio
      </a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Fripal Solutions portfolio home">
          <span className="brand__mark" aria-hidden="true">
            F
          </span>
          <span className="brand__text">
            <strong>FRIPAL SOLUTIONS</strong>
            <small>Technology Ltd · Tema, Ghana</small>
          </span>
        </a>
        <nav className="topbar__nav" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="topbar__cta" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer noopener">
          WhatsApp
        </a>
      </header>

      <main id="top">
        {/* ---------------- Hero ---------------- */}
        <section className="hero wrap">
          <div className="hero__intro" data-reveal>
            <span className="eyebrow">Portfolio · 2022—2026</span>
            <h1 className="hero__title">
              Work that ships.
              <br />
              Brands that <em>stay</em>.
            </h1>
            <p className="hero__lede">
              {projects.length} selected projects from a Tema studio building websites, brands
              and apps for businesses across Ghana — from data platforms and SMS systems to
              identity work for schools and startups.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">
                Browse the work
              </a>
              <a
                className="btn btn--ghost"
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <aside className="hero__stats" data-reveal>
            <div className="stat">
              <span className="stat__value">{projects.length}</span>
              <span className="stat__label">Projects delivered</span>
            </div>
            <div className="stat">
              <span className="stat__value">15</span>
              <span className="stat__label">Web platforms built</span>
            </div>
            <div className="stat">
              <span className="stat__value">23</span>
              <span className="stat__label">Design pieces</span>
            </div>
            <div className="stat stat--wide">
              <span className="stat__value">5.0</span>
              <span className="stat__label">Average client rating</span>
            </div>
          </aside>

          <figure className="hero__feature" data-reveal>
            <button
              type="button"
              className="hero__feature-btn"
              onClick={() => setOpenId(featured.id)}
              aria-label={`Open featured project: ${featured.title}`}
            >
              <ProjectImage project={featured} className="hero__feature-img" priority />
              <figcaption className="hero__feature-cap">
                <span className="eyebrow">Featured</span>
                <strong>{featured.title}</strong>
                <span>{featured.blurb}</span>
              </figcaption>
            </button>
          </figure>
        </section>

        {/* ---------------- Marquee ---------------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="marquee__group">
                <span>Web Development</span>
                <i>✳</i>
                <span>Brand Identity</span>
                <i>✳</i>
                <span>Mobile Apps</span>
                <i>✳</i>
                <span>Bulk SMS</span>
                <i>✳</i>
                <span>Data Platforms</span>
                <i>✳</i>
                <span>Graphic Design</span>
                <i>✳</i>
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- Work index ---------------- */}
        <section id="work" className="work wrap">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">Selected work</span>
              <h2>The index</h2>
            </div>
            <p>
              Filter by discipline or search by name. Every project opens into a detail view —
              desktops, phones and print all in one place.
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
                All <span>{categoryCounts.all}</span>
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === category.id}
                  className={filter === category.id ? 'is-active' : ''}
                  onClick={() => setFilter(category.id)}
                >
                  {category.label} <span>{categoryCounts[category.id]}</span>
                </button>
              ))}
            </div>

            <label className="search">
              <span className="visually-hidden">Search projects</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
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
            {filter !== 'all' && ` · ${CATEGORIES.find((c) => c.id === filter)?.label}`}
          </p>

          <div className="grid">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setOpenId} />
            ))}
          </div>

          {visible.length === 0 && (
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

        {/* ---------------- Services ---------------- */}
        <section id="services" className="services">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <div>
                <span className="eyebrow">Capabilities</span>
                <h2>What we do</h2>
              </div>
              <p>
                End-to-end digital work for Ghanaian businesses — from the first sketch of a logo
                to the systems running behind it.
              </p>
            </div>

            <ul className="service-grid">
              {SERVICES.map((service, index) => (
                <li
                  key={service.title}
                  className="service"
                  data-reveal
                  data-delay={REVEAL_DELAYS[index % REVEAL_DELAYS.length]}
                >
                  <span className="service__num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- Process ---------------- */}
        <section id="process" className="process wrap">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">How it works</span>
              <h2>Idea to launch</h2>
            </div>
            <p>Four steps, no mystery. You always know what is happening and what comes next.</p>
          </div>

          <ol className="process-list">
            {PROCESS.map((item) => (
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

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="contact">
          <div className="wrap contact__inner">
            <div className="contact__copy" data-reveal>
              <span className="eyebrow">Start a project</span>
              <h2>
                Want us to build
                <br />
                yours next?
              </h2>
              <p>
                Tell us what you are working on. We reply within 24 hours, usually much sooner.
              </p>
              <div className="contact__actions">
                <a className="btn btn--solid" href={CONTACT.whatsappHref} target="_blank" rel="noreferrer noopener">
                  Chat on WhatsApp
                </a>
                <a className="btn btn--ghost" href={`mailto:${CONTACT.email}`}>
                  Email the studio
                </a>
              </div>
            </div>

            <dl className="contact__details" data-reveal>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer noopener">
                    {CONTACT.whatsapp}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>
                  {CONTACT.address}
                  <br />
                  {CONTACT.postal}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span className="footer__mark">FRIPAL SOLUTIONS</span>
          <span className="footer__note">
            Portfolio page · {new Date().getFullYear()} · Built in Tema, Ghana
          </span>
          <a href={CONTACT.site} target="_blank" rel="noreferrer noopener" className="footer__link">
            fripalsolutions.online
          </a>
        </div>
      </footer>

      {openProject && (
        <Lightbox
          project={openProject}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </div>
  );
}
