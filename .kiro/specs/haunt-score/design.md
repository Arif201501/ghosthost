# Haunt Score & Scare-Meter — Design (Kiro Spec)

## Haunt Score (`hauntScore` in `src/lib/engine.js`)

```
checks (points):
  party name set            10
  date set                  10
  guests >= 4               15
  ≥ 1 guest confirmed       10
  menu >= 4 dishes          15
  decor >= 5 items          15
  playlist >= 8 tracks      10
  budget > 0                15
score = min(100, Σ done points)   // max is exactly 100 by construction
```

The weights are a product decision, not a measurement: guests, menu and
decor are the work of the party (15 each), the rest are one-line setup
(10 each). The 100-point cap is redundant by construction but kept as a
guard — a future 9th check must never push the score past 100.

## Scare-Meter (`scareMeter` in `src/lib/engine.js`)

```
spookPart  = (spookLevel - 1) / 3 × 40        // 0 at level 1, 40 at level 4
decorPart  = avgScare(checked decor) / 4 × 35 // 0–35; no decor → 0
musicPart  = darkOrSpookyShare(playlist) × 25 // 0–25; empty → 0
meter      = round(spookPart + decorPart + musicPart)   // 0–100
label      = ≥75 Terrifying 😱 · ≥55 Properly Haunted 🧟
             ≥30 Spooky Fun 👻 · else Cute & Cozy 🎃
```

Why these weights: the spook level is the host's *intent* (40%), decor
is what guests will *see* (35%), music is what they will *hear* (25%).
A level-4 party with no decor and a fun playlist scores only 40 — the
meter calls the bluff, which is exactly its job. Conversely a level-1
party cannot score above 60 even with maximum decor and the darkest
playlist, because the host declared it a family party.

## Advisor (`advisorTips`)

First matching rule wins per concern; rules are checked in order
(tight budget → over budget → kids + scare → maybes → no costumes).
Empty tip list falls back to "The house is ready". Tips are data
(`{ icon, title, body }`), rendered by the Dashboard "GhostHost
whispers…" card — the ghost persona for tips lives in
`.kiro/steering/ghost-persona.md`.

## UI (Dashboard)

- Haunt Score card: big number, rank label, glowing border, 8 checks
  listed with ✓/○.
- Scare-Meter card next to the budget meter: gradient bar (slime →
  pumpkin → blood), numeric value + label, and a one-line breakdown
  ("Spook 3 · decor avg 2.4 · 45% dark tracks") so the number is
  explainable at a glance.
