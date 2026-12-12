import { getSql, ensureSchema, send, readBody } from '../_lib/db.js';

const ALLOWED = /^image\/(png|jpe?g|webp|gif|avif|svg\+xml)$/;
const MAX_BYTES = 4_000_000;

/** Minimal multipart/form-data parser — avoids an extra dependency. */
function parseMultipart(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BYTES + 1_000_000) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const type = req.headers['content-type'] || '';
      const boundary = type.split('boundary=')[1];
      if (!boundary) return reject(new Error('Missing multipart boundary'));
      const buffer = Buffer.concat(chunks);
      const parts = buffer.toString('latin1').split(`--${boundary}`);

      for (const part of parts) {
        if (part.includes('name="file"')) {
          const splitAt = part.indexOf('\r\n\r\n');
          if (splitAt < 0) continue;
          const headers = part.slice(0, splitAt);
          let body = part.slice(splitAt + 4);
          // Trim the trailing CRLF before the next boundary.
          body = body.replace(/\r\n$/, '');
          const mime = /content-type:\s*([^\r\n;]+)/i.exec(headers)?.[1]?.trim() || 'application/octet-stream';
          const filename = /filename="([^"]*)"/.exec(headers)?.[1] || 'upload';
          const data = Buffer.from(body, 'latin1');
          return resolve({ mime, filename, buffer: data });
        }
      }
      reject(new Error('No file found in upload'));
    });
    req.on('error', reject);
  });
}

/** POST /api/upload — accepts multipart/form-data (preferred) or JSON data URL. */
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });

  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) {
    return send(res, 503, {
      error: 'Admin password is not configured. Set ADMIN_PASSWORD in Vercel environment variables.',
    });
  }
  if (req.headers['x-admin-password'] !== pass) {
    return send(res, 401, { error: 'Incorrect password.' });
  }

  const contentType = req.headers['content-type'] || '';
  let mime;
  let name;
  let buffer;

  try {
    if (contentType.includes('multipart/form-data')) {
      const parsed = await parseMultipart(req);
      mime = parsed.mime;
      name = parsed.filename;
      buffer = parsed.buffer;
    } else {
      const body = await readBody(req);
      const { dataUrl, mime: bodyMime, name: bodyName } = body;
      if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
        return send(res, 400, { error: 'Expected a file upload or base64 data URL.' });
      }
      const [meta, base64] = dataUrl.split(',');
      mime = bodyMime || /data:([^;]+)/.exec(meta)?.[1] || 'image/jpeg';
      name = bodyName || 'upload';
      buffer = Buffer.from(base64, 'base64');
    }
  } catch (err) {
    return send(res, err.message === 'Payload too large' ? 413 : 400, { error: err.message });
  }

  if (!ALLOWED.test(mime)) {
    return send(res, 415, { error: 'Only PNG, JPG, WEBP, GIF, AVIF or SVG images are supported.' });
  }
  if (buffer.length > MAX_BYTES) {
    return send(res, 413, { error: 'Image is too large — keep uploads under 4 MB.' });
  }

  const sql = getSql();
  if (!sql) {
    return send(res, 503, {
      error: 'No database configured. Attach a Neon Postgres store to this Vercel project.',
    });
  }
  await ensureSchema(sql);

  // Store the bytes, hand back a URL. Embedding the image as a base64 data URL
  // put it inside the content JSON, which made every save huge, broke past
  // Vercel's request-body cap, and re-downloaded it on every page load.
  const id = `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  await sql`INSERT INTO uploads (id, name, mime, mime_type, bytes, data)
    VALUES (${id}, ${String(name).slice(0, 160)}, ${mime}, ${mime}, ${buffer.length}, ${buffer})`;

  const url = `/api/media/${id}`;
  // Keep `url` as a convenience column for callers that read it directly.
  await sql`UPDATE uploads SET url = ${url} WHERE id = ${id}`;

  return send(res, 201, {
    ok: true,
    upload: { id, url, name, mime, bytes: buffer.length },
  });
}

// Multipart uploads must bypass Vercel's JSON body parser.
export const config = { maxDuration: 60, api: { bodyParser: false } };
