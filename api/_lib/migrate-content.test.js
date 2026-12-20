import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONTENT } from '../../src/data/seed.js';
import { migrateContent } from './migrate-content.js';

test('migrates known seeded copy without overwriting unrelated admin edits', () => {
  const stored = structuredClone(DEFAULT_CONTENT);
  stored.contentVersion = 6;
  stored.hero.badge = 'Professional IT Solutions';
  stored.hero.stats = [
    { value: '6', label: 'Disciplines under one roof' },
    { value: '40+', label: 'Projects delivered' },
    { value: '5.0', label: 'Client rating' },
  ];
  stored.hero.cards = [
    { title: 'Web Development' },
    { title: 'Graphic Design' },
    { title: 'Media Shots' },
    { title: 'Photo & Film' },
  ];
  stored.hero.titleEm = 'custom accent';
  stored.contact.title = 'Want us to build yours next?';
  stored.contact.body = 'Tell us what you are working on. We reply within 24 hours, usually much sooner.';
  stored.seo.description = 'Acurastudio is a media and technology studio in Accra, Ghana. Web development, graphic design, media shots, videography and photography under one roof.';
  stored.contact.phone = '+233 24 123 4567';
  stored.categories.find((category) => category.id === 'more').label = 'More';
  stored.about.points = [
    { title: 'One team, end to end', body: 'Brand, code and camera under one roof — nothing gets lost in handover.' },
  ];
  stored.process[1].body = 'We map the solution and design the look, so you see where it is going before we build.';
  stored.services[2].features = ['Product stills', 'Same-week delivery'];

  const migrated = migrateContent(stored);

  assert.equal(migrated.contentVersion, DEFAULT_CONTENT.contentVersion);
  assert.equal(migrated.hero.badge, DEFAULT_CONTENT.hero.badge);
  assert.deepEqual(migrated.hero.cards, DEFAULT_CONTENT.hero.cards);
  assert.equal(migrated.hero.stats, undefined);
  assert.equal(migrated.hero.titleEm, 'custom accent');
  assert.equal(migrated.contact.title, DEFAULT_CONTENT.contact.title);
  assert.equal(migrated.contact.body, DEFAULT_CONTENT.contact.body);
  assert.equal(migrated.seo.description, DEFAULT_CONTENT.seo.description);
  assert.equal(migrated.contact.phone, '+233 24 123 4567');
  assert.equal(migrated.categories.find((category) => category.id === 'more').label, 'Web Platforms');
  assert.deepEqual(migrated.about.points, DEFAULT_CONTENT.about.points);
  assert.deepEqual(migrated.process, DEFAULT_CONTENT.process);
  assert.deepEqual(migrated.services[2].features, DEFAULT_CONTENT.services[2].features);
});

test('leaves custom saved copy untouched during the copy cleanup migration', () => {
  const stored = structuredClone(DEFAULT_CONTENT);
  stored.contentVersion = 6;
  stored.hero.badge = 'A custom studio badge';
  stored.hero.cards = [{ title: 'Custom service card' }];
  stored.contact.body = 'A custom contact note.';
  stored.categories.find((category) => category.id === 'more').label = 'Custom category';
  stored.services[0].note = 'A custom web service note.';

  const migrated = migrateContent(stored);

  assert.equal(migrated.hero.badge, 'A custom studio badge');
  assert.deepEqual(migrated.hero.cards, [{ title: 'Custom service card' }]);
  assert.equal(migrated.contact.body, 'A custom contact note.');
  assert.equal(migrated.categories.find((category) => category.id === 'more').label, 'Custom category');
  assert.equal(migrated.services[0].note, 'A custom web service note.');
});
