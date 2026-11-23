# Guests — Tasks (Kiro Spec)

> All tasks completed 2026-11-23. Verification actually run is listed.

- [x] 1. Guest add form in `src/App.jsx` (Req G-1)
  - Name (required), diet select, costume text, notes.
  - _Verify: add "Test Ghost" → appears in list; blank name rejected._

- [x] 2. RSVP cycle badge (Req G-2)
  - One tap cycles maybe → yes → no → maybe; colour follows state.
  - _Verify: tap Fester (maybe) → yes → no → maybe; headcount updates._

- [x] 3. Remove guest (Req G-3)
  - ✕ removes the row; budget/menu/score recompute on the same render.
  - _Verify: remove a guest → Budget tab food cost drops immediately._

- [x] 4. Diet flags feed the menu engine (Req G-4)
  - `recommendMenu` reads guest diets via substring match.
  - _Verify: demo party (1 vegan, 2 vegetarian, 1 gluten-free) ranks
    Pumpkin Soup Cauldron (vegan) at the top of mains._

- [x] 5. "kid" in notes feeds the advisor (Req G-5)
  - `advisorTips` checks notes for "kid" when spook level ≥ 3.
  - _Verify: smoke test — advisor returns the kids warning for a
    spook-3 party with a kid in notes._

- [x] 6. Demo guests + persistence (Req G-6, G-7)
  - `SAMPLE_GUESTS` (8 Addams family) in `src/lib/engine.js`;
    `localStorage` key `ghosthost-party-v1`.
  - _Verify: fresh load shows 8 guests; reload keeps added guests._
