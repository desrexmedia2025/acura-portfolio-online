import { useState } from 'react';

/**
 * Editorial FAQ: numbered questions on hairline rules, no boxes or borders
 * around the list itself.
 */
export default function Faq({ data }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq">
      <div className="wrap faq__inner">
        <header className="faq__head" data-reveal>
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="sec-head__title">
            {data.title} <em>{data.titleEm}</em>
          </h2>
          {data.lede && <p className="sec-head__lede">{data.lede}</p>}
        </header>

        <div className="faq__list">
          {data.items?.map((item, i) => {
            const isOpen = open === i;
            return (
              <article className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq__q">{item.q}</span>
                    <span className="faq__toggle" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__panel" id={`faq-panel-${i}`} hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
