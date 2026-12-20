import { Link } from 'react-router-dom';
import { useSite } from '../lib/SiteContext';
import { whatsappLink } from '../lib/nav';

/**
 * Reusable closing call to action used at the foot of the inner pages.
 */
export default function ContactBand({ eyebrow = 'Start a project', title, body }) {
  const { content } = useSite();
  const { contact, whatsappNumber } = content;
  const cta = whatsappLink(contact || { whatsappNumber });

  return (
    <section className="contact-block">
      <div className="wrap contact__inner">
        <div className="contact__copy" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          {body && <p>{body}</p>}
          <div className="contact__actions">
            <Link className="btn btn--solid" to="/contact">
              Start a project
            </Link>
            <a className="btn btn--ghost" href={cta} target="_blank" rel="noreferrer noopener">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
