# Menu — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 4. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

The spooky menu is the feature where the rule engine earns its keep: 18
dishes across snack / main / dessert / drink, ranked per party by guest
diets, spook level and cost. Every ranking must be explainable in one
sentence ("Pumpkin Soup is top because 2 guests are vegan and it costs
$2.50 per head").

## Requirements

- M-1. THE CATALOG SHALL contain ≥ 16 dishes across the four types
  (snack / main / dessert / drink), each with costPer, difficulty,
  veg / vegan / gf flags, scare rating 1–4 and a description.
- M-2. THE ENGINE SHALL rank dishes by: dietary match (+3 vegan, +2
  vegetarian, +2 gluten-free), scare-level fit (+1 when within 1 of the
  party spook level), and low cost (+1 when costPer ≤ $2).
- M-3. THE ENGINE SHALL return the top 3 dishes per type as the
  recommended picks for the party.
- M-4. THE USER SHALL toggle any dish on/off the menu; the menu total
  SHALL update the budget (see `budget` spec, Req B-1) live.
- M-5. WHEN a guest's diet changes, THE MENU RANKING SHALL re-rank on the
  same render — no "recalculate" button.
- M-6. THE MENU SHALL show per-dish cost per head and the total menu cost
  for the confirmed headcount.

## Acceptance criteria

- [ ] Catalog has 18 dishes (4+ per type) — asserted by the generated
  smoke test (`scripts/generate-engine-tests.mjs`).
- [ ] Demo party (vegan + vegetarian + gluten-free guests) ranks a vegan
  dish first among mains.
- [ ] Raising spook level 1 → 4 re-ranks dishes (scare-3/4 dishes climb).
- [ ] Toggling a dish updates the Budget tab total by costPer × headcount.
