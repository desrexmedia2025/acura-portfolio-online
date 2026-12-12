import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * Home hero: badge, headline, trust line on the left, a floating card deck on
 * the right. Mirrors the reference layout while keeping the studio palette.
 */
export default function Hero({ hero, whatsappHref }) {
  const primary = hero.primaryCta || {};
  const secondary = hero.secondaryCta || {};
  const isExternal = /^(https?:|mailto:|tel:)/.test(primary.href || '');

  return (
    <section className="hero-wrap">
      <div className="wrap hero2">
        <div className="hero2__copy" data-reveal>
          {hero.badge && (
            <span className="hero2__badge">
              <Icon name="bolt" size={14} />
              {hero.badge}
            </span>
          )}

          <h1 className="hero2__title">
            {hero.titleLead} <em>{hero.titleEm}</em> {hero.titleTail}
          </h1>

          <p className="hero2__lede">{hero.lede}</p>

          <div className="hero2__actions">
            {isExternal ? (
              <a className="btn btn--solid" href={primary.href}>
                <Icon name="bolt" size={16} />
                {primary.label || 'Start a project'}
              </a>
            ) : (
              <Link className="btn btn--solid" to={primary.href || '/contact'}>
                <Icon name="bolt" size={16} />
                {primary.label || 'Start a project'}
              </Link>
            )}
            <a className="btn btn--outline" href="#work">
              <Icon name="growth" size={16} />
              {secondary.label || 'View Portfolio'}
            </a>
          </div>

          {hero.trust?.length > 0 && (
            <ul className="hero2__trust">
              {hero.trust.map((item) => (
                <li key={item.label}>
                  <Icon name={item.icon || 'check'} size={16} />
                  {item.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero2__deck" data-reveal>
          {hero.floatingBadge && (
            <span className="hero2__float hero2__float--tl">
              <Icon name="check" size={14} />
              {hero.floatingBadge}
            </span>
          )}

          <div className="hero2__cards">
            {hero.cards?.map((card) => (
              <article className="mini-card" key={card.title}>
                <span className="mini-card__icon">
                  <Icon name={card.icon} size={22} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.note}</p>
              </article>
            ))}
          </div>

          {hero.ratingBadge && (
            <span className="hero2__float hero2__float--br">
              <Icon name="star" size={14} />
              {hero.ratingBadge}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
