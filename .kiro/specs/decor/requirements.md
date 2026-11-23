# Decor — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 6. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

Decorations turn a living room into a haunted house. The checklist has 16
items across 5 rooms, each with cost, effort and scare rating. The engine
suggests a set that fits ~25% of the party budget and always includes the
essentials (fog machine, cobwebs, candles) — a party without fog is just
a dinner.

## Requirements

- D-1. THE CHECKLIST SHALL contain ≥ 12 items across ≥ 4 rooms, each with
  cost, effort 1–3, scare rating 1–4 and an `essential` flag.
- D-2. THE ENGINE SHALL suggest a decor set within ~25% of the party
  budget, always including essential items, using greedy fill by score.
- D-3. THE ENGINE SHALL score decor by: essential (+3), scare fit within
  1 of spook level (+2), cheap (≤ $15, +1).
- D-4. THE USER SHALL check items on/off the list; the decor total SHALL
  update the budget (see `budget` spec, Req B-2) live.
- D-5. THE APP SHALL show per-room completion progress (checked / total
  per room).
- D-6. THE DECOR SCARE AVERAGE SHALL feed the Scare-Meter (see
  `haunt-score` spec, Req H-6).

## Acceptance criteria

- [ ] Catalog has 16 decor items across 5 rooms — asserted by the
  generated smoke test.
- [ ] Demo party ($250 budget → ~$62 decor allowance) suggested set
  includes the fog machine and costs ≤ ~$62 + essentials.
- [ ] Checking all 5 "Living Room" items shows 5/5 for that room.
- [ ] Unchecking decor drops the Budget tab decor total live.
