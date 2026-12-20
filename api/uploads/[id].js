import { getSql, ensureSchema, send, requireAdmin } from '../_lib/db.js';

/** DELETE /api/uploads/[id] — permanently remove an upload.
 *  The same URL is cleared from any project or hero that referenced it. */
export default async function handler(req, res) {
  if (req.method !== 'DELETE') return send(res, 405, { error: 'Method not allowed' });
  if (!requireAdmin(req, res)) return;

  const sql = getSql();
  if (!sql) {
    return send(res, 503, {
      error: 'No database configured. Attach a Neon Postgres store to this Vercel project.',
    });
  }
  await ensureSchema(sql);

  const id = req.query?.id;
  if (!id) return send(res, 400, { error: 'Missing upload id.' });

  const rows = await sql`SELECT url FROM uploads WHERE id = ${id}`;
  if (!rows.length) return send(res, 404, { error: 'Upload not found.' });
  const { url } = rows[0];

  await sql`DELETE FROM uploads WHERE id = ${id}`;
  await sql`UPDATE projects SET image_url = NULL, updated_at = NOW() WHERE image_url = ${url}`;

  // Detach the image everywhere it is still referenced, so no page is left
  // pointing at a URL that now 404s.
  const settings = await sql`SELECT value FROM settings WHERE key = 'content'`;
  if (settings.length) {
    const content = settings[0].value;
    let changed = false;

    if (content?.hero?.heroImage === url) {
      content.hero.heroImage = '';
      changed = true;
    }

    // Service media grids.
    if (Array.isArray(content?.services)) {
      for (const svc of content.services) {
        if (!Array.isArray(svc?.media)) continue;
        const kept = svc.media.filter((m) => m?.url !== url);
        if (kept.length !== svc.media.length) {
          svc.media = kept;
          changed = true;
        }
      }
    }

    if (changed) {
      await sql`UPDATE settings SET value = ${JSON.stringify(content)}::jsonb, updated_at = NOW()
        WHERE key = 'content'`;
    }
  }

  return send(res, 200, { ok: true });
}

export const config = { maxDuration: 30 };
