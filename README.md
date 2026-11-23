# 👻 GhostHost — Smart Rule-Engine Halloween Party Planner

> **Built with Kiro for [Kiroween 2026](https://kiroween.devpost.com/) — Costume Contest category.**
> Plan a whole Halloween party: guests, budget, spooky menu, costumes, decor,
> playlist and the night-of timeline — with a haunted-mansion UI and smart
> suggestions computed entirely on your device. No API keys, no accounts,
> no servers.

![Haunt Score](https://img.shields.io/badge/Haunt_Score-100%2F100-orange)
![License](https://img.shields.io/badge/license-MIT-green)
![Kiro](https://img.shields.io/badge/built_with-Kiro-purple)

## 🎃 What it does

| Tab | What you get |
|---|---|
| **Dashboard** | Haunt Score (0–100 readiness), live Scare-Meter, budget meter, "GhostHost whispers" advice, tonight at a glance |
| **Guests** | Add guests with diet + costume, tap to cycle RSVP (maybe → yes → no) |
| **Budget** | Food per confirmed guest + decor + activities, cost-per-guest, over-budget warning |
| **Menu** | 18 spooky dishes ranked for your guests' diets (vegan / vegetarian / gluten-free) |
| **Costumes** | 24 ideas ranked by theme, spook level and per-guest budget — solo + group |
| **Decor** | 16-item checklist across 5 rooms, with GhostHost's suggested set + per-room progress |
| **Playlist** | 20 tracks; summon a ~2-hour set sequenced for your spook level |
| **Night Plan** | A timed run-of-show generated from your start time |

**The "brain" is a smart rule engine** (`src/lib/engine.js`) over a curated
local catalog (`src/data/catalog.js`) — weighted, deterministic scoring, not
a language model: there is no model, no API key and no network call behind
any suggestion. Change the spook level, theme, budget or a guest's diet and
every ranking re-computes instantly — same inputs, same party, and every
suggestion is explainable in one sentence.

**The flow is one click:** enter your guests + budget → the engine plans the
whole party (menu, costumes, decor, playlist, night timeline) and the
Dashboard tells you how ready it is (Haunt Score) and how scary it will
feel (live Scare-Meter, driven by spook level + decor + playlist mood).

## 🚀 Run it

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm test           # Node smoke test: budget, Haunt Score, playlist, re-ranking, Scare-Meter
npm run scan-secrets  # prove the repo contains no keys/tokens
```

No environment variables. No API keys. Nothing to configure.

## 👻 Demo data included

The app boots with a complete demo party — **"The Haunted Hollow Bash"**
(Oct 31, 2026, 19:00, Haunted Mansion theme, spook level 3, $250 budget,
8 guests from the Addams family, Haunt Score 100/100) — so judges can click
through every feature with zero setup. Use **"Start empty"** to plan your
own, **"Restore demo party"** to bring it back, and **"Export plan (JSON)"**
to download the whole plan. Everything persists in `localStorage`.

## 🛠️ Tech

- **React 19 + Vite + Tailwind CSS 4** — single-page app, no backend
- **Kiro** — CLI 3.5.0, spec-driven development (see `KIRO.md` and `.kiro/`)
- **Zero paid services** — the only external request is Google Fonts
  (Creepster + Inter), which degrades gracefully to system fonts offline

## 📁 Repo map

```
.kiro/specs/ghosthost/   master spec: requirements.md · design.md · tasks.md
.kiro/specs/{guests,budget,menu,costumes,decor,playlist,night-plan,haunt-score}/
                         per-feature spec (requirements · design · tasks each)
.kiro/steering/          product.md · tech.md · structure.md · ghost-persona.md · code-conventions.md
.kiro/hooks/             verify-and-guard.json (4 hooks: build-on-save, regenerate+run tests,
                         no-secrets pre-commit, spec-first reminder) · README.md
.kiro/agents/            party-planner-agent.md · ui-haunt-agent.md
scripts/                 smoke-test.mjs · generate-engine-tests.mjs · secret-scan.sh
                         (+ generated-catalog-checks.mjs, auto-generated from the catalog)
src/data/catalog.js      8 themes · 24 costumes · 18 dishes · 16 decor · 20 tracks · 10 activities
src/lib/engine.js        budget / ranking / playlist / timeline / Haunt Score / Scare-Meter / advisor
src/App.jsx              all UI (8 tabs)    src/index.css  haunted theme + animations
```

## 🧭 How Kiro was used (spec → tasks → implementation)

1. **Spec first** — every feature started as a requirement in
   `.kiro/specs/<feature>/requirements.md` (EARS style:
   `WHEN … THE SYSTEM SHALL …`), then a design note, then a task list.
   The master spec lives in `.kiro/specs/ghosthost/`.
2. **Steering always on** — `.kiro/steering/` sets the product rules
   (haunted UI *is* the product, demo-first, honest numbers), the ghost
   persona voice, the tech constraints (no backend, no key-dependent
   dependency) and the code conventions (engine / catalog / UI layers).
3. **Hooks guard the loop** — `.kiro/hooks/verify-and-guard.json` runs the
   build on save, regenerates the catalog-count tests + runs the smoke
   test when the engine or catalog changes, scans for secrets before
   commit, and reminds the agent to write the spec before the code.
4. **Agents own slices** — `party-planner-agent` owns the engine and
   `ui-haunt-agent` owns the haunted look (see `.kiro/agents/`).
5. **Verify, then commit** — `npm test` + `npm run build` green before
   any commit. Full write-up: [`KIRO.md`](KIRO.md).

## 📜 License

MIT — see [LICENSE](LICENSE).
