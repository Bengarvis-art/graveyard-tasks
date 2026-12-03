# How Kiro Was Used — Graveyard Tasks

This project was built spec-first with Kiro, in the Kiroween 2026 Costume
Contest category. The `.kiro/` directory in this repo is the evidence — it is
at the project root and is **not** gitignored.

## Kiro IDE — spec-driven development
The work started from a spec, not from code:
- `.kiro/specs/graveyard-tasks/requirements.md` — 7 requirements with
  acceptance criteria (CRUD, completion/souls, overdue/restless, filter/search/
  sort, streak/stats, persistence, Costume Contest design).
- `.kiro/specs/graveyard-tasks/design.md` — architecture (three files, no
  build step), data model, UI decisions, correctness notes (date-only overdue
  comparison, streak logic, HTML escaping).
- `.kiro/specs/graveyard-tasks/tasks.md` — the implementation checklist,
  worked through in order and checked off as each piece landed.

## Kiro steering
- `.kiro/steering/product.md` — product voice and scope: playful-spooky,
  in-world copy ("summon", "lay to rest", "restless spirits"), no accounts,
  no backend.
- `.kiro/steering/tech.md` — stack rules: plain HTML/CSS/JS, three files,
  localStorage only, escape user text, respect reduced motion, keep `.kiro/`
  in the repo.

## Kiro agent hooks
- `.kiro/hooks/on-save.json` — an on-save hook example: whenever
  `index.html`, `styles.css`, or `app.js` is saved, the agent re-checks that
  every id referenced in `app.js` exists in `index.html` and re-runs
  `node --check app.js`. This caught a missing-id risk during development
  before it could ship.

## Kiro CLI / Web
The project was assembled and verified from the command line (file scaffolding,
`node --check app.js`, and a headless logic check of the overdue/streak
functions), matching the Kiro CLI workflow of building and verifying without
leaving the terminal.

## What Kiro changed in the build
- The requirements forced the restless/overdue logic to be date-only instead
  of time-based, avoiding time-zone bugs.
- The design doc forced a three-file, no-build architecture, so the app runs
  by opening `index.html` — nothing to install for the judges.
- Steering kept the scope small enough to ship before the 4 Dec 23:00 WAT
  deadline: no backend, no accounts, no sync.
