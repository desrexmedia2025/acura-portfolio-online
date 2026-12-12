import { getSql, ensureSchema } from './db.js';
import { DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../../src/data/seed.js';

/**
 * Dev-only emulation of the serverless API so `npm run dev` is fully usable
 * without Vercel or a database. Never runs on Vercel.
 */
export function devApi() {
  const state = {
    content: structuredClone(DEFAULT_CONTENT),
    projects: structuredClone(DEFAULT_PROJECTS),
    uploads: [],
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

  // Try the real database first; fall back to in-memory when it is unreachable.
  const db = () => {
    const sql = getSql();
    if (!sql) return null;
    if (dbWarned) return null;
    return sql;
  };

  // Shallow-per-section merge so a partial save never wipes untouched copy.
  const mergeContent = (incoming) => {
    const out = structuredClone(state.content);
    for (const [key, value] of Object.entries(incoming || {})) {
      if (value && typeof value === 'object' && !Array.isArray(value) && out[key] && typeof out[key] === 'object' && !Array.isArray(out[key])) {
        out[key] = { ...out[key], ...value };
      } else {
        out[key] = value;
      }
    }
    return out;
  };

  const statePayload = () => ({
    content: state.content,
    projects: state.projects,
    storage: getSql() ? 'database' : 'memory',
    hasPassword: Boolean(process.env.ADMIN_PASSWORD),
  });

  return async function handle(req, res, next) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    if (!path.startsWith('/api/')) return next();

    if (path === '/api/content' && req.method === 'GET') return json(res, 200, statePayload());

    // Public: the admin library picker and any client may read the upload list.
    // Public: signing out is client-side only, so this is just an ack.
    if (path === '/api/admin/logout' && req.method === 'POST') {
      return json(res, 200, { ok: true });
    }

    if (path === '/api/library' && req.method === 'GET') {
      return json(res, 200, { uploads: state.uploads, storage: db() ? 'database' : 'memory' });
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
      if (req.method === 'GET') return json(res, 200, state.content);
      if (req.method === 'PUT') {
        const body = await readBody(req);
        state.content = mergeContent(body.content ?? body);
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
        return json(res, 200, { ok: true, content: state.content, storage: db() ? 'database' : 'memory' });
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
        const updated = state.projects.find((p) => p.id === id);
        try {
          const sql = db();
          if (sql) {
            await ensureSchema(sql);
            await sql`UPDATE projects SET title = ${updated.title}, category = ${updated.category},
              scope = ${updated.scope}, blurb = ${updated.blurb}, image_url = ${updated.imageUrl},
              featured = ${updated.featured}, sort_order = ${updated.order}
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
      const body = await readBody(req);
      const { name = 'upload', mime = 'image/jpeg', dataUrl } = body;
      if (!dataUrl || !String(dataUrl).startsWith('data:')) {
        return json(res, 400, { error: 'Expected a base64 data URL.' });
      }
      if (!/^image\/(png|jpe?g|webp|gif|avif|svg\+xml)$/.test(mime)) {
        return json(res, 415, { error: 'Only image files can be uploaded.' });
      }
      const bytes = Math.round((dataUrl.length - dataUrl.indexOf(',') - 1) * 0.75);
      if (bytes > 4_000_000) {
        return json(res, 413, { error: 'Image is too large — keep uploads under 4 MB.' });
      }
      const upload = {
        id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        url: dataUrl,
        name: String(name).slice(0, 160),
        mime,
        bytes,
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
