# Costumes — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Costume catalog in `src/data/catalog.js` (Req C-1)
  - 24 costumes across 8 vibes, incl. group costumes, each with cost,
    difficulty, scare, DIY tip.
  - _Verify: generated smoke test asserts 24 costumes, ≥ 1 group._

- [x] 2. `recommendCostumes` in `src/lib/engine.js` (Req C-2, C-3)
  - Weighted scoring + stepped per-guest budget cap ($60/$35/$20/$12).
  - _Verify: Node smoke test — demo top costume "Mummy"; $80 budget
    party's top picks all ≤ $20._

- [x] 3. Costumes tab UI in `src/App.jsx` (Req C-4, C-5)
  - Ranked picks + full catalog, vibe filter, group-only filter,
    "already taken" markers from guest costume fields.
  - _Verify: filter "elegant" → only elegant cards; assign a costume to
    a guest → its card shows as taken._

- [x] 4. Live re-rank (Req C-6)
  - Ranking derived via `useMemo` from `{ party, guests }`.
  - _Verify: switch theme Haunted Mansion → Vampire Ball → elegant
    costumes climb to the top._
