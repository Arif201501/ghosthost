# Night Plan — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Activities catalog in `src/data/catalog.js` (Req N-3, N-4)
  - 10 activities with duration, scare 1–4, best-for audience.
  - _Verify: generated smoke test asserts 10 activities._

- [x] 2. `buildTimeline` in `src/lib/engine.js` (Req N-1…N-3, N-6)
  - Fixed open/parade/contest/finale slots + filtered activity slots,
    all offset from `party.startTime`.
  - _Verify: Node smoke test — demo party 8 slots from 19:00; spook-1
    party contains no scare 3–4 activity._

- [x] 3. Night Plan tab + Dashboard glance (Req N-5)
  - Full timeline on the Night Plan tab; first 4 slots on the Dashboard.
  - _Verify: `vite preview` — Dashboard "Tonight at a glance" matches
    the Night Plan tab's first 4 rows._

- [x] 4. Start-time shift (Req N-6)
  - All slots derive from `party.startTime` via the `at()` helper.
  - _Verify: set start 20:00 → first slot reads 20:00, all slots shift._
