# Budget — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. `budgetBreakdown` in `src/lib/engine.js` (Req B-1…B-4)
  - Food Σ(costPer × headcount) + decor Σ(cost) + fixed $25 activities;
    returns total, remaining, perGuest, over, pct.
  - _Verify: Node smoke test — demo party $235/$250, $15 left, 94%._

- [x] 2. Budget tab UI in `src/App.jsx` (Req B-4, B-5)
  - Breakdown table, editable budget, over-budget banner in red.
  - _Verify: set budget $10 in the UI → red "OVER BUDGET" state appears._

- [x] 3. Live recompute (Req B-6)
  - Budget derived via `useMemo` from `{ party, guests, menu, decor }`.
  - _Verify: toggle a dish / change an RSVP → Budget tab updates
    without reload._

- [x] 4. Demo party under budget (Req B-7)
  - First version rendered $85 OVER budget on first paint; fixed by
    raising the demo budget to $250 (now $235/$250).
  - _Verify: smoke test asserts demo total ≤ demo budget; `vite preview`
    first paint shows 94% used, not over._

- [x] 5. Advisor over-budget tip (Req B-5)
  - `advisorTips` suggests dropping the fog machine / screaming skeleton.
  - _Verify: smoke test — over-budget party returns the tip._
