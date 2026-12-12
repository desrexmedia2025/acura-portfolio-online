import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import ContactBand from '../components/ContactBand';
import { useSite } from '../lib/SiteContext';

export default function AboutPage() {
  const { content } = useSite();
  const { about } = content;

  return (
    <>
      <PageHead
        eyebrow={about.eyebrow}
        title={about.title}
        lede={about.body}
        actions={
          <Link className="btn btn--ghost" to="/process">
            See how we work
          </Link>
        }
      />

      <section className="about wrap">
        <div className="about__points">
          {about.points?.map((point, i) => (
            <div
              className="about__point"
              key={point.title}
              data-reveal
              data-delay={['', 'd1', 'd2'][i]}
            >
              <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactBand
        eyebrow="Say hello"
        title="Work with a team that keeps it all in house."
        body="Brand, code and camera under one roof — one brief, one point of view, nothing lost in handover."
      />
    </>
  );
}
