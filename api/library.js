import { getSql, ensureSchema, send } from '../_lib/db.js';

/** GET /api/library — public list of uploaded images so the admin can reuse them. */
export default async function handler(req, res) {
  const sql = getSql();
  if (!sql) return send(res, 200, { uploads: [], storage: 'seed' });
  await ensureSchema(sql);
  const uploads = await sql`SELECT id, url, name, mime, bytes, created_at AS "createdAt"
    FROM uploads ORDER BY created_at DESC`;
  return send(res, 200, { uploads, storage: 'database' });
}

export const config = { maxDuration: 30 };
