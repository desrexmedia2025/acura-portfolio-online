import { Link } from 'react-router-dom';
import { useSite } from '../lib/SiteContext';
import { NAV_LINKS, whatsappLink } from '../lib/nav';
import Icon from './Icon';

const SOCIAL_ICONS = {
  tiktok: 'M16.5 3h-2.8v12.2a2.6 2.6 0 1 1-2.2-2.6V9.7a5.6 5.6 0 1 0 5 5.6V8.9a6.4 6.4 0 0 0 3.5 1V7a3.7 3.7 0 0 1-3.5-4Z',
  instagram:
    'M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6ZM4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z',
  facebook: 'M14 8.5V6.7c0-.7.2-1.2 1.3-1.2H17V2.6h-2.4c-2.7 0-3.7 1.5-3.7 3.8v2.1H9V12h1.9v9H14v-9h2.3l.3-3.5H14Z',
  behance:
    'M2.5 5.5h5.2c1.9 0 3.1.9 3.1 2.5 0 1-.5 1.7-1.3 2.1 1.1.3 1.8 1.2 1.8 2.5 0 1.8-1.4 2.9-3.5 2.9H2.5v-10Zm2.4 4h2.3c.8 0 1.3-.4 1.3-1.1s-.5-1-1.3-1H4.9v2.1Zm0 4.2h2.5c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2H4.9v2.4ZM15 8.6h5.5v1.5H15V8.6Zm2.7 1.6c1.9 0 3.2 1.3 3.2 3.4v.5h-5.4c.1 1 .8 1.6 1.8 1.6.8 0 1.3-.3 1.6-.8l1.8.9c-.7 1.2-1.9 1.9-3.5 1.9-2.3 0-4-1.6-4-3.9s1.7-3.6 3.9-3.6h.6Zm-2.1 2.5h3.2c-.1-.8-.6-1.2-1.5-1.2-.8 0-1.4.4-1.7 1.2Z',
};

function socialIcon(label = '') {
  const key = label.toLowerCase().replace(/\s/g, '');
  return SOCIAL_ICONS[key] || null;
}

export default function Footer() {
  const { content } = useSite();
  const { brand, footerNote, contact } = content;
  const year = new Date().getFullYear();
  const socials = contact.socials?.filter((s) => s.href) || [];

  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Link className="brand" to="/">
            <span className="brand__mark" aria-hidden="true">
              {brand.logoText?.slice(0, 1) || 'A'}
            </span>
            <span className="brand__text">
              <strong>{brand.logoText}</strong>
              <b>{brand.logoSub}</b>
            </span>
          </Link>
          <p>{brand.name} builds the look and the launch — brand, web, photo and film under one roof in {brand.location}.</p>
          {socials.length > 0 && (
            <ul className="footer__socials">
              {socials.map((s) => {
                const path = socialIcon(s.label);
                return (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={s.label}>
                      {path ? (
                        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                          <path d={path} />
                        </svg>
                      ) : (
                        <Icon name="user" size={17} />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav className="footer__col" aria-label="Quick links">
          <h3>Quick links</h3>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/#work">Portfolio</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Services">
          <h3>Services</h3>
          <ul>
            {(content.coreServices?.items || []).map((s) => (
              <li key={s.title}>
                <Link to="/services">{s.title}</Link>
              </li>
            ))}
            {(content.everyday?.items || []).slice(0, 2).map((s) => (
              <li key={s.title}>
                <Link to="/services">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Contact us</h3>
          <ul className="footer__contact">
            {contact.email && (
              <li>
                <Icon name="chat" size={15} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {contact.phone && (
              <li>
                <Icon name="mobile" size={15} />
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
              </li>
            )}
            {contact.address && (
              <li>
                <Icon name="shield" size={15} />
                <span>{contact.address}</span>
              </li>
            )}
            <li>
              <Icon name="check" size={15} />
              <a href={whatsappLink(contact)} target="_blank" rel="noreferrer noopener">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap footer__bar">
        <span>
          © {year} {brand.name}. All rights reserved.
        </span>
        <span className="footer__note">{footerNote}</span>
      </div>
    </footer>
  );
}
