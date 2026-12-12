import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * Editorial service rows: big numerals, a rule between each, and the copy
 * revealed on the right. No cards, no shadows.
 */
export default function ServicesSection({ data }) {
  return (
    <section className="core">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div>
            {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
            <h2 className="sec-head__title">
              {data.title} <em>{data.titleEm}</em>
            </h2>
          </div>
          {data.lede && <p className="sec-head__lede">{data.lede}</p>}
        </header>

        <div className="core__rows">
          {data.items?.map((item, i) => (
            <article className="core-row" key={item.title} data-reveal>
              <span className="core-row__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="core-row__icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3 className="core-row__title">{item.title}</h3>
              <p className="core-row__body">{item.body}</p>
              <Link className="core-row__link" to="/services" aria-label={`${item.title} — learn more`}>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
