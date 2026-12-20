import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * Home "core services" band — three large cards, the middle one inverted,
 * matching the reference.
 */
export default function ServicesSection({ data }) {
  return (
    <section className="core">
      <div className="wrap">
        <header className="sec-head sec-head--center" data-reveal>
          {data.eyebrow && <span className="pill">{data.eyebrow}</span>}
          <h2 className="sec-head__title">
            {data.title} <em>{data.titleEm}</em>
          </h2>
          {data.lede && <p className="sec-head__lede">{data.lede}</p>}
        </header>

        <div className="core__grid">
          {data.items?.map((item, i) => (
            <article
              key={item.title}
              className={`core-card ${i === 1 ? 'is-featured' : ''}`}
              data-reveal="scale"
              data-delay={['', 'd1', 'd2'][i]}
            >
              <span className="core-card__icon">
                <Icon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link className="core-card__link" to="/services">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
