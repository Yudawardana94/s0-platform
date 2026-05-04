# Session 0 Presentation App

A lightweight, stateless two-page web app for running a D&D Session 0 presentation. Content lives in locale-specific JSON files, while theme, locale, and accent color are controlled through Vite environment variables.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the built site locally |

There is no test or lint command in the repository yet.

## Project structure

```text
content/
  session0.id.json
  session0.en.json
public/
  favicon.svg
src/
  components/
    Landing.js
    Presentation.js
  pages/
    landing.js
    presentation.js
  styles/
    main.css
    landing.css
    presentation.css
  config.js
index.html
presentation.html
vite.config.js
vercel.json
```

## Content model

Each locale file in `content/` is the source of truth for both the landing page and the presentation deck.

```json
{
  "meta": {
    "locale": "id",
    "gameTitle": "The Frozen North",
    "gameSystem": "Dungeons & Dragons 5e",
    "dmName": "Sarah Mitchell",
    "date": "Sabtu, 14 Juni 2025",
    "time": "19.00 WIB",
    "heroImageUrl": "https://...",
    "title": "Session 0",
    "description": "Sepakati fondasi kampanye sebelum petualangan dimulai."
  },
  "slides": [
    {
      "id": "unique-slug",
      "tag": "Short label",
      "title": "Slide Title",
      "body": ["First paragraph.", "Second paragraph."],
      "extra": {}
    }
  ]
}
```

Supported `extra.type` values:

- `tags`
- `checklist`
- `twocol`

## Environment variables

Copy `.env.example` to `.env.local` for local development.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_LOCALE` | `id` | Selects `content/session0.id.json` or `content/session0.en.json` |
| `VITE_ACCENT_COLOR` | `#a855f7` | Accent color used for the CTA border and progress pips |
| `VITE_UI_THEME` | `dark` | Chooses the `dark` or `light` theme at load time |

## Deployment

The app is configured for Vercel:

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Add the `VITE_*` environment variables in project settings.
4. Redeploy after any environment variable change.

`vercel.json` rewrites `/presentation` to `presentation.html` so the landing page can link to the presentation route cleanly after deployment.
