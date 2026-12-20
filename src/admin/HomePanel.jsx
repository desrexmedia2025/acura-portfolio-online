import { useEffect, useState } from 'react';
import { saveContent } from '../lib/api';
import { Area, Repeatable, Select, Text } from './fields';
import { ICON_LABELS } from '../components/Icon';

/**
 * Controls everything that appears on the home page in the reference layout:
 * the hero deck, the three core services, the everyday services grid and the
 * FAQ accordion.
 */
export default function HomePanel({ content, onSaved, notify }) {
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
      notify('Home page saved — the live page is updated.');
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
          <h2>Home page</h2>
          <p>The hero, headline services, the full discipline list and the FAQ.</p>
        </div>
        <button className="btn btn--solid btn--sm" onClick={save} disabled={saving || !dirty}>
          {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
        </button>
      </div>

      <div className="panel__scroll">
        <section className="group">
          <h3>Hero</h3>
          <div className="grid-2">
            <Text label="Badge above the title" value={draft.hero?.badge} onChange={(v) => set('hero.badge', v)} />
            <Text
              label="Badge — top of the hero card deck"
              value={draft.hero?.floatingBadge}
              onChange={(v) => set('hero.floatingBadge', v)}
            />
          </div>
          <div className="grid-2">
            <Text label="Title — first part" value={draft.hero?.titleLead} onChange={(v) => set('hero.titleLead', v)} />
            <Text label="Title — accent word" value={draft.hero?.titleEm} onChange={(v) => set('hero.titleEm', v)} />
          </div>
          <Text label="Title — last part" value={draft.hero?.titleTail} onChange={(v) => set('hero.titleTail', v)} />
          <Area label="Intro paragraph" rows={3} value={draft.hero?.lede} onChange={(v) => set('hero.lede', v)} />

          <div className="grid-2">
            <Text label="Primary button label" value={draft.hero?.primaryCta?.label} onChange={(v) => set('hero.primaryCta.label', v)} />
            <Text
              label="Primary button link"
              value={draft.hero?.primaryCta?.href}
              onChange={(v) => set('hero.primaryCta.href', v)}
              hint="Use /contact for a page, or https://wa.me/… for an external link."
            />
            <Text label="Secondary button label" value={draft.hero?.secondaryCta?.label} onChange={(v) => set('hero.secondaryCta.label', v)} />
            <Text label="Badge — bottom of the hero card deck" value={draft.hero?.ratingBadge} onChange={(v) => set('hero.ratingBadge', v)} />
          </div>

          <Repeatable
            label="Trust points under the buttons"
            items={draft.hero?.trust}
            addLabel="Add point"
            blank={{ icon: 'check', label: '' }}
            onChange={(items) => set('hero.trust', items)}
            render={(item, i, update) => (
              <div className="grid-2">
                <Select label="Icon" value={item.icon} options={ICON_LABELS} onChange={(v) => update({ icon: v })} />
                <Text label="Label" value={item.label} onChange={(v) => update({ label: v })} />
              </div>
            )}
          />

          <Repeatable
            label="Hero cards (the 2×2 deck)"
            items={draft.hero?.cards}
            addLabel="Add card"
            blank={{ icon: 'star', title: '', note: '' }}
            onChange={(items) => set('hero.cards', items)}
            render={(item, i, update) => (
              <>
                <div className="grid-2">
                  <Select label="Icon" value={item.icon} options={ICON_LABELS} onChange={(v) => update({ icon: v })} />
                  <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                </div>
                <Text label="Short note" value={item.note} onChange={(v) => update({ note: v })} />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>Headline services</h3>
          <p className="group__hint">
            The three large cards. The <strong>second</strong> card is the dark one.
          </p>
          <div className="grid-2">
            <Text label="Eyebrow pill" value={draft.coreServices?.eyebrow} onChange={(v) => set('coreServices.eyebrow', v)} />
            <Text label="Lede" value={draft.coreServices?.lede} onChange={(v) => set('coreServices.lede', v)} />
            <Text label="Title" value={draft.coreServices?.title} onChange={(v) => set('coreServices.title', v)} />
            <Text label="Accent word" value={draft.coreServices?.titleEm} onChange={(v) => set('coreServices.titleEm', v)} />
          </div>
          <Repeatable
            label="Service cards"
            items={draft.coreServices?.items}
            addLabel="Add card"
            blank={{ icon: 'star', title: '', body: '' }}
            onChange={(items) => set('coreServices.items', items)}
            render={(item, i, update) => (
              <>
                <div className="grid-2">
                  <Select label="Icon" value={item.icon} options={ICON_LABELS} onChange={(v) => update({ icon: v })} />
                  <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                </div>
                <Area label="Body" rows={2} value={item.body} onChange={(v) => update({ body: v })} />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>Everything else we do</h3>
          <p className="group__hint">
            The full spread of studio capabilities. This is the list to keep honest — only
            put things here the studio can actually deliver.
          </p>
          <div className="grid-2">
            <Text label="Eyebrow pill" value={draft.everyday?.eyebrow} onChange={(v) => set('everyday.eyebrow', v)} />
            <Text label="Lede" value={draft.everyday?.lede} onChange={(v) => set('everyday.lede', v)} />
            <Text label="Title" value={draft.everyday?.title} onChange={(v) => set('everyday.title', v)} />
            <Text label="Accent word" value={draft.everyday?.titleEm} onChange={(v) => set('everyday.titleEm', v)} />
          </div>
          <Repeatable
            label="Capability cards"
            items={draft.everyday?.items}
            addLabel="Add service"
            blank={{ icon: 'star', title: '', body: '' }}
            onChange={(items) => set('everyday.items', items)}
            render={(item, i, update) => (
              <>
                <div className="grid-2">
                  <Select label="Icon" value={item.icon} options={ICON_LABELS} onChange={(v) => update({ icon: v })} />
                  <Text label="Title" value={item.title} onChange={(v) => update({ title: v })} />
                </div>
                <Area label="Body" rows={2} value={item.body} onChange={(v) => update({ body: v })} />
              </>
            )}
          />
        </section>

        <section className="group">
          <h3>FAQ</h3>
          <div className="grid-2">
            <Text label="Eyebrow pill" value={draft.faq?.eyebrow} onChange={(v) => set('faq.eyebrow', v)} />
            <Text label="Title" value={draft.faq?.title} onChange={(v) => set('faq.title', v)} />
            <Text label="Accent word" value={draft.faq?.titleEm} onChange={(v) => set('faq.titleEm', v)} />
            <Text label="Lede (optional)" value={draft.faq?.lede} onChange={(v) => set('faq.lede', v)} />
          </div>
          <Repeatable
            label="Questions"
            items={draft.faq?.items}
            addLabel="Add question"
            blank={{ q: '', a: '' }}
            onChange={(items) => set('faq.items', items)}
            render={(item, i, update) => (
              <>
                <Text label="Question" value={item.q} onChange={(v) => update({ q: v })} />
                <Area label="Answer" rows={3} value={item.a} onChange={(v) => update({ a: v })} />
              </>
            )}
          />
        </section>
      </div>
    </div>
  );
}
