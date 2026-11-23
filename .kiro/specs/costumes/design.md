# Costumes — Design (Kiro Spec)

## Scoring (`recommendCostumes` in `src/lib/engine.js`)

```
budgetPer = party.budget / guest count
maxCost   = budgetPer >= 40 ? 60 : >= 20 ? 35 : >= 10 ? 20 : 12

for each costume:
  +3  if costume.vibe == party.themeVibe
  +2  if |costume.scare - party.spookLevel| <= 1
  +2  if costume.cost <= maxCost
  +1  if costume.group and guests.length >= 4
  +1  if costume.difficulty <= 2
sort by score desc, then cost asc
```

The budget cap is a stepped function, not a cliff: a $31/guest party
($250 / 8) gets a $35 cap, so a $25 Witch of the Woods fits but a $55
Headless Horseman does not. The cap is deliberately generous at the top
($60) because a costume is a one-off purchase the host may splurge on.

## Data (`src/data/catalog.js`, `COSTUMES`)

Each costume: `{ id, name, emoji, vibe, difficulty, cost, group, scare,
tip }`. `vibe` is one of the 8 theme vibes (classic / mystic / gore /
elegant / weird / quirky / cozy / adventure) so every theme has matching
costumes. `tip` is a one-line DIY instruction shown in the UI — the
"how to make it" is part of the value, not an afterthought.

## Behaviour

- The Costumes tab shows the ranked top picks first, then the full catalog
  with vibe + group-only filters.
- Each costume card shows cost, difficulty, scare, group badge and tip,
  plus a "fits budget" marker when cost ≤ maxCost.
- Guest assignment is free text in the Guests tab (Req C-5); the Costumes
  tab marks ideas already used by a guest's `costume` field.

## Edge cases

- Budget $0 → budgetPer $0 → $12 cap; the $5 Classic Ghost still fits.
- 1–3 guests → group costumes lose their +1 but still appear (a duo can
  still dress as a group of two).
