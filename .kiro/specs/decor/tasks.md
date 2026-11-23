# Decor — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Decor catalog in `src/data/catalog.js` (Req D-1)
  - 16 items across 5 rooms, each with cost, effort, scare, essential flag.
  - _Verify: generated smoke test asserts 16 items, 5 rooms._

- [x] 2. `recommendDecor` in `src/lib/engine.js` (Req D-2, D-3)
  - Weighted scoring + greedy fill to ~25% of budget, essentials always in.
  - _Verify: Node smoke test — demo suggested set includes fog machine,
    total within the $62 allowance + essentials._

- [x] 3. Decor tab UI in `src/App.jsx` (Req D-4, D-5)
  - Suggested set + checklist grouped by room with per-room progress.
  - _Verify: check all Living Room items → 5/5; uncheck one → Budget
    tab decor total drops._

- [x] 4. Decor scare feeds the Scare-Meter (Req D-6)
  - `scareMeter` reads the checked decor items' average scare.
  - _Verify: smoke test — checking only scare-1 decor lowers the meter
    vs the demo set._
