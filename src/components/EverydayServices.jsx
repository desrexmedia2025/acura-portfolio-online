import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * Ledger grid — two columns of hairline rows rather than a card grid.
 */
export default function EverydayServices({ data }) {
  return (
    <section className="everyday">
      <div className="wrap everyday__inner">
        <header className="everyday__head" data-reveal>
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="sec-head__title">
            {data.title} <em>{data.titleEm}</em>
          </h2>
          {data.lede && <p className="sec-head__lede">{data.lede}</p>}
          <Link className="btn btn--line everyday__more" to="/services">
            All capabilities <span aria-hidden="true">→</span>
          </Link>
        </header>

        <ul className="ledger-list">
          {data.items?.map((item, i) => (
            <li className="ledger-item" key={item.title} data-reveal>
              <span className="ledger-item__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>
                  <Icon name={item.icon} size={16} />
                  {item.title}
                </h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
