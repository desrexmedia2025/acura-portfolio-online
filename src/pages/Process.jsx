import PageHead from '../components/PageHead';
import ContactBand from '../components/ContactBand';
import { useSite } from '../lib/SiteContext';

export default function ProcessPage() {
  const { content } = useSite();
  const { process } = content;

  return (
    <>
      <PageHead
        eyebrow="How it works"
        title="Idea to launch"
        lede="Four steps, no mystery. You always know what is happening and what comes next."
      />

      <section className="process wrap">
        <ol className="process-list">
          {process.map((item) => (
            <li key={item.step} className="process-item" data-reveal>
              <span className="process-item__step">{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ContactBand
        eyebrow="Ready when you are"
        title="Start with step one."
        body="Tell us what you are working on. We reply within 24 hours, usually much sooner."
      />
    </>
  );
}
