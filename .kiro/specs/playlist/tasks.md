# Playlist — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Playlist catalog in `src/data/catalog.js` (Req P-1)
  - 20 tracks across 4 moods, each with duration and energy.
  - _Verify: generated smoke test asserts 20 tracks, 4 moods._

- [x] 2. `buildPlaylist` in `src/lib/engine.js` (Req P-2, P-3)
  - Mood-ordered sequencing + crate cycling to ~120 minutes.
  - _Verify: Node smoke test — demo set 33 tracks / 122 min, first
    tracks dark mood; spook-1 set opens fun. (First version only reached
    72 min — fixed by cycling, caught by correctness property P3.)_

- [x] 3. Playlist tab UI in `src/App.jsx` (Req P-4, P-5)
  - Built set with runtime, full crate with per-track add/remove and
    mood add.
  - _Verify: remove tracks below 8 → Haunt Score drops 10 points._

- [x] 4. Duplicate keys fix
  - Cycled tracks repeat ids; React keys use index suffixes.
  - _Verify: `npm run build` clean, no duplicate-key warnings in dev._

- [x] 5. Playlist mood feeds the Scare-Meter (Req P-6)
  - `scareMeter` reads the dark/spooky share of the current playlist.
  - _Verify: smoke test — all-fun playlist lowers the meter vs the
    demo set._
