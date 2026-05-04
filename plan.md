Problem: turn `prd.md` into an executable implementation plan for the D&D Session 0 presentation app so future work can progress from a tracked todo list instead of an unstructured spec.

Approach:
- Use `prd.md` as the primary source of truth for scope and sequencing.
- Preserve the current repository reality: the scaffold described in the PRD does not exist yet, so initial work must create the Vite multi-page structure before feature implementation.
- Break the project into dependency-aware milestones that map cleanly to the PRD: scaffold, content/config, landing page, presentation renderer, navigation, theming/polish, and docs.

Todos:
- Create the base Vite multi-page scaffold (`index.html`, `presentation.html`, `src/`, `content/`, `public/`, `vite.config.js`, `vercel.json`, `.env.example`).
- Add JSON content files and `src/config.js` so locale, theme, accent color, and content loading work from one source of truth per language.
- Implement the landing page from JSON metadata with hero image, overlay text, metadata rows, and CTA routing to `/presentation`.
- Implement the presentation renderer that reads slide data and supports `tags`, `checklist`, and `twocol` extras.
- Add presentation navigation with previous/next controls, keyboard arrows, slide counter, and progress pips.
- Apply the shared design system with theme tokens, typography, accent-color usage, responsive layout, and minimal static styling consistent with the PRD.
- Write repository docs covering local development, build/deploy flow, and the JSON schema/content editing model.

Notes:
- Current repository contents are still prototypes and design docs; implementation work will create the actual application structure from scratch.
- The PRD explicitly requires no backend, no persistence, and no player input. Future implementation should stay presentation-only unless requirements change.
- Locale-specific content lives in JSON files, while only locale/theme/accent are env-driven. Campaign metadata should remain in JSON, not env vars.
