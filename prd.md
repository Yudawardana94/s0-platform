# PRD: D&D Session 0 — Presentation Web App

**Version:** 1.1 — Final
**Status:** Ready for Development
**Deployment Target:** Vercel (Pure Static + Vite)

---

## Changelog

| Version | Changes |
|---|---|
| 1.0 | Initial PRD — presentation only |
| 1.1 | Added landing page, two-page routing, expanded JSON schema and env vars |

---

## 1. Overview

A lightweight, stateless two-page web app for running D&D Session 0. The DM shares the landing page with players before the session, then opens the presentation on a shared screen and clicks through slides while verbally explaining each topic.

Content and structure are fully defined by a JSON file inside the project — no backend, no database, no user input collected.

---

## 2. Goals & Non-Goals

### Goals
- **Landing page** — displays campaign identity (title, system, DM, date, time, hero image) with a CTA to enter the presentation
- **Presentation** — slide-by-slide view driven by the DM, content fully defined by JSON
- All content defined in a single JSON file per language
- Campaign identity and session metadata stored in the JSON file
- Language switchable via `VITE_LOCALE` env var
- Dark and light theme toggled via `VITE_UI_THEME` env var
- Accent color configurable via `VITE_ACCENT_COLOR` env var
- Deploy to Vercel Free Tier in minutes

### Non-Goals
- No player input or form collection
- No state persistence — fresh every time the page loads
- No export, no share link, no PDF
- No real-time multiplayer or VTT integration
- No authentication

---

## 3. Architecture

```
Vite (build tool) + Vanilla JS + Pure Static Output
│
├── Dev   : vite dev server → http://localhost:5173
├── Build : vite build      → /dist (fully static)
└── Deploy: Vercel serves /dist
```

Two separate HTML entry points, both served as static files:

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Landing page |
| `/presentation` | `presentation.html` | Slide presentation |

- **Vite** — build tool only, zero runtime dependency
- **Vanilla JS** — no framework, bundle target < 50KB gzip
- **Pure static** — compatible with Vercel Free Hobby tier

---

## 4. Project Structure

```
session0-dnd/
│
├── content/
│   ├── session0.id.json       ← Bahasa Indonesia
│   └── session0.en.json       ← English
│
├── src/
│   ├── config.js              ← reads import.meta.env, exports config + content
│   │
│   ├── pages/
│   │   ├── landing.js         ← entry point for index.html
│   │   └── presentation.js    ← entry point for presentation.html
│   │
│   ├── components/
│   │   ├── Landing.js         ← renders landing page from JSON
│   │   └── Presentation.js    ← renders slides from JSON
│   │
│   └── styles/
│       ├── main.css           ← CSS variables, reset, typography
│       ├── landing.css        ← hero image, metadata rows, CTA button
│       └── presentation.css   ← layout, slide, nav, extras
│
├── public/
│   └── favicon.svg
│
├── index.html                 ← landing page entry
├── presentation.html          ← presentation entry
├── vite.config.js
├── vercel.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 5. Content JSON

The **single source of truth** for all content — both landing page metadata and presentation slides. Editing the JSON is the only action needed to change any content; no code changes required.

### Location

```
content/session0.id.json   ← loaded when VITE_LOCALE=id
content/session0.en.json   ← loaded when VITE_LOCALE=en
```

### Schema

```jsonc
{
  "meta": {
    "locale": "id",

    // Landing page fields
    "gameTitle": "Curse of Strahd",
    "gameSystem": "Dungeons & Dragons 5e",
    "dmName": "Pak Agus",
    "date": "Sabtu, 14 Juni 2025",
    "time": "19.00 WIB",
    "heroImageUrl": "https://...",  // full URL or relative path to /public

    // Presentation header fallback
    "title": "Session 0",
    "description": "Sepakati fondasi kampanye sebelum petualangan dimulai."
  },

  "slides": [
    {
      "id": "unique-slug",         // unique string, not displayed
      "tag": "Short label",        // small monospace label above title
      "title": "Slide Title",
      "body": [                    // array of paragraphs, min 1
        "First paragraph.",
        "Second paragraph."        // optional
      ],
      "extra": { ... }             // optional — see Extra Types below
    }
  ]
}
```

### Extra Types

All three types are supported. `extra` is optional on any slide.

**tags** — pill chips, for listing options or keywords:
```json
{
  "type": "tags",
  "items": ["Option A", "Option B", "Option C"]
}
```

**checklist** — bullet points with an empty checkbox beside each:
```json
{
  "type": "checklist",
  "items": ["Point one", "Point two", "Point three"]
}
```

**twocol** — two labelled columns side by side:
```json
{
  "type": "twocol",
  "cols": [
    { "label": "Left column", "items": ["Item A", "Item B"] },
    { "label": "Right column", "items": ["Item C", "Item D"] }
  ]
}
```

---

## 6. Environment Variables

All env vars use the `VITE_` prefix so Vite embeds them at build time.
Values are baked into the bundle — a **Redeploy** is required after changing them in Vercel dashboard.

| Env Var | Required | Default | Description |
|---|---|---|---|
| `VITE_LOCALE` | ✅ | `id` | `id` or `en` — determines which JSON file is loaded |
| `VITE_ACCENT_COLOR` | ❌ | `#a855f7` | Accent color for button border and active pip (hex) |
| `VITE_UI_THEME` | ❌ | `dark` | `dark` or `light` |

