# GhostHost — Tasks (Kiro Spec)

> Implementation plan for the spec in `requirements.md` / `design.md`.
> All tasks completed 2026-11-23. Each task lists its requirement + the
> verification that was actually run.

- [x] 1. Scaffold the project (Req 12.1)
  - Vite + React template, Tailwind CSS 4 via `@tailwindcss/vite`.
  - _Verify: `npm install` clean, `npm run build` succeeds._

- [x] 2. Install Kiro CLI and record usage (contest requirement)
  - `curl -fsSL https://cli.kiro.dev/install | bash` → kiro-cli 3.5.0.
  - Login NOT done: requires browser OAuth / Builder ID (see KIRO.md).

- [x] 3. Write the spec first: requirements.md, design.md, tasks.md (this file)

- [x] 4. Build the local knowledge base `src/data/catalog.js` (Req 4.1, 5.1, 6.1, 7.1)
  - 8 themes, 4 spook levels, 24 costumes, 18 dishes, 16 decor items,
    20 tracks, 10 activities — all with cost/difficulty/scare metadata.
  - _Verify: counts asserted by reading the file; engine smoke test._

- [x] 5. Build the recommendation engine `src/lib/engine.js` (Req 3, 4.2, 5.2, 6.2, 7.2, 8, 9)
  - `budgetBreakdown`, `recommendCostumes`, `recommendMenu`,
    `recommendDecor`, `buildPlaylist`, `buildTimeline`, `hauntScore`,
    `advisorTips`, plus sample demo data.
  - _Verify: Node smoke test — demo budget $235/$250 (94%, $15 left),
    Haunt Score 100 "Legendary Haunt", top costume "Mummy",
    playlist 33 tracks / 122 min, timeline 8 slots._

- [x] 6. Build the UI `src/App.jsx` + haunted theme `src/index.css` (Req 1, 2, 11)
  - Header with flickering Creepster title, drifting fog, floating ghosts.
  - Party setup strip (name/date/time/budget/theme/location/spook level).
  - 8 tabs: Dashboard, Guests, Budget, Menu, Costumes, Decor, Playlist,
    Night Plan. Export JSON, restore demo, start empty.
  - _Verify: `npm run build` ✓; `vite preview` serves index (200),
    JS bundle (200), CSS (200), title "GhostHost — Smart Rule-Engine Halloween Party Planner"._

- [x] 7. Persistence + export (Req 10)
  - `localStorage` key `ghosthost-party-v1`, JSON export download.
  - _Verify: state round-trips through loadState(); export creates a Blob download._

- [x] 8. Haunted UI polish pass (Req 11)
  - Fixed: demo party was $85 OVER budget on first paint → budget raised
    to $250 (now $235/$250, 94%). Playlist builder only reached 72 min →
    cycles the crate to reach 122 min. Duplicate track keys fixed with
    index-suffixed React keys.

- [x] 9. Repo hygiene for Devpost (contest requirement)
  - MIT LICENSE, README.md, KIRO.md write-up, DEPLOY.md, .gitignore that
    explicitly does NOT ignore `.kiro/`, git init + initial commit.
  - _Verify: `git status` clean; `git ls-files` includes `.kiro/`; no secret
    in repo (`grep -ri "api[_-]?key\|secret\|token" --exclude-dir=node_modules` — only the words "No API keys" in UI copy)._

- [ ] 10. Deploy to a free host (Vercel/Netlify/GitHub Pages) — NEEDS BROWSER
  - `vercel --prod` / Netlify / GitHub Pages all need OAuth login in a
    browser. NOT attempted from this VM. See DEPLOY.md for the 3 commands.
  - Until then the app is runnable locally (`npm install && npm run dev`).

- [ ] 11. Demo video (< 3 min, YouTube) — SEPARATE STEP, not attempted here.
- [ ] 12. Devpost submission form — NEEDS BROWSER (account + form).

- [x] 13. Reviewer round 2 — deepen `.kiro`, honest framing, Scare-Meter
  (done 2026-11-24, after 3-reviewer feedback: the biggest scoring risk
  was a thin `.kiro` and "AI" claims without a model)
  - Per-feature specs: `.kiro/specs/{guests,budget,menu,costumes,decor,
    playlist,night-plan,haunt-score}/` — requirements/design/tasks each.
  - Steering: `ghost-persona.md` (house spirits' voice) +
    `code-conventions.md` (layers, style, test discipline).
  - Hooks: `verify-and-guard.json` rewritten — 4 hooks, all running real
    commands (`npm run build` on save; regenerate catalog-count tests +
    `npm test` on engine/catalog save; `npm run scan-secrets`
    pre-commit; spec-first reminder). Scripts added:
    `scripts/smoke-test.mjs`, `scripts/generate-engine-tests.mjs`,
    `scripts/secret-scan.sh` (+ `generated-catalog-checks.mjs`).
    npm scripts: `test`, `test:generate`, `scan-secrets`.
  - Scare-Meter: `scareMeter()` in `engine.js` (spook 40% + decor avg
    scare 35% + dark/spooky playlist share 25%) + Dashboard card.
    Pure derived value, no new stored state.
  - Honest framing: "AI Halloween Party Planner" → "Smart Rule-Engine
    Halloween Party Planner" in README, `index.html`, `App.jsx`,
    `package.json`, `engine.js` header, master design.md, steering
    tech.md. Copy now says what the engine is: weighted deterministic
    scoring, no model, no API key.
  - "Séance Mode" idea: SKIPPED — a full interactive séance flow is a
    new multi-screen feature; the small, safe Scare-Meter covers the
    "dynamic" ask instead without risking the 4 Dec deadline.
  - _Verify: `npm run test:generate && npm test` green; `npm run build`
    0 errors; `npm run scan-secrets` clean; `vite preview` + curl 200s._
