import { useState } from 'react';
import { Link } from 'react-router-dom';
import ContactBand from '../components/ContactBand';
import Icon from '../components/Icon';
import { useSite } from '../lib/SiteContext';
import { whatsappLink } from '../lib/nav';

/**
 * Services page: a filter strip of every discipline, then one alternating
 * row per service — media panel on one side, copy and capability chips on
 * the other.
 */
export default function ServicesPage() {
  const { content } = useSite();
  const { services, contact } = content;
  const [active, setActive] = useState('all');

  const list = services || [];
  const shown = active === 'all' ? list : list.filter((s) => s.title === active);

  return (
    <>
      <header className="wrap svc-head">
        <div className="svc-head__copy" data-reveal>
          <span className="pill">
            <Icon name="bolt" size={13} />
            What we offer
          </span>
          <h1 className="svc-head__title">
            Our <em>Services</em>
          </h1>
          <p className="svc-head__lede">
            Six disciplines under one roof — brand, code and camera in the same studio, so nothing
            gets lost between a design, a build and the shoot that sells it.
          </p>
        </div>

        <ul className="svc-filter" aria-label="Filter services">
          <li>
            <button
              type="button"
              className={`svc-chip ${active === 'all' ? 'is-active' : ''}`}
              aria-pressed={active === 'all'}
              onClick={() => setActive('all')}
            >
              All services
            </button>
          </li>
          {list.map((service) => (
            <li key={service.title}>
              <button
                type="button"
                className={`svc-chip ${active === service.title ? 'is-active' : ''}`}
                aria-pressed={active === service.title}
                onClick={() => setActive(service.title)}
              >
                <Icon name={service.icon} size={15} />
                {service.title}
              </button>
            </li>
          ))}
        </ul>
      </header>

      <div className="wrap svc-list">
        {shown.map((service, i) => {
          const index = list.findIndex((s) => s.title === service.title);
          return (
            <article
              className={`svc-row ${i % 2 === 1 ? 'is-flipped' : ''}`}
              key={service.title}
              id={`svc-${index + 1}`}
            >
              <div className="svc-row__media" data-reveal="scale">
                <span className="svc-row__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="svc-row__icon">
                  <Icon name={service.icon} size={40} />
                </span>
                <span className="svc-row__label">{service.title}</span>
              </div>

              <div className="svc-row__body" data-reveal>
                <span className="svc-row__eyebrow">
                  Service {String(index + 1).padStart(2, '0')}
                </span>
                <h2>{service.title}</h2>
                <p className="svc-row__note">{service.note}</p>
                {service.detail && <p className="svc-row__detail">{service.detail}</p>}

                {service.features?.length > 0 && (
                  <ul className="svc-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <Icon name="check" size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="svc-row__actions">
                  <a
                    className="btn btn--solid"
                    href={whatsappLink(contact)}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Get a quote
                  </a>
                  <Link className="btn btn--outline" to="/contact">
                    Ask about this
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ContactBand
        eyebrow="Next step"
        title="Not sure which one you need?"
        body="Tell us what you are building and we will tell you what it takes — no obligation, no jargon."
      />
    </>
  );
}
