import { getSql, ensureSchema, send, readBody, requireAdmin } from './_lib/db.js';
import { DEFAULT_PROJECTS } from '../src/data/seed.js';

const PROJECT_COLUMNS = 'id, title, category, scope, blurb, image_url AS "imageUrl", sort_order AS "order", featured';

/** GET · POST /api/projects — public list, and admin create. */
export default async function handler(req, res) {
  const sql = getSql();
  if (!sql) {
    if (req.method === 'GET') {
      return send(res, 200, { projects: DEFAULT_PROJECTS, storage: 'seed' });
    }
    return send(res, 503, {
      error: 'No database configured. Attach a Neon Postgres store to this Vercel project.',
    });
  }
  await ensureSchema(sql);

  if (req.method === 'GET') {
    const projects = await sql`SELECT ${sql.unsafe(PROJECT_COLUMNS)} FROM projects ORDER BY sort_order ASC, created_at DESC`;
    return send(res, 200, { projects, storage: 'database' });
  }

  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  if (!requireAdmin(req, res)) return;

  const body = await readBody(req);
  if (!body.title) return send(res, 400, { error: 'A project needs a title.' });

  const id = `p_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const rows = await sql`
    INSERT INTO projects (id, title, category, scope, blurb, image_url, sort_order, featured)
    VALUES (
      ${id},
      ${body.title},
      ${body.category || 'web'},
      ${body.scope || ''},
      ${body.blurb || ''},
      ${body.imageUrl || ''},
      ${Number(body.order) || 999},
      ${Boolean(body.featured)}
    )
    RETURNING ${sql.unsafe(PROJECT_COLUMNS)}`;
  return send(res, 201, { ok: true, project: rows[0] });
}

export const config = { maxDuration: 30 };
