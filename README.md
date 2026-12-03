# 🎃 Graveyard Tasks

**Kiroween 2026 — Costume Contest**

A haunted to-do app. Unfinished tasks rise as ghosts, completed tasks are
laid to rest, and overdue tasks become restless spirits that rattle, glow red,
and will not let you sleep.

## How to run
No install, no build, no backend. Open `index.html` in any modern browser —
or serve the folder with any static host (e.g. `python3 -m http.server`).

Your tasks are stored only in your browser (`localStorage`, key
`graveyard-tasks-v1`). Nothing leaves your machine.

## Features
- **Add / edit / delete tasks** — title, due date, priority (low / medium / high), notes
- **Lay tasks to rest** — mark done; the soul is saved and the task is struck through
- **Restless spirits** — overdue tasks glow red, rattle, and get a "Restless — overdue" badge
- **Filters** — All / Alive / Restless / Laid to rest, with live counts
- **Search** — case-insensitive, across titles and notes
- **Sort** — by due date, priority, newest, or oldest
- **Stats bar** — alive, restless, laid to rest, souls saved, and a day streak
  (lay at least one task to rest every day to keep the flame alive)
- **Clear laid-to-rest** — sweep finished tasks out of the graveyard
- **Persistence** — tasks survive reloads; three example tasks are seeded on first run
- **Haunted UI** — glowing pumpkins, moon, drifting fog, floating ghosts,
  flying bats, responsive layout, reduced-motion support, keyboard-accessible

## Category
**Costume Contest** — any app, with a haunting, polished, unforgettable
user interface. Design is the point: the whole page is the costume.

## How Kiro was used
Spec-driven development in Kiro. See [KIRO_USAGE.md](KIRO_USAGE.md) and the
`.kiro/` directory at the repo root:
- `.kiro/specs/graveyard-tasks/requirements.md`, `design.md`, `tasks.md`
- `.kiro/steering/product.md`, `.kiro/steering/tech.md`
- `.kiro/hooks/on-save.json` (on-save verification hook)

## Project layout
```
graveyard-tasks/
├── index.html          # structure
├── styles.css          # haunted theme
├── app.js              # state, rendering, localStorage
├── README.md
├── KIRO_USAGE.md
└── .kiro/              # Kiro specs, steering, hooks (NOT gitignored)
    ├── specs/graveyard-tasks/
    ├── steering/
    └── hooks/
```

## License
MIT — see `LICENSE` when publishing to GitHub (required for the Devpost
submission: public repo, open-source licence).
