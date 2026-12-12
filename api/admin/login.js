import { getSql, ensureSchema, send, requireAdmin } from '../_lib/db.js';
import { DEFAULT_CONTENT } from '../../src/data/seed.js';

/**
 * POST /api/admin/login · POST /api/admin/logout
 *
 * The password check is centralised in requireAdmin (a constant-time-ish string
 * compare against ADMIN_PASSWORD), so login only needs to prove the header is
 * correct and that the store is reachable. Both routes return 401 for a bad
 * password and 503 when ADMIN_PASSWORD is missing, which is exactly what the
 * admin UI needs to tell "wrong password" apart from "not configured".
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });

  if (!requireAdmin(req, res)) return;

  const sql = getSql();
  if (sql) {
    try {
      await ensureSchema(sql);
    } catch (err) {
      return send(res, 500, { error: `Database error: ${err.message}` });
    }
  }

  return send(res, 200, {
    ok: true,
    storage: sql ? 'database' : 'memory',
  });
}

export const config = { maxDuration: 15 };
