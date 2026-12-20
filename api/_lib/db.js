// Shared helpers for the API functions.
import { neon } from '@neondatabase/serverless';

export function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL_UNPOOLED;
  if (!url) return null;
  return neon(url);
}

export function send(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 6_000_000) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

export function requireAdmin(req, res) {
  const pass = process.env.ADMIN_PASSWORD;
  const given = req.headers['x-admin-password'] || '';
  if (!pass) {
    send(res, 503, {
      error:
        'Admin password is not configured. Set ADMIN_PASSWORD in the Vercel project environment variables.',
    });
    return false;
  }
  if (given !== pass) {
    send(res, 401, { error: 'Incorrect password.' });
    return false;
  }
  return true;
}

let schemaReady = false;

export async function ensureSchema(sql) {
  if (schemaReady) return;
  await sql`CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS projects (
    id         TEXT PRIMARY KEY,
    title      TEXT NOT NULL,
    category   TEXT NOT NULL,
    scope      TEXT DEFAULT '',
    blurb      TEXT DEFAULT '',
    image_url  TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    featured   BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  // Existing installations predate updated_at; add it safely so the revision
  // probe can detect edits to projects as well as inserts and deletions.
  await sql`ALTER TABLE projects ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`;
  // Uploads used to be stored as base64 data URLs. Keep the raw bytes and a
  // mime type in separate columns so /api/media/[id] can stream them; `url`
  // stays for rows created before this change.
  await sql`ALTER TABLE uploads ADD COLUMN IF NOT EXISTS data BYTEA`;
  await sql`ALTER TABLE uploads ADD COLUMN IF NOT EXISTS mime_type TEXT`;
  await sql`ALTER TABLE uploads ALTER COLUMN url DROP NOT NULL`;
  await sql`CREATE INDEX IF NOT EXISTS projects_sort_idx ON projects (sort_order, created_at)`;
  await sql`CREATE TABLE IF NOT EXISTS uploads (
    id         TEXT PRIMARY KEY,
    url        TEXT,
    name       TEXT NOT NULL,
    mime       TEXT NOT NULL,
    bytes      INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  schemaReady = true;
}

export const uid = (prefix) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
