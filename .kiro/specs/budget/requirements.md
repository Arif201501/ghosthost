# Budget — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 3. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

The budget is the party's money truth: food (per confirmed guest),
decor (one-off), and a fixed $25 activities/prizes allowance. It must
always be explainable — a judge should be able to re-add the numbers by
hand. Correctness property P1 (master `design.md`): total = Σ(menu
costPer × headcount) + Σ(decor cost) + 25.

## Requirements

- B-1. THE SYSTEM SHALL compute food cost as Σ(selected dish costPer ×
  headcount), where headcount = guests with RSVP ≠ `no` (minimum 1).
- B-2. THE SYSTEM SHALL compute decor cost as Σ(selected decor item cost).
- B-3. THE SYSTEM SHALL add a fixed $25 activities allowance, labelled
  "Activities & prizes" in the UI.
- B-4. THE SYSTEM SHALL show total, remaining budget, cost per guest, and
  percentage used.
- B-5. WHEN total > budget, THE SYSTEM SHALL show an over-budget state
  (red meter, "OVER BUDGET by $X") and the advisor SHALL suggest the
  priciest decor to drop first.
- B-6. WHEN the menu, decor, guest RSVPs or budget value change, THE
  SYSTEM SHALL recompute the budget on the same render (no stale totals).
- B-7. THE DEMO party SHALL render under budget on first paint
  ($235 / $250, 94%) — an over-budget demo is a product bug, not a
  data quirk (steering: `product.md`, "Honest numbers").

## Acceptance criteria

- [ ] Demo party: food + decor + 25 = $235, remaining $15, 94% used.
- [ ] Toggle a $3.40 dish off → total drops by $3.40 × headcount.
- [ ] Set budget to $10 → over-budget state + advisor tip appear.
- [ ] Remove all guests → headcount stays 1, no division-by-zero.
