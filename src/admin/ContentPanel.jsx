import { useEffect, useState } from 'react';
import { saveContent } from '../lib/api';
import { ICON_LABELS } from '../components/Icon';
import { Area, ImageField, ListField, Repeatable, Select, Text } from './fields';

export default function ContentPanel({ content, onSaved, notify }) {
  const [draft, setDraft] = useState(content);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setDraft(content);
    setDirty(false);
  }, [content]);

  const set = (path, value) => {
    setDirty(true);
    setDraft((prev) => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      let cursor = next;
      keys.slice(0, -1).forEach((k) => {
        cursor[k] = cursor[k] ?? {};
        cursor = cursor[k];
      });
      cursor[keys.at(-1)] = value;
      return next;
    });
  };

  const save = async () => {
    setSaving(true);
    try {
      await saveContent(draft);
      await onSaved();
      setDirty(false);
      notify('Site content saved — the live page is updated.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <h2>Site content</h2>
          <p>Every headline, service and contact detail on the public page.</p>
        </div>
        <button className="btn btn--solid btn--sm" onClick={save} disabled={saving || !dirty}>
          {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
        </button>
      </div>

      <div className="panel__scroll">
        <section className="group">
          <h3>Brand</h3>
          <div className="grid-2">
            <Text label="Studio name" value={draft.brand?.name} onChange={(v) => set('brand.name', v)} />
            <Text label="Location" value={draft.brand?.location} onChange={(v) => set('brand.location', v)} />
            <Text label="Logo text" value={draft.brand?.logoText} onChange={(v) => set('brand.logoText', v)} />
            <Text label="Logo subtitle" value={draft.brand?.logoSub} onChange={(v) => set('brand.logoSub', v)} />
          </div>
        </section>

        <section className="group">
          <h3>Hero</h3>
          <div className="grid-2">
            <Text label="Eyebrow" value={draft.hero?.eyebrow} onChange={(v) => set('hero.eyebrow', v)} />
            <Text label="Accent word (italic)" value={draft.hero?.titleEm} onChange={(v) => set('hero.titleEm', v)} />
            <Text label="Title — first part" value={draft.hero?.titleLead} onChange={(v) => set('hero.titleLead', v)} />
            <Text label="Title — last part" value={draft.hero?.titleTail} onChange={(v) => set('hero.titleTail', v)} />
          </div>
          <Area label="Intro paragraph" value={draft.hero?.lede} onChange={(v) => set('hero.lede', v)} />
          <div className="grid-2">
            <Text label="Primary button label" value={draft.hero?.primaryCta?.label} onChange={(v) => set('hero.primaryCta.label', v)} />
            <Text label="Primary button link" value={draft.hero?.primaryCta?.href} onChange={(v) => set('hero.primaryCta.href', v)} />
            <Text label="Secondary button label" value={draft.hero?.secondaryCta?.label} onChange={(v) => set('hero.secondaryCta.label', v)} />
            <Text label="Secondary button link" value={draft.hero?.secondaryCta?.href} onChange={(v) => set('hero.secondaryCta.href', v)} />
          </div>
          <ImageField
            label="Hero image"
            value={draft.hero?.heroImage}
            onChange={(v) => set('hero.heroImage', v)}
            notify={notify}
            hint="Leave empty to hide the large image under the hero."
          />
          <Text label="Hero image caption" value={draft.hero?.heroImageCaption} onChange={(v) => set('hero.heroImageCaption', v)} />

          <Repeatable
            label="Hero stats"
            items={draft.hero?.stats}
            addLabel="Add stat"
            blank={{ value: '', label: '' }}
            onChange={(items) => set('hero.stats', items)}
            render={(item, i, update) => (
              <div className="grid-2">
                <Text label="Value" value={item.value} onChange={(v) => update({ value: v })} />
                <Text label="Label" value={item.label} onChange={(v) => update({ label: v })} />
              </div>
            )}
          />
        </section>

        <section className="group">
          <h3>About</h3>
          <Text label="Eyebrow" value={draft.about?.eyebrow} onChange={(v) => set('about.eyebrow', v)} />
          <Text label="Title" value={draft.about?.title} onChange={(v) => set('about.title', v)} />
          <Area label="Body" value={draft.about?.body} onChange={(v) => set('about.body', v)} />
          <Repeatable
            label="Studio points"
            items={draft.about?.points}
            addLabel="Add point"
            blank={{ title: '', body: '' }}
            onChange={(items) => set('about.points', items)}
            render={(item, i, update) => (
              <>
                <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                <Area label="Body" rows={2} value={item.body} onChange={(v) => update({ body: v })} />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>Portfolio introduction</h3>
          <Text label="Eyebrow" value={draft.portfolio?.eyebrow} onChange={(v) => set('portfolio.eyebrow', v)} />
          <Text label="Title" value={draft.portfolio?.title} onChange={(v) => set('portfolio.title', v)} />
          <Area label="Description" rows={2} value={draft.portfolio?.body} onChange={(v) => set('portfolio.body', v)} />
        </section>

        <section className="group">
          <h3>Project filters</h3>
          <p className="hint">
            The labels on the filter chips above the work grid. The id stays fixed so existing
            projects keep their category — change the label freely.
          </p>
          <Repeatable
            label="Filter chips"
            items={draft.categories}
            addLabel="Add filter"
            blank={{ id: '', label: '' }}
            onChange={(items) => set('categories', items)}
            render={(item, i, update) => (
              <div className="grid-2">
                <Text label="Label" value={item.label} onChange={(v) => update({ label: v })} />
                <Text
                  label="Id"
                  value={item.id}
                  onChange={(v) => update({ id: v.trim().toLowerCase().replace(/\s+/g, '-') })}
                  hint="Matches the project's category."
                />
              </div>
            )}
          />
        </section>

        <section className="group">
          <h3>Services</h3>
          <Repeatable
            label="Disciplines"
            items={draft.services}
            addLabel="Add service"
            blank={{ icon: 'star', title: '', note: '', detail: '', features: [] }}
            onChange={(items) => set('services', items)}
            render={(item, i, update) => (
              <>
                <div className="grid-2">
                  <Select label="Icon" value={item.icon} options={ICON_LABELS} onChange={(v) => update({ icon: v })} />
                  <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                </div>
                <Text label="One-line note" value={item.note} onChange={(v) => update({ note: v })} />
                <Area label="Detail" rows={2} value={item.detail} onChange={(v) => update({ detail: v })} />
                <ListField
                  label="Feature chips"
                  rows={4}
                  value={item.features}
                  onChange={(v) => update({ features: v })}
                  hint="One per line — these become the ticked chips on the services page."
                />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>Process</h3>
          <Repeatable
            label="Steps"
            items={draft.process}
            addLabel="Add step"
            blank={{ step: '01', title: '', body: '' }}
            onChange={(items) => set('process', items)}
            render={(item, i, update) => (
              <>
                <div className="grid-2">
                  <Text label="Step number" value={item.step} onChange={(v) => update({ step: v })} />
                  <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                </div>
                <Area label="Body" rows={2} value={item.body} onChange={(v) => update({ body: v })} />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>Contact</h3>
          <div className="grid-2">
          <Text label="Eyebrow" value={draft.contact?.eyebrow} onChange={(v) => set('contact.eyebrow', v)} />
          <Text label="Title" value={draft.contact?.title} onChange={(v) => set('contact.title', v)} />
          <Text label="CTA eyebrow" value={draft.contact?.ctaEyebrow} onChange={(v) => set('contact.ctaEyebrow', v)} />
          <Text label="CTA title" value={draft.contact?.ctaTitle} onChange={(v) => set('contact.ctaTitle', v)} />
            <Text label="Email" value={draft.contact?.email} onChange={(v) => set('contact.email', v)} />
            <Text label="Phone (display)" value={draft.contact?.phone} onChange={(v) => set('contact.phone', v)} />
            <Text
              label="WhatsApp number (digits only)"
              value={draft.contact?.whatsappNumber}
              onChange={(v) => set('contact.whatsappNumber', v)}
              hint="Used to build wa.me links, e.g. 233200000000"
            />
            <Text label="WhatsApp (display)" value={draft.contact?.whatsapp} onChange={(v) => set('contact.whatsapp', v)} />
            <Text label="Address" value={draft.contact?.address} onChange={(v) => set('contact.address', v)} />
          </div>
          <Area label="Contact paragraph" rows={2} value={draft.contact?.body} onChange={(v) => set('contact.body', v)} />
          <Area label="CTA paragraph" rows={2} value={draft.contact?.ctaBody} onChange={(v) => set('contact.ctaBody', v)} />
          <Repeatable
            label="Social links"
            items={draft.contact?.socials}
            addLabel="Add social"
            blank={{ label: '', href: '' }}
            onChange={(items) => set('contact.socials', items)}
            render={(item, i, update) => (
              <div className="grid-2">
                <Text label="Label" value={item.label} onChange={(v) => update({ label: v })} />
                <Text label="URL" value={item.href} onChange={(v) => update({ href: v })} />
              </div>
            )}
          />
        </section>

        <section className="group">
          <h3>SEO &amp; footer</h3>
          <Text label="Browser title" value={draft.seo?.title} onChange={(v) => set('seo.title', v)} />
          <Area label="Meta description" rows={3} value={draft.seo?.description} onChange={(v) => set('seo.description', v)} />
          <Text label="Footer note" value={draft.footerNote} onChange={(v) => set('footerNote', v)} />
        </section>
      </div>

      <div className="panel__foot">
        <button className="btn btn--solid" onClick={save} disabled={saving || !dirty}>
          {saving ? 'Saving…' : dirty ? 'Save changes' : 'All changes saved'}
        </button>
      </div>
    </div>
  );
}
