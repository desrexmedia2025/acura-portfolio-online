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
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS projects_sort_idx ON projects (sort_order, created_at)`;
  await sql`CREATE TABLE IF NOT EXISTS uploads (
    id         TEXT PRIMARY KEY,
    url        TEXT NOT NULL,
    name       TEXT NOT NULL,
    mime       TEXT NOT NULL,
    bytes      INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  schemaReady = true;
}

export const uid = (prefix) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
