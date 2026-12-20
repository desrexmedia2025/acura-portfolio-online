import { useState } from 'react';

/** Accessible single-open accordion. */
export default function Faq({ data }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq">
      <div className="wrap">
        <header className="sec-head sec-head--center" data-reveal="clip">
          {data.eyebrow && <span className="pill">{data.eyebrow}</span>}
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
                    <span>{item.q}</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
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
