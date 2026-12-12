import { getSql, ensureSchema, send } from '../_lib/db.js';

/**
 * GET /api/media/[id] — serve an uploaded image.
 *
 * Uploads are kept as bytes in Postgres and served from this stable URL, so the
 * same link works on every device and network. Content JSON only ever holds the
 * short path, never the image itself.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, { error: 'Method not allowed' });
  }

  const id = req.query?.id;
  if (!id || !/^[A-Za-z0-9_-]{1,64}$/.test(id)) {
    return send(res, 400, { error: 'Invalid media id.' });
  }

  const sql = getSql();
  if (!sql) return send(res, 503, { error: 'No database configured.' });
  await ensureSchema(sql);

  const rows = await sql`SELECT data, mime, mime_type, url FROM uploads WHERE id = ${id}`;
  if (!rows.length) return send(res, 404, { error: 'Not found' });

  const row = rows[0];

  // Legacy rows stored a base64 data URL in the `url` column.
  if (!row.data) {
    const legacy = /^data:([^;]+);base64,(.*)$/s.exec(row.url || '');
    if (!legacy) return send(res, 404, { error: 'Not found' });
    const buf = Buffer.from(legacy[2], 'base64');
    res.status(200);
    res.setHeader('Content-Type', row.mime || legacy[1] || 'image/jpeg');
    res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.end(buf);
  }

  const buf = Buffer.from(row.data);
  res.status(200);
  res.setHeader('Content-Type', row.mime_type || row.mime || 'image/jpeg');
  res.setHeader('Content-Length', buf.length);
  // Upload ids never change, so the response can be cached hard.
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  return res.end(buf);
}

export const config = { maxDuration: 30 };
