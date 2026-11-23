# Menu — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Menu catalog in `src/data/catalog.js` (Req M-1)
  - 18 dishes: 4+ per type, each with costPer, difficulty, veg/vegan/gf,
    scare 1–4, description.
  - _Verify: generated smoke test asserts 18 dishes, 4 types._

- [x] 2. `recommendMenu` in `src/lib/engine.js` (Req M-2, M-3)
  - Weighted scoring (diet +3/+2/+2, scare +1, cheap +1); top 3 per type.
  - _Verify: Node smoke test — vegan dish tops mains for the demo party._

- [x] 3. Menu tab UI in `src/App.jsx` (Req M-4, M-6)
  - "GhostHost suggests" picks + full catalog with toggles; per-dish
    cost per head and menu total for the headcount.
  - _Verify: toggle a dish → Budget tab total moves by costPer × headcount._

- [x] 4. Live re-rank on diet / spook change (Req M-5)
  - Ranking derived via `useMemo` from `{ party, guests }`.
  - _Verify: change spook 1 → 4 → Brain Cupcakes (scare 3) climbs the
    dessert ranking; add a vegan guest → vegan mains climb._
