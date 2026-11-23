# Decor — Design (Kiro Spec)

## Scoring & greedy fill (`recommendDecor` in `src/lib/engine.js`)

```
decorBudget = max(20, party.budget × 0.25)

for each item:
  +3  if essential
  +2  if |item.scare - party.spookLevel| <= 1
  +1  if item.cost <= 15
sort by score desc

picked = []
spent  = 0
for item in sorted:
  if item.essential OR spent + item.cost <= decorBudget:
    picked.push(item); spent += item.cost
```

Essentials bypass the budget cap on purpose: a $30 fog machine is
non-negotiable for the haunted effect, and the cap is a soft guide, not
a hard wall. The `max(20, …)` floor keeps tiny budgets ($40 party) from
suggesting an empty set.

## Data (`src/data/catalog.js`, `DECOR`)

Each item: `{ id, name, room, cost, effort, scare, essential }`. Rooms:
Entrance, Living Room, Dining, Hallway, Yard (5 rooms, 16 items).
`effort` 1–3 is display-only (how much work to set up); `scare` 1–4
drives both the suggestion score and the Scare-Meter average.

## Behaviour

- The Decor tab shows "GhostHost suggests" (the engine's picked set with
  its total vs the decor allowance) above the full checklist grouped by
  room, with per-room progress `x/y`.
- The user's checked set is the `decor` array in top-level state; the
  suggested set is a starting point, not a lock — "Use this set" copies
  the suggestion into the checked set.
- Decor total feeds `budgetBreakdown` and the Scare-Meter.

## Edge cases

- Budget $0 → decorBudget floor $20; essentials still suggested.
- Spook level 1 → low-scare items (bats, pumpkin garland) outrank the
  screaming skeleton; the skeleton is still checkable by hand.
