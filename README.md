# Fripal Solutions — Portfolio Page

A single-page portfolio for **Fripal Solutions Technology Ltd** (Tema, Ghana), built as a
React + Vite site so it deploys straight to the existing `acurastudio-portfolio` Vercel
project with zero configuration.

Live source of truth for the work: <https://fripalsolutions.online/portfolio>

---

## What's in it

| Section    | Notes                                                                       |
| ---------- | --------------------------------------------------------------------------- |
| Hero       | Studio pitch, live counts, featured project                                 |
| Marquee    | Disciplines ticker                                                          |
| **Work**   | All **39 projects** — filter by discipline, live search, project lightbox   |
| Services   | 9 capabilities, including SMS gateway, data bundles, AFA registration       |
| Process    | The studio's published 4-step workflow                                      |
| Contact    | Real email, phone, WhatsApp, and Tema studio address                        |

Project counts are read from the data file, so the stats and filters can never drift
from the catalogue: **15 web · 23 graphics · 1 mobile = 39**.

## Structure

```
src/
  App.jsx                  page composition
  styles.css               design system + all layout
  data/projects.js         ← edit projects, services, contact details here
  components/
    ProjectCard.jsx        index card
    ProjectImage.jsx       image + designed fallback if an asset can't load
    Lightbox.jsx           project detail dialog (Esc / ← → supported)
  lib/useReveal.js         scroll reveals with reduced-motion + safety fallback
```

## Editing content

Everything lives in `src/data/projects.js`:

- **Add a project** — push `{ title, category, scope, image, blurb }` to the `raw` array.
  `category` must be `web`, `design`, or `mobile`. Images resolve against the
  `MEDIA` base URL at the top of the file.
- **Change wording** — `SERVICES`, `PROCESS`, and `CONTACT` are plain arrays/objects.
- **Counts, filters and indices** all derive automatically.

## Images

Project screenshots are hotlinked from the studio's own server
(`fripalsolutions.online/storage/projects/…`), which keeps this repo light and means
new work only needs a data entry, not a re-upload. If an image is unreachable, the card
renders a designed placeholder (initials + discipline) instead of a broken image, so the
page stays presentable offline.

To self-host instead, drop files into `public/work/` and change `normalizeImage` in
`src/data/projects.js` to return `/work/<file>`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview
```

## Deploy

The site is a static Vite build. Vercel project **`acurastudio-portfolio`** is already
set to the `vite` preset, so pushing this branch produces a working deployment —
build `npm run build`, output `dist`.

## Accessibility & performance notes

- Skip link, semantic landmarks, `aria-selected` filter tabs, live result count.
- Lightbox is keyboard driven (Esc to close, arrows to move) and locks scroll.
- Scroll reveals respect `prefers-reduced-motion` and have a 2s safety net so content
  can never stay hidden.
- Fonts are self-hosted via Fontsource (no third-party font requests).
- Images are lazy-loaded and decoded async; only the hero is eager.

## Placeholders / TODO

- The `Phone`/`WhatsApp`/`email` values are the studio's published details — verify
  before launch if they change.
- Project blurbs are written from the studio's own one-line descriptions and the
  screenshots; have the studio confirm the exact client names and dates.
- Social links (Instagram/TikTok) are intentionally omitted — the studio's portfolio page
  does not publish any handles.
