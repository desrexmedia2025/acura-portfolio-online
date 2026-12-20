import { getSql, ensureSchema } from './db.js';
import { DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../../src/data/seed.js';
import { migrateContent } from './migrate-content.js';

/**
 * Dev-only emulation of the serverless API so `npm run dev` is fully usable
 * without Vercel or a database. Never runs on Vercel.
 */
export function devApi() {
  const state = {
    content: structuredClone(DEFAULT_CONTENT),
    projects: structuredClone(DEFAULT_PROJECTS),
    uploads: [],
    revision: 1,
  };

  const bumpRevision = () => {
    state.revision += 1;
  };

  let dbWarned = false;

  const json = (res, status, payload) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(payload));
  };

  const readBody = (req) =>
    new Promise((resolve, reject) => {
      let raw = '';
      req.on('data', (c) => {
        raw += c;
        if (raw.length > 6_000_000) reject(new Error('Payload too large'));
      });
      req.on('end', () => {
        if (!raw) return resolve({});
        try {
          resolve(JSON.parse(raw));
        } catch {
          reject(new Error('Invalid JSON body'));
        }
      });
      req.on('error', reject);
    });

  // Multipart reader — mirrors api/upload.js so the ImagePicker's real upload
  // path can be exercised locally instead of only the JSON fallback.
  const readMultipart = (req, { maxBytes = 5_000_000 } = {}) =>
    new Promise((resolve, reject) => {
      const chunks = [];
      let size = 0;
      req.on('data', (c) => {
        size += c.length;
        if (size > maxBytes) {
          reject(new Error('Payload too large'));
          req.destroy();
          return;
        }
        chunks.push(c);
      });
      req.on('end', () => {
        const raw = Buffer.concat(chunks).toString('latin1');
        const boundary = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(
          req.headers['content-type'] || ''
        );
        const marker = boundary && (boundary[1] || boundary[2]);
        if (!marker) return reject(new Error('Not a multipart body'));

        for (const part of raw.split(`--${marker}`)) {
          if (!/name="file"/.test(part)) continue;
          const split = part.indexOf('\r\n\r\n');
          if (split === -1) continue;
          const headers = part.slice(0, split);
          const data = part.slice(split + 4).replace(/\r\n$/, '');
          const name = /filename="([^"]*)"/.exec(headers)?.[1] || 'upload';
          const mime =
            /content-type:\s*([^\r\n;]+)/i.exec(headers)?.[1]?.trim() || 'image/jpeg';
          resolve({ filename: name, mime, buffer: Buffer.from(data, 'latin1') });
          return;
        }
        reject(new Error('No file part in the request'));
      });
      req.on('error', reject);
    });

  // Try the real database first; fall back to in-memory when it is unreachable.
  const db = () => {
    const sql = getSql();
    if (!sql) return null;
    if (dbWarned) return null;
    return sql;
  };

  // Production replaces the stored document wholesale. Mirror that exactly:
  // do NOT merge defaults in, or a stored document missing `contentVersion`
  // would silently inherit the current one and never migrate.
  const mergeContent = (incoming) => {
    if (!incoming || typeof incoming !== 'object') return structuredClone(state.content);
    return structuredClone(incoming);
  };

  const statePayload = () => ({
    content: migrateContent(state.content),
    projects: state.projects,
    storage: getSql() ? 'database' : 'memory',
    hasPassword: Boolean(process.env.ADMIN_PASSWORD),
  });

  return async function handle(req, res, next) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    if (!path.startsWith('/api/')) return next();

    if (path === '/api/revision' && req.method === 'GET') {
      return json(res, 200, { revision: String(state.revision) });
    }

    if (path === '/api/content' && req.method === 'GET') return json(res, 200, statePayload());

    // Public: the admin library picker and any client may read the upload list.
    // Public: signing out is client-side only, so this is just an ack.
    if (path === '/api/admin/logout' && req.method === 'POST') {
      return json(res, 200, { ok: true });
    }

    if (path === '/api/library' && req.method === 'GET') {
      return json(res, 200, { uploads: state.uploads, storage: db() ? 'database' : 'memory' });
    }

    // Serve stored bytes the same way production does.
    if (path.startsWith('/api/media/') && req.method === 'GET') {
      const id = path.slice('/api/media/'.length);
      const inMemory = state.media?.[id];
      if (inMemory) {
        res.statusCode = 200;
        res.setHeader('Content-Type', inMemory.mime);
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        return res.end(inMemory.buffer);
      }
      try {
        const sql = db();
        if (sql) {
          await ensureSchema(sql);
          const rows = await sql`SELECT data, mime, mime_type FROM uploads WHERE id = ${id}`;
          if (rows.length && rows[0].data) {
            const buf = Buffer.from(rows[0].data);
            res.statusCode = 200;
            res.setHeader('Content-Type', rows[0].mime_type || rows[0].mime || 'image/jpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            return res.end(buf);
          }
        }
      } catch { /* fall through to 404 */ }
      return json(res, 404, { error: 'Not found' });
    }

    // --- admin gate -------------------------------------------------------
    const pass = process.env.ADMIN_PASSWORD;
    if (!pass) {
      return json(res, 503, {
        error:
          'Admin password is not configured. Add ADMIN_PASSWORD to your environment variables.',
      });
    }
    if (req.headers['x-admin-password'] !== pass) {
      return json(res, 401, { error: 'Incorrect password.' });
    }

    if (path === '/api/admin/login' && req.method === 'POST') {
      return json(res, 200, { ok: true, storage: db() ? 'database' : 'memory' });
    }
    if (path === '/api/admin/logout' && req.method === 'POST') return json(res, 200, { ok: true });

    if (path === '/api/admin/content') {
      if (req.method === 'GET') return json(res, 200, migrateContent(state.content));
      if (req.method === 'PUT') {
        const body = await readBody(req);
        // Mirror production: reject a save from a tab that started on an
        // older content version, so two devices cannot clobber each other.
        const stored = state.content?.contentVersion;
        if (Number.isFinite(body.baseVersion) && Number.isFinite(stored) && stored > body.baseVersion) {
          return json(res, 409, {
            error:
              'This page was edited somewhere else and your copy is out of date. Reload the admin and reapply your change.',
            stale: true,
            contentVersion: stored,
          });
        }
        state.content = mergeContent(body.content ?? body);
        bumpRevision();
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`INSERT INTO settings (key, value) VALUES ('content', ${JSON.stringify(state.content)}::jsonb)
              ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
          }
        } catch (err) {
          dbWarned = true;
          console.warn('[dev-api] database unavailable, kept in memory:', err.message);
        }
        return json(res, 200, { ok: true, content: migrateContent(state.content), storage: db() ? 'database' : 'memory' });
      }
    }

    if ((path === '/api/admin/projects' || path === '/api/projects') && req.method === 'POST') {
      {
        const body = await readBody(req);
        const project = {
          id: `p_${Date.now().toString(36)}`,
          title: body.title || 'Untitled project',
          category: body.category || 'web',
          scope: body.scope || '',
          blurb: body.blurb || '',
          imageUrl: body.imageUrl || '',
          featured: Boolean(body.featured),
          order: state.projects.length + 1,
        };
        state.projects = [project, ...state.projects];
        bumpRevision();
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`INSERT INTO projects (id, title, category, scope, blurb, image_url, sort_order, featured)
              VALUES (${project.id}, ${project.title}, ${project.category}, ${project.scope}, ${project.blurb}, ${project.imageUrl}, ${project.order}, ${project.featured})`;
          }
        } catch (err) {
          dbWarned = true;
          console.warn('[dev-api] database unavailable:', err.message);
        }
        return json(res, 201, { ok: true, project });
      }
    }

    const projectMatch = path.match(/^\/api\/(?:admin\/)?projects\/([\w-]+)$/);
    if (projectMatch) {
      const id = projectMatch[1];
      if (req.method === 'PATCH') {
        const body = await readBody(req);
        state.projects = state.projects.map((p) => (p.id === id ? { ...p, ...body } : p));
        bumpRevision();
        const updated = state.projects.find((p) => p.id === id);
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`UPDATE projects SET title = ${updated.title}, category = ${updated.category},
              scope = ${updated.scope}, blurb = ${updated.blurb}, image_url = ${updated.imageUrl},
              featured = ${updated.featured}, sort_order = ${updated.order}, updated_at = NOW()
              WHERE id = ${id}`;
          }
        } catch (err) {
          dbWarned = true;
          console.warn('[dev-api] database unavailable:', err.message);
        }
        return json(res, 200, { ok: true, project: updated });
      }
      if (req.method === 'DELETE') {
        state.projects = state.projects.filter((p) => p.id !== id);
        bumpRevision();
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`DELETE FROM projects WHERE id = ${id}`;
          }
        } catch (err) {
          dbWarned = true;
          console.warn('[dev-api] database unavailable:', err.message);
        }
        return json(res, 200, { ok: true });
      }
    }

    if (path === '/api/upload' && req.method === 'POST') {
      let buffer, mime, name;
      try {
        const type = req.headers['content-type'] || '';
        if (type.startsWith('multipart/form-data')) {
          const file = await readMultipart(req);
          buffer = file.buffer;
          mime = file.mime;
          name = file.filename;
        } else {
          const body = await readBody(req);
          const { dataUrl, name: bodyName } = body;
          if (!dataUrl || !String(dataUrl).startsWith('data:')) {
            return json(res, 400, { error: 'Expected a base64 data URL.' });
          }
          const meta = /^data:([^;]+);base64,/.exec(dataUrl);
          buffer = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
          mime = body.mime || meta?.[1] || 'image/jpeg';
          name = bodyName || 'upload';
        }
      } catch (err) {
        return json(res, err.message === 'Payload too large' ? 413 : 400, { error: err.message });
      }

      if (!/^image\/(png|jpe?g|webp|gif|avif|svg\+xml)$/.test(mime)) {
        return json(res, 415, { error: 'Only image files can be uploaded.' });
      }
      if (buffer.length > 4_000_000) {
        return json(res, 413, { error: 'Image is too large — keep uploads under 4 MB.' });
      }

      const id = `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
      const url = `/api/media/${id}`;
      const upload = {
        id,
        url,
        name: String(name).slice(0, 160),
        mime,
        bytes: buffer.length,
        createdAt: new Date().toISOString(),
      };
      state.uploads = [upload, ...state.uploads];
      state.media = state.media || {};
      state.media[id] = { buffer, mime };

      try {
        const sql = db();
        if (sql) {
          await ensureSchema(sql);
          await sql`INSERT INTO uploads (id, url, name, mime, mime_type, bytes, data)
            VALUES (${id}, ${url}, ${upload.name}, ${mime}, ${mime}, ${buffer.length}, ${buffer})`;
        }
      } catch (err) {
        dbWarned = true;
        console.warn('[dev-api] database unavailable:', err.message);
      }
      return json(res, 201, { ok: true, upload });
    }

    if (path === '/api/admin/uploads') {
      if (req.method === 'GET') {
        return json(res, 200, { uploads: state.uploads, storage: db() ? 'database' : 'memory' });
      }
      if (req.method === 'POST') {
        const body = await readBody(req);
        const upload = {
          id: `u_${Date.now().toString(36)}`,
          url: body.url,
          name: body.name || 'Upload',
          mime: body.mime || 'image/jpeg',
          bytes: body.bytes || 0,
          createdAt: new Date().toISOString(),
        };
        state.uploads = [upload, ...state.uploads];
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`INSERT INTO uploads (id, url, name, mime, bytes)
              VALUES (${upload.id}, ${upload.url}, ${upload.name}, ${upload.mime}, ${upload.bytes})`;
          }
        } catch (err) {
          dbWarned = true;
          console.warn('[dev-api] database unavailable:', err.message);
        }
        return json(res, 201, { ok: true, upload });
      }
    }

    const uploadMatch = path.match(/^\/api\/(?:admin\/)?uploads\/([\w-]+)$/);
    if (uploadMatch && req.method === 'DELETE') {
      const doomed = state.uploads.find((u) => u.id === uploadMatch[1]);
      state.uploads = state.uploads.filter((u) => u.id !== uploadMatch[1]);
      if (doomed) {
        state.projects = state.projects.map((pr) =>
          pr.imageUrl === doomed.url ? { ...pr, imageUrl: '' } : pr
        );
        if (state.content?.hero?.heroImage === doomed.url) state.content.hero.heroImage = '';
      }
      try {
        const sql = db();
        if (sql) {
          await ensureSchema(sql);
          await sql`DELETE FROM uploads WHERE id = ${uploadMatch[1]}`;
        }
      } catch (err) {
        dbWarned = true;
        console.warn('[dev-api] database unavailable:', err.message);
      }
      return json(res, 200, { ok: true });
    }

    return json(res, 404, { error: 'Not found' });
  };
}
