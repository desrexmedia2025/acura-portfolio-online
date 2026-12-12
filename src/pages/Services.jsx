import PageHead from '../components/PageHead';
import ContactBand from '../components/ContactBand';
import { useSite } from '../lib/SiteContext';

export default function ServicesPage() {
  const { content } = useSite();
  const { services } = content;

  return (
    <>
      <PageHead
        eyebrow="Capabilities"
        title="What we do"
        lede="Media and technology under one roof — from the first sketch of a logo to the film that launches it."
      />

      <section className="services">
        <div className="wrap">
          <ul className="service-grid">
            {services.map((service, i) => (
              <li key={service.title} className="service" data-reveal>
                <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand
        eyebrow="Next step"
        title="Not sure which one you need?"
        body="Tell us what you are building and we will tell you what it takes — no obligation, no jargon."
      />
    </>
  );
}