Campaign identity (game title, DM name, date, time, hero image) lives in the JSON file — not in env vars.

---

## 7. Landing Page

### Layout

- Full viewport width hero image, height `25vh`, `object-fit: cover`
- Dark semi-transparent overlay (~50% opacity) over the image
- Game title and game system centered over the image
- Below the image: centered content column, max-width `720px`
- Metadata rows followed by a CTA button

### Hero Image Overlay (centered on image)

1. `gameTitle` — large serif heading, off-white, ~30px, font-weight normal
2. `gameSystem` — small monospace label, dim gray, all-caps, letter-spaced, ~12px

### Metadata Rows (below image)

Three rows, each with a label and a value:

| Label (monospace, dim, all-caps) | Value (serif, off-white) |
|---|---|
| `Dungeon Master` / `Dungeon Master` | `meta.dmName` |
| `Tanggal` / `Date` | `meta.date` |
| `Waktu` / `Time` | `meta.time` |

Each row separated by a thin hairline rule (`0.5px`, very low opacity).

### CTA Button

- Label: `Mulai Session 0` / `Start Session 0`
- Centered below the metadata rows
- Monospace uppercase, transparent background, accent-colored border
- On click: navigates to `/presentation`

---

## 8. Presentation Page

### Layout

- Max content width: **720px**, centered
- Single slide visible at a time
- Three zones: **top bar**, **slide content**, **bottom nav**

### Top Bar

- Left: `meta.gameTitle · meta.dmName` — falls back to `meta.title` if gameTitle is empty
- Right: progress pips — one pip per slide, filled left to right as DM advances

### Slide Content

Each slide renders in this fixed order:

1. `tag` — small monospace label, dim gray, all-caps
2. `title` — large serif heading, off-white
3. `body` — paragraphs in muted gray, serif
4. `extra` — rendered below body if present

### Bottom Nav

- Left: **Previous** button — disabled on first slide
- Center: slide counter (`1 dari 8` / `1 of 8`)
- Right: **Next** button — disabled on last slide, label becomes `Selesai` / `Done`

### Keyboard Navigation

- `→` — advance to next slide
- `←` — go to previous slide

---

## 9. Shared Design System

### Theme

Applied via `data-theme` on `<html>`. Determined at load time from `VITE_UI_THEME` — no in-app toggle.

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0c0c0c` | `#fafaf9` |
| `--surface` | `#141414` | `#f4f4f3` |
| `--border` | `rgba(255,255,255,0.08)` | `rgba(0,0,0,0.08)` |
| `--text-primary` | `#f0f0f0` | `#111` |
| `--text-secondary` | `#888` | `#666` |
| `--text-tertiary` | `#555` | `#aaa` |

### Typography

- Headings: `Georgia`, serif
- Labels and buttons: `Courier New`, monospace
- Body text: `Georgia`, serif
- System fonts only — no web font loading, zero layout shift

### Rules

- No shadows, no gradients, no illustrations
- Borders and dividers: `0.5px solid var(--border)`
- One accent color (`VITE_ACCENT_COLOR`) used only on: active progress pip, CTA button border
- Button style: transparent background, monospace uppercase, accent border — hover shows `--surface`

---

## 10. Config Resolution (`src/config.js`)

```js
import contentId from '../content/session0.id.json'
import contentEn from '../content/session0.en.json'

const locale = import.meta.env.VITE_LOCALE ?? 'id'

export const content = { id: contentId, en: contentEn }[locale] ?? contentId

export const config = {
  locale,
  accentColor: import.meta.env.VITE_ACCENT_COLOR ?? '#a855f7',
  theme:       import.meta.env.VITE_UI_THEME      ?? 'dark',
}
```

---

## 11. Vite Multi-Page Config (`vite.config.js`)

```js
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main:         resolve(__dirname, 'index.html'),
        presentation: resolve(__dirname, 'presentation.html'),
      },
    },
  },
})
```

---

## 12. Vercel Configuration

### `vercel.json`
```json
{
  "buildCommand": "vite build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": null
}
```

### Deploy Steps

1. Push repo to GitHub
2. Import at vercel.com/new
3. Vercel auto-reads `vercel.json` — build settings are already correct
4. Go to **Settings → Environment Variables**, add `VITE_*` vars
5. Click **Redeploy**

---

## 13. Non-Functional Requirements

| Aspect | Target |
|---|---|
| JS bundle (gzip) | < 50KB total across both pages |
| Runtime dependencies | Zero |
| Build time | < 15 seconds |
| Browser support | Chrome, Firefox, Safari — last 2 versions |
| Mobile | Responsive, usable on tablet during screen share |
| Accessibility | WCAG AA contrast, full keyboard navigation |
| Vercel tier | Free Hobby |

---

## 14. Milestones

| # | Milestone | Deliverable |
|---|---|---|
| M1 | Project scaffold | Vite multi-page config, `vercel.json`, `config.js`, JSON files, `.env.example` |
| M2 | Landing page | Hero image, overlay text, metadata rows, CTA button |
| M3 | Slide renderer | `Presentation.js` reads JSON, renders all three extra types |
| M4 | Navigation | Prev/Next buttons + keyboard arrows + progress pips |
| M5 | Theme & design system | Dark/light CSS vars, shared typography, accent color |
| M6 | Polish | Responsive layout, slide transition animation |
| M7 | Docs | `README.md` with JSON schema reference + deploy guide |