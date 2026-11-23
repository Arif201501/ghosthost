# GhostHost — Design (Kiro Spec)

## Overview

A Vite + React 19 single-page app, styled with Tailwind CSS 4. All state
lives in one top-level component (`src/App.jsx`) and persists to
`localStorage`. All "intelligence" is a deterministic, rule-based engine
(`src/lib/engine.js`) over a curated local catalog (`src/data/catalog.js`).
There is no backend, no database, no network dependency for core function.

```
src/
├── main.jsx            # React entry (Vite template, unchanged)
├── App.jsx             # All UI: header, setup strip, 8 tabs, footer
├── index.css           # Tailwind v4 theme + haunted animations (fog, flicker, float)
├── data/catalog.js     # 8 themes · 24 costumes · 18 dishes · 16 decor · 20 tracks · 10 activities
└── lib/engine.js       # budget, costume/menu/decor/playlist/timeline ranking, Haunt Score, advisor
```

## Key design decisions

### 1. Smart rule engine instead of an LLM API
The contest brief says "saran cerdas berbasis data lokal + template pintar
(TANPA API key eksternal)". An LLM call would need a key, cost money, and
fail offline. Instead every recommendation is a transparent weighted score:

| Engine | Inputs | Scoring |
|---|---|---|
| Costumes | theme vibe, spook level, per-guest budget, group size | +3 vibe match, +2 scare fit, +2 fits budget, +1 group, +1 easy DIY |
| Menu | guest diets, spook level, cost | +3 vegan match, +2 vegetarian, +2 gluten-free, +1 scare fit, +1 cheap |
| Decor | spook level, 25% of budget | +3 essential, +2 scare fit, +1 cheap; greedy fill to budget |
| Playlist | spook level | mood order dark→fun or fun→dark, then energy; cycles the crate to reach ~2 h |
| Budget | confirmed guests × menu cost + decor + $25 activities | live recompute on every state change |
| Haunt Score | 8 completeness checks | 10–15 pts each, capped at 100, with rank labels |
| Advisor | budget/head, over-budget, kids + scare, maybes, no costumes | first matching rule wins per concern |

Deterministic scoring is a feature for judges: same inputs → same party,
and every suggestion can be explained in one sentence in the UI.

### 2. One state object, one persistence key
`{ party, guests, menu[], decor[], playlist[] }` under `ghosthost-party-v1`.
Derived data (budget, score, rankings, timeline) is computed with
`useMemo` — never stored — so it can never go stale.

### 3. Demo-first
The app boots with the Addams-family demo party so the first paint already
shows Haunt Score 100, a full guest list, a $235/$250 budget and a 122-minute
playlist. "Start empty" and "Restore demo party" cover both judge flows.

### 4. Haunted UI system
- Palette: `#0a0612` background, `#ff7b1c` pumpkin, `#a78bfa` ghost violet,
  `#84cc16` slime, `#dc2626` blood. Bone-white text `#f5f0e6`.
- Display font Creepster (Google Fonts, graceful fallback to system sans).
- Motion: CSS-only fog drift, floating ghost emojis, flickering title,
  glowing Haunt Score card, rise-in tab transitions. No JS animation loop,
  no canvas — cheap and smooth on any machine.
- Emoji as iconography (no icon font, no image assets to ship).

## Correctness properties (checked by hand, see tasks.md)
- P1: Budget total = Σ(menu costPer × confirmed guests) + Σ(decor cost) + 25.
- P2: Haunt Score is 100 for the demo party and 0 for a fully empty party.
- P3: Playlist builder reaches ≥ 120 minutes by cycling the crate.
- P4: Changing spook level re-ranks costumes, menu, decor, playlist, timeline.
- P5: `npm run build` succeeds; `vite preview` serves index + JS + CSS with HTTP 200.

## Risks & trade-offs
- Google Fonts is the only external request; if blocked, the UI falls back
  to system fonts and stays fully usable.
- Costs are USD estimates for a US audience (Devpost judges); clearly
  labelled as estimates in the UI copy.
- localStorage is per-browser; the JSON export covers sharing/transfer.
