# Menu — Design (Kiro Spec)

## Scoring (`recommendMenu` in `src/lib/engine.js`)

```
for each dish:
  +3  if a vegan guest exists and dish.vegan
  +2  if a vegetarian guest exists and dish.veg      (vegan also matches veg)
  +2  if a gluten-free guest exists and dish.gf
  +1  if |dish.scare - party.spookLevel| <= 1
  +1  if dish.costPer <= 2
```

Notes on the weights: dietary match dominates because serving a guest
food they cannot eat is a real party failure; scare fit is a tiebreaker,
not a filter — a cute pumpkin dish is never hidden at spook level 4, it
just ranks lower. Cost is a nudge, not a gate.

## Data (`src/data/catalog.js`, `MENU`)

Each dish: `{ id, name, emoji, type, costPer, difficulty, veg, vegan,
gf, scare, desc }`. `costPer` is USD per head (estimate). `difficulty`
1–4 is shown in the UI so the host can judge effort, but does not affect
the score — a hard dish that fits the diets still ranks.

## Behaviour

- `recommendMenu` returns `{ needs: { veg, vegan, gf }, picks: { snack[],
  main[], dessert[], drink[] } }` — top 3 per type, sorted by score.
- The Menu tab shows the ranked picks first ("GhostHost suggests") and the
  full catalog below, each row with a toggle. Selected dishes are the
  `menu` array in top-level state.
- Menu total = Σ(costPer × headcount) — computed by `budgetBreakdown`,
  never duplicated here.

## Edge cases

- No guests with dietary needs → all dishes score only on scare + cost,
  so the ranking falls back to spook-level fit (still useful).
- All dishes toggled off → menu total $0, Haunt Score loses its 15 menu
  points, advisor notes the empty menu.
