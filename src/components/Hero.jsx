import Icon from './Icon';
import CtaLink from './CtaLink';

/**
 * Editorial hero. Type-led and left-aligned, with an index ledger standing in
 * for a card deck: numbered rows, hairlines, no boxes.
 */
export default function Hero({ hero }) {
  const primary = hero.primaryCta || {};
  const secondary = hero.secondaryCta || {};

  return (
    <section className="hero-wrap">
      <div className="wrap hero2">
        <div className="hero2__copy" data-reveal>
          {hero.badge && (
            <span className="hero2__kicker">
              <span className="hero2__kicker-num">01</span>
              {hero.badge}
            </span>
          )}

          <h1 className="hero2__title">
            {hero.titleLead} <em>{hero.titleEm}</em> {hero.titleTail}
          </h1>

          <p className="hero2__lede">{hero.lede}</p>

          <div className="hero2__actions">
            <CtaLink
              className="btn btn--solid"
              cta={primary}
              fallbackLabel="Start a Project"
              fallbackHref="/contact"
            />
            <CtaLink
              className="btn btn--line"
              cta={secondary}
              fallbackLabel="View Portfolio"
              fallbackHref="#work"
            />
          </div>

          {hero.trust?.length > 0 && (
            <ul className="hero2__trust">
              {hero.trust.map((item) => (
                <li key={item.label}>
                  <Icon name={item.icon || 'check'} size={14} />
                  {item.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero2__ledger" data-reveal>
          {hero.floatingBadge && (
            <span className="hero2__stamp">
              <Icon name="check" size={13} />
              {hero.floatingBadge}
            </span>
          )}

          <ol className="ledger">
            {hero.cards?.map((card, i) => (
              <li className="ledger__row" key={card.title}>
                <span className="ledger__num">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={card.icon} size={19} className="ledger__icon" />
                <span className="ledger__body">
                  <strong>{card.title}</strong>
                  <span>{card.note}</span>
                </span>
              </li>
            ))}
          </ol>

          {hero.ratingBadge && (
            <span className="hero2__stamp hero2__stamp--bottom">
              <Icon name="star" size={13} />
              {hero.ratingBadge}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
