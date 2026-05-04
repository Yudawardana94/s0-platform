# Copilot Instructions

## Repository status

- This repository now contains the actual Vite multi-page app described by `prd.md`, alongside the earlier prototype and design-reference files.
- Current implementation lives in:
  - `content/` for locale-specific JSON content
  - `src/config.js` for env/config resolution
  - `src/pages/` for page entry points
  - `src/components/` for page renderers
  - `src/styles/` for shared and page-specific CSS
- Keep using the prototype HTML and design markdown files as visual references, but treat the Vite app as the source of truth for behavior.

## Build, test, and lint commands

- Install dependencies: `npm install`
- Start local development: `npm run dev`
- Build production output: `npm run build`
- Preview the built output: `npm run preview`
- There is no test runner or lint setup in the repository yet, so there is no single-test command.

## High-level architecture

- This is a **pure static two-page app** built with Vite and vanilla JS:
  1. `index.html` loads `src/pages/landing.js`
  2. `presentation.html` loads `src/pages/presentation.js`
- `src/config.js` is the main boundary between build-time configuration and runtime rendering:
  - selects locale content from `content/session0.id.json` or `content/session0.en.json`
  - resolves `VITE_LOCALE`, `VITE_UI_THEME`, and `VITE_ACCENT_COLOR`
  - applies the chosen theme and accent color to the document root
- `src/components/Landing.js` renders the landing page from `meta`
- `src/components/Presentation.js` renders one slide at a time from `slides[]`, including the supported `extra` variants:
  - `tags`
  - `checklist`
  - `twocol`
- Styling is split between shared tokens/base rules in `src/styles/main.css` and page-specific CSS in `landing.css` and `presentation.css`.
- Deployment is static-only. `vercel.json` rewrites `/presentation` to `presentation.html`.

## Key conventions

- Treat the locale JSON files as the **single source of truth** for campaign metadata and slide content. Content edits should happen in `content/`, not in component code.
- Keep the app **stateless and presentation-only**. No backend, no persistence, no player input, no auth.
- Preserve the current separation:
  - `pages/` wires an entry point
  - `components/` renders content
  - `styles/` owns appearance
  - `config.js` owns env/content selection
- The current implementation follows the newer PRD design system rather than the older prototype font stack:
  - system serif (`Georgia`) for headings/body
  - system monospace (`Courier New`) for UI labels and buttons
  - 720px centered reading column
  - flat surfaces, no shadows, 0.5px borders/dividers
  - accent color used narrowly for CTA emphasis and progress state
- Maintain Indonesian and English parity when changing copy or slides. The slide structure and supported `extra` shapes should stay mirrored across both locale files.
- Prefer extending the existing slide renderer instead of hardcoding one-off slide layouts. New presentation content should fit the JSON schema before adding new rendering rules.
