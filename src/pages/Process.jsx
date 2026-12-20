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
        lede="We discuss the brief, agree on the scope and schedule, then make and deliver the work."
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

      <ContactBand />
    </>
  );
}
