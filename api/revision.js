import { getSql, ensureSchema, send } from '../_lib/db.js';

/**
 * GET /api/revision — the cheapest possible "has anything changed?" probe.
 *
 * Every content save bumps settings.updated_at. A client polls this tiny
 * endpoint and only refetches the full content when the stamp moves, so a
 * change made on one device reaches every other open screen in seconds
 * without shipping the whole payload each time.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, { error: 'Method not allowed' });
  }

  const sql = getSql();
  if (!sql) return send(res, 200, { revision: 'seed' });
  await ensureSchema(sql);

  // Keep this query aligned with the actual settings schema (key, value,
  // updated_at). The former MAX(id) referenced a column that does not exist,
  // making every production revision probe fail and leaving open pages stale.
  const rows = await sql`
    SELECT COALESCE(EXTRACT(EPOCH FROM MAX(updated_at))::text, '0') AS content_at
    FROM settings WHERE key = 'content'`;

  // Count catches inserts/deletes; updated_at catches edits to existing rows.
  // created_at alone is not sufficient because PATCH never changes it.
  const projectRows = await sql`
    SELECT COUNT(*)::text AS n,
      COALESCE(MAX(updated_at)::text, '') AS latest_update,
      COALESCE(MAX(created_at)::text, '') AS latest_create
    FROM projects`;

  const revision = [
    rows[0]?.content_at || '0',
    projectRows[0]?.n || '0',
    projectRows[0]?.latest_update || '',
    projectRows[0]?.latest_create || '',
  ].join('|');

  res.status(200).setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ revision }));
}

export const config = { maxDuration: 15 };
