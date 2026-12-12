import { Link } from 'react-router-dom';
import Icon from './Icon';

/** Compact icon grid for the wider everyday offering. */
export default function EverydayServices({ data }) {
  return (
    <section className="everyday">
      <div className="wrap">
        <header className="sec-head sec-head--center" data-reveal>
          {data.eyebrow && <span className="pill">{data.eyebrow}</span>}
          <h2 className="sec-head__title">
            {data.title} <em>{data.titleEm}</em>
          </h2>
          {data.lede && <p className="sec-head__lede">{data.lede}</p>}
        </header>

        <div className="everyday__grid">
          {data.items?.map((item, i) => (
            <article
              className="every-card"
              key={item.title}
              data-reveal="scale"
              data-delay={['', 'd1', 'd2'][i % 3]}
            >
              <span className="every-card__icon">
                <Icon name={item.icon} size={20} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="everyday__more" data-reveal>
          <Link className="btn btn--outline" to="/services">
            See all capabilities <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
