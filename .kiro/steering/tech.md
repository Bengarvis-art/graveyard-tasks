# Tech Steering — Graveyard Tasks

## Stack
- Plain HTML, CSS, and JavaScript. No framework, no build step, no backend.
- Runs by opening `index.html` in any modern browser, or from any static host.
- Google Fonts (Creepster, Special Elite, Inter) with system fallbacks, so the
  app still works offline with fallback fonts.

## Rules
- Keep it to three files (`index.html`, `styles.css`, `app.js`) plus docs.
- No placeholder text and no broken features: every button on the page works.
- Escape all user-supplied text before inserting it into the DOM.
- Persist state in localStorage only; never send task data anywhere.
- Date comparisons are date-only (`YYYY-MM-DD` strings) to avoid time-zone bugs.
- Respect `prefers-reduced-motion`; keep keyboard focus visible.
- The `.kiro/` directory must stay in the repo root and must NOT be gitignored.
