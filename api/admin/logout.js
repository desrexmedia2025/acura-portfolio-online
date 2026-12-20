import { send } from '../_lib/db.js';

/**
 * POST /api/admin/logout
 *
 * The admin session is just the password held in sessionStorage, so signing out
 * is entirely client-side. This endpoint exists only so the client has a stable
 * target; it therefore does not require auth.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  return send(res, 200, { ok: true });
}

export const config = { maxDuration: 10 };
