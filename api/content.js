import { getSql, ensureSchema, send } from '../_lib/db.js';
import { DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../../src/data/seed.js';
import { migrateContent, CURRENT_VERSION } from './_lib/migrate-content.js';

/** GET /api/content — everything the site needs to render, in one request. */
export default async function handler(req, res) {
  if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed' });

  const sql = getSql();
  if (!sql) {
    return send(res, 200, {
      content: DEFAULT_CONTENT,
      projects: DEFAULT_PROJECTS,
      storage: 'seed',
    });
  }

  await ensureSchema(sql);

  const settings = await sql`SELECT value FROM settings WHERE key = 'content'`;
  let content = settings.length ? settings[0].value : DEFAULT_CONTENT;

  // Bring stored copy forward when the defaults have changed underneath it.
  const before = content?.contentVersion ?? 1;
  content = migrateContent(content);
  if (before !== CURRENT_VERSION) {
    try {
      await sql`UPDATE settings SET value = ${JSON.stringify(content)}::jsonb,
        updated_at = NOW() WHERE key = 'content'`;
    } catch {
      /* a failed write should never stop the page rendering */
    }
  }

  if (!settings.length) {
    await sql`INSERT INTO settings (key, value) VALUES ('content', ${JSON.stringify(
      DEFAULT_CONTENT
    )}::jsonb) ON CONFLICT (key) DO NOTHING`;
  }

  const projects = await sql`SELECT id, title, category, scope, blurb,
      image_url AS "imageUrl", sort_order AS "order", featured
    FROM projects ORDER BY sort_order ASC, created_at DESC`;

  const seeded = projects.length
    ? projects
    : DEFAULT_PROJECTS;

  return send(res, 200, { content, projects: seeded, storage: 'database' });
}

export const config = { maxDuration: 30 };
