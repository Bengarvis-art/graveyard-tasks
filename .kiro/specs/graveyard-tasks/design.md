# Design — Graveyard Tasks

## Overview
A single-page app in three files: `index.html` (structure), `styles.css`
(haunted theme), `app.js` (state + rendering). No build step, no backend,
no framework. Data lives in `localStorage` under `graveyard-tasks-v1`.

## Architecture
```
index.html  — semantic sections: header (stats), add-task form, filters/search,
              task list, lore panel, footer. Loads styles.css + app.js.
styles.css  — CSS custom properties for the palette; fog/moon/ghost/bat
              animations; responsive breakpoints at 640px; reduced-motion support.
app.js      — IIFE. State: tasks[], filter, editingId.
              Functions: load/save, seed, isOverdue, computeStreak,
              visibleTasks (filter+search+sort), render, event handlers.
```

## Data model
```js
Task {
  id: string,          // 't' + base36 timestamp + random
  title: string,       // required, max 120 chars
  notes: string,       // optional, max 200 chars
  due: string,         // '' or 'YYYY-MM-DD'
  priority: 'low' | 'medium' | 'high',
  done: boolean,
  createdAt: number,   // epoch ms
  completedAt: number | null
}
```

## UI decisions
- Palette: near-black violet background, amber/orange pumpkin glow, violet
  accents, red for restless, green for laid to rest.
- Typography: Creepster for the title, Special Elite for panel headings,
  Inter for body (Google Fonts with system fallbacks).
- Atmosphere: fixed moon with glow, drifting fog layers, floating ghosts,
  flying bats, flickering pumpkins — all CSS, no images, no JS needed.
- Restless tasks get a red gradient and a subtle rattle animation.
- Toasts confirm every action (summon, lay to rest, banish, clear).
- Accessibility: labelled inputs, aria-live task list, focus outlines,
  `prefers-reduced-motion` disables animation.

## Correctness
- Overdue = `!done && due < today` (date-only comparison, no time-zone drift).
- Streak counts consecutive completion days ending today, or yesterday if
  nothing was completed yet today.
- All user text is HTML-escaped before insertion (no XSS via task titles).
- Sorting is stable: due-date sort falls back to newest first.

## Testing performed
- `node --check app.js` (syntax).
- Manual checks: add/edit/delete/toggle, overdue classification, filters,
  search, sorting, clear-done, reload persistence, empty state.
