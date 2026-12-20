import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../lib/useReveal';
import { categoryLabel, useSite } from '../lib/SiteContext';
import ProjectCard from '../components/ProjectCard';
import Lightbox from '../components/Lightbox';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import EverydayServices from '../components/EverydayServices';
import Faq from '../components/Faq';
import ContactBand from '../components/ContactBand';

export default function Home() {
  const { content, projects, categories, loading } = useSite();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const inFilter = filter === 'all' || project.category === filter;
      const inQuery =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.scope?.toLowerCase().includes(q) ||
        categoryLabel(project.category, categories).toLowerCase().includes(q);
      return inFilter && inQuery;
    });
  }, [projects, filter, query, categories]);

  useReveal([visible.length, filter, loading]);

  const counts = useMemo(() => {
    const base = { all: projects.length };
    categories.forEach((category) => {
      base[category.id] = projects.filter((project) => project.category === category.id).length;
    });
    return base;
  }, [projects, categories]);

  const openIndex = projects.findIndex((project) => project.id === openId);
  const openProject = openIndex >= 0 ? projects[openIndex] : null;
  const step = (delta) => {
    if (openIndex < 0 || !projects.length) return;
    setOpenId(projects[(openIndex + delta + projects.length) % projects.length].id);
  };

  const { hero, services, coreServices, everyday, faq, portfolio } = content;

  return (
    <>
      <Hero hero={hero} />
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((i) => (
            <span key={i} className="marquee__group">
              {services.map((service) => (
                <span key={service.title} className="marquee__pair">
                  <span>{service.title}</span>
                  <i>✳</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="work wrap">
        <header className="section-head" data-reveal>
          <div>
            <span className="eyebrow">{portfolio.eyebrow}</span>
            <h2>{portfolio.title}</h2>
          </div>
          <p>{portfolio.body}</p>
        </header>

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
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects…"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <span aria-hidden="true">×</span>
              </button>
            )}
          </label>
        </div>

        <p className="result-count" role="status" aria-live="polite">
          Showing <strong>{visible.length}</strong> of {projects.length} projects
          {filter !== 'all' && ` · ${categoryLabel(filter)}`}
        </p>

        {loading ? (
          <div className="grid" aria-label="Loading projects">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div key={index} className="card-skeleton" aria-hidden="true" />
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

      <ServicesSection data={coreServices} />
      <EverydayServices data={everyday} />
      <Faq data={faq} />
      <ContactBand />

      <section className="home__next wrap">
        <div className="home__next-copy" data-reveal>
          <span className="eyebrow">Explore</span>
          <h2>More about the studio</h2>
          <p>Read about the services, the people behind the work and how projects run.</p>
        </div>
        <div className="home__next-links" data-reveal>
          <Link to="/services"><span className="eyebrow">01</span>Services<span aria-hidden="true">→</span></Link>
          <Link to="/about"><span className="eyebrow">02</span>About<span aria-hidden="true">→</span></Link>
          <Link to="/process"><span className="eyebrow">03</span>Process<span aria-hidden="true">→</span></Link>
          <Link to="/contact"><span className="eyebrow">04</span>Contact<span aria-hidden="true">→</span></Link>
        </div>
      </section>

      {openProject && (
        <Lightbox
          project={openProject}
          total={projects.length}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </>
  );
}
