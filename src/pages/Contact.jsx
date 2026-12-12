import PageHead from '../components/PageHead';
import { useSite } from '../lib/SiteContext';
import { whatsappLink } from '../lib/nav';

export default function ContactPage() {
  const { content } = useSite();
  const { contact } = content;
  const whatsappHref = whatsappLink(contact);

  return (
    <>
      <PageHead eyebrow={contact.eyebrow} title={contact.title} lede={contact.body} />

      <section className="contact contact--page">
        <div className="wrap contact__inner">
          <div className="contact__copy" data-reveal>
            <div className="contact__actions">
              <a
                className="btn btn--solid"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
              >
                Chat on WhatsApp
              </a>
              {contact.email && (
                <a className="btn btn--ghost" href={`mailto:${contact.email}`}>
                  Email the studio
                </a>
              )}
            </div>
          </div>

          <dl className="contact__details" data-reveal>
            {contact.email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
            )}
            {contact.phone && (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                </dd>
              </div>
            )}
            {contact.whatsapp && (
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={whatsappHref} target="_blank" rel="noreferrer noopener">
                    {contact.whatsapp}
                  </a>
                </dd>
              </div>
            )}
            {contact.address && (
              <div>
                <dt>Studio</dt>
                <dd>{contact.address}</dd>
              </div>
            )}
            {contact.socials?.filter((s) => s.href).length > 0 && (
              <div>
                <dt>Social</dt>
                <dd className="contact__socials">
                  {contact.socials
                    .filter((s) => s.href)
                    .map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener">
                        {s.label}
                      </a>
                    ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>
    </>
  );
}
