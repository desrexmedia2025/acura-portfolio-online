import { Link } from 'react-router-dom';
import { useSite } from '../lib/SiteContext';
import { NAV_LINKS } from '../lib/nav';

export default function Footer() {
  const { content } = useSite();
  const { brand, footerNote, contact } = content;

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span className="footer__mark">{brand.name?.toUpperCase()}</span>
        <span className="footer__note">
          {footerNote} · {new Date().getFullYear()}
        </span>
        <span className="footer__links">
          {NAV_LINKS.filter((l) => !l.home).map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          {contact.email && <a href={`mailto:${contact.email}`}>Email</a>}
          <Link to="/admin">Admin</Link>
        </span>
      </div>
    </footer>
  );
}
