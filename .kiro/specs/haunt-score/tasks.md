# Haunt Score & Scare-Meter — Tasks (Kiro Spec)

> Haunt Score tasks completed 2026-11-23; Scare-Meter tasks completed
> 2026-11-24. Verification actually run is listed.

- [x] 1. `hauntScore` in `src/lib/engine.js` (Req H-1…H-3, H-5)
  - 8 weighted checks, rank labels, per-check done state.
  - _Verify: Node smoke test — demo 100 "Legendary Haunt"; empty 0
    "Just Waking Up" (correctness property P2)._

- [x] 2. `advisorTips` in `src/lib/engine.js` (Req H-4)
  - Five contextual rules + "house is ready" fallback.
  - _Verify: smoke test — over-budget, kids + scare, and maybes tips
    each fire for a matching party._

- [x] 3. Dashboard Haunt Score card in `src/App.jsx` (Req H-1…H-3)
  - Glowing score card with rank + checklist.
  - _Verify: `vite preview` first paint shows 100/100._

- [x] 4. `scareMeter` in `src/lib/engine.js` (Req H-6…H-8)
  - Pure derived function: spook 40% + decor avg scare 35% +
    dark/spooky playlist share 25%; no stored state.
  - _Verify: smoke test — demo meter 50–60 ("Spooky Fun"); spook-1 +
    cute decor + fun playlist < 30; raising spook 1 → 4 raises the meter._

- [x] 5. Scare-Meter card on the Dashboard (Req H-6, H-7)
  - Gradient bar + label + one-line breakdown of the three inputs.
  - _Verify: `npm run build` clean; `vite preview` — change spook
    level and watch the meter move live._
