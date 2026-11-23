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
    JS bundle (200), CSS (200), title "GhostHost — AI Halloween Party Planner"._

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
