# Acurastudio — Portfolio + Admin

A complete studio site for **Acurastudio** (Accra, Ghana) with a password-protected
admin CMS. React + Vite, Vercel serverless functions, Neon Postgres for storage.

**Disciplines:** Web Development · Graphic Design · Media Shots · Videography · Photography · Web Platforms

---

## Routes

| Route    | What it is                                                       |
| -------- | ---------------------------------------------------------------- |
| `/`      | Public portfolio — hero, work index, about, services, process, contact |
| `/admin` | Admin CMS, password protected                                     |

The admin link is in the footer.

## The admin CMS

Sign in at `/admin` with `ADMIN_PASSWORD`. Four panels:

**Content** — every string on the public page: brand, hero, about, services, process,
contact details, socials, SEO title/description, footer. Field-by-field editing with
repeatable lists (stats, services, studio points, process steps, social links) that
support add / remove / reorder. Unsaved-changes state is tracked; "Save changes"
publishes instantly.

**Projects** — full CRUD on portfolio work. Add, edit, delete (with confirm), toggle
*Featured*, set sort order, pick a discipline. Each project takes a title, scope,
description and image.

**Uploads** — upload images by picking files or drag-and-drop (multi-file). Grid
library with thumbnail, filename and size. **Copy URL** to reuse an image anywhere,
**Delete** removes it permanently. Deleting an upload also clears it from any project
or the hero that referenced it, so nothing silently breaks.

**Design** — live accent-colour picker (8 presets + custom). Previews instantly via a
CSS variable and persists per device. Points to the CSS variables for type and layout.

## Storage model

Uploads are stored in Postgres as base64 data URLs and served straight from the API.
That keeps the deployment to a single managed service — no bucket, no S3 keys, no
extra vendor — and images survive redeploys.

| Table      | Holds                                                        |
| ---------- | ------------------------------------------------------------ |
| `settings` | The content object (one row, `key = 'content'`)               |
| `projects` | Portfolio projects                                           |
| `uploads`  | Uploaded images (data URL, name, mime, bytes)                 |

Tables are created automatically on first request (`ensureSchema`). Uploads are
limited to 4 MB and PNG/JPG/WEBP/GIF/AVIF/SVG.

If `DATABASE_URL` is missing the API falls back to the seed content, so the site still
renders — but admin saves will error until a database is attached.

## Setup

```bash
npm install
cp .env.example .env.local     # set ADMIN_PASSWORD
npm run dev                    # http://localhost:5173
```

### Environment variables

| Variable         | Required | Purpose                                            |
| ---------------- | -------- | -------------------------------------------------- |
| `ADMIN_PASSWORD` | Yes      | Admin login. Set in Vercel → Settings → Environment Variables |
| `DATABASE_URL`   | On Vercel | Injected automatically when Neon is attached      |

For local development against the real database, add `DATABASE_URL` to `.env.local`
(copy it from Vercel). Without it, dev mode uses an in-memory store that resets on
restart — fine for design work, not for real content.

## Deploy

Static Vite build plus `/api` serverless functions. The Vercel project
**`acurastudio-portfolio`** is already set to the `vite` preset.

1. Attach the Neon store to the project (provides `DATABASE_URL`).
2. Set `ADMIN_PASSWORD` in the project's environment variables.
3. Deploy — build `npm run build`, output `dist`.

`vercel.json` rewrites non-API routes to `index.html` so `/admin` works on refresh.

## Project structure

```
api/
  content.js            GET  public site data (content + projects)
  projects.js           GET list · POST create
  projects/[id].js      PATCH edit · DELETE remove
  library.js            GET  public upload list
  upload.js             POST upload (multipart or data URL)
  uploads/[id].js       DELETE upload + detach from projects
  admin/content.js      GET/PUT site copy
  _lib/db.js            schema, auth, helpers
  _lib/dev-api.js       dev-only API emulation (not used on Vercel)
src/
  Site.jsx              public page
  admin/                Admin shell + 4 panels + field primitives
  lib/SiteContext.jsx   loads content, merges defaults, applies SEO
  lib/api.js            typed fetch helpers
  data/seed.js          default content + starter projects
  styles.css            design system, public site and admin
```

## Notes

- The seeded contact details (`hello@acurastudio.com`, `+233 20 000 0000`) are
  **placeholders** — update them in Admin → Content → Contact before launch.
- Seed imagery lives in `public/seed/`. Replace it by uploading real work in the admin.
- Auth is password-only (a studio-internal gate), not multi-user. Change
  `ADMIN_PASSWORD` if it is ever shared.
- Accent colour chosen in Admin → Design is stored per browser. To make it permanent
  for all visitors, set `--lime` in `src/styles.css`.

## Content versions

Stored copy always wins over `src/data/seed.js`, so improving a default never
reaches a site that has already saved once. To fix that, content carries a
`contentVersion` and `api/_lib/migrate-content.js` upgrades stored documents on
read, section by section — anything the editor has not customised is replaced,
everything else is left alone.

Bump `contentVersion` in the seed and add a step to `STEPS` when a section's
defaults change materially or a stored value is wrong. The public content
endpoint writes the upgraded document back, and the admin panel reads through
the same migration, so the editor never shows stale copy.
