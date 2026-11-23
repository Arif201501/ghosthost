# 👻 GhostHost — AI Halloween Party Planner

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
| **Dashboard** | Haunt Score (0–100 readiness), budget meter, live "GhostHost whispers" advice, tonight at a glance |
| **Guests** | Add guests with diet + costume, tap to cycle RSVP (maybe → yes → no) |
| **Budget** | Food per confirmed guest + decor + activities, cost-per-guest, over-budget warning |
| **Menu** | 18 spooky dishes ranked for your guests' diets (vegan / vegetarian / gluten-free) |
| **Costumes** | 24 ideas ranked by theme, spook level and per-guest budget — solo + group |
| **Decor** | 16-item checklist across 5 rooms, with GhostHost's suggested set + per-room progress |
| **Playlist** | 20 tracks; summon a ~2-hour set sequenced for your spook level |
| **Night Plan** | A timed run-of-show generated from your start time |

**The "AI" is a rule-based recommendation engine** (`src/lib/engine.js`) over a
curated local catalog (`src/data/catalog.js`). Change the spook level, theme,
budget or a guest's diet and every ranking re-computes instantly — same
inputs, same party, and every suggestion is explainable in one sentence.

## 🚀 Run it

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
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
.kiro/specs/ghosthost/   requirements.md · design.md · tasks.md
.kiro/steering/          product.md · tech.md · structure.md
.kiro/hooks/             verify-and-guard.json (build-on-save, no-secrets, spec-first)
.kiro/agents/            party-planner-agent.md · ui-haunt-agent.md
src/data/catalog.js      8 themes · 24 costumes · 18 dishes · 16 decor · 20 tracks · 10 activities
src/lib/engine.js        budget / ranking / playlist / timeline / Haunt Score / advisor
src/App.jsx              all UI (8 tabs)    src/index.css  haunted theme + animations
```

## 📜 License

MIT — see [LICENSE](LICENSE).
