import { getSql, ensureSchema, send, readBody, requireAdmin, uid } from '../_lib/db.js';
import { DEFAULT_CONTENT } from '../../src/data/seed.js';
import { migrateContent } from '../_lib/migrate-content.js';

/** GET /api/admin/content · PUT /api/admin/content — read / save all site copy. */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'PUT') {
    return send(res, 405, { error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const sql = getSql();
  if (!sql) {
    return send(res, 503, {
      error: 'No database configured. Attach a Neon Postgres store to this Vercel project.',
    });
  }
  await ensureSchema(sql);

  if (req.method === 'GET') {
    const rows = await sql`SELECT value FROM settings WHERE key = 'content'`;
    const content = migrateContent(rows.length ? rows[0].value : DEFAULT_CONTENT);
    if (!rows.length) {
      await sql`INSERT INTO settings (key, value) VALUES ('content', ${JSON.stringify(
        DEFAULT_CONTENT
      )}::jsonb) ON CONFLICT (key) DO NOTHING`;
    }
    return send(res, 200, { content });
  }

  const body = await readBody(req);
  const content = body.content ?? body;
  if (!content || typeof content !== 'object') {
    return send(res, 400, { error: 'Expected a content object.' });
  }
  await sql`INSERT INTO settings (key, value) VALUES ('content', ${JSON.stringify(content)}::jsonb)
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
  return send(res, 200, { ok: true, content });
}

export const config = { maxDuration: 30 };
export { uid };
