import { getSql, ensureSchema, send, readBody, requireAdmin } from '../_lib/db.js';

const PROJECT_COLUMNS =
  'id, title, category, scope, blurb, image_url AS "imageUrl", sort_order AS "order", featured';

/** PATCH · DELETE /api/projects/[id] — edit or remove a project. */
export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;

  const sql = getSql();
  if (!sql) {
    return send(res, 503, {
      error: 'No database configured. Attach a Neon Postgres store to this Vercel project.',
    });
  }
  await ensureSchema(sql);

  const id = req.query?.id;
  if (!id) return send(res, 400, { error: 'Missing project id.' });

  if (req.method === 'DELETE') {
    await sql`DELETE FROM projects WHERE id = ${id}`;
    return send(res, 200, { ok: true });
  }

  if (req.method !== 'PATCH') return send(res, 405, { error: 'Method not allowed' });

  const body = await readBody(req);
  const rows = await sql`
    UPDATE projects SET
      title      = COALESCE(${body.title ?? null}, title),
      category   = COALESCE(${body.category ?? null}, category),
      scope      = COALESCE(${body.scope ?? null}, scope),
      blurb      = COALESCE(${body.blurb ?? null}, blurb),
      image_url  = COALESCE(${body.imageUrl ?? null}, image_url),
      sort_order = COALESCE(${body.order === undefined ? null : Number(body.order)}, sort_order),
      featured   = COALESCE(${body.featured === undefined ? null : Boolean(body.featured)}, featured),
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING ${sql.unsafe(PROJECT_COLUMNS)}`;
  if (!rows.length) return send(res, 404, { error: 'Project not found.' });
  return send(res, 200, { ok: true, project: rows[0] });
}

export const config = { maxDuration: 30 };
