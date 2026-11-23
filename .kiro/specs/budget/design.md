# Budget — Design (Kiro Spec)

## Formula (`budgetBreakdown` in `src/lib/engine.js`)

```
headcount  = max(1, guests where rsvp != 'no')
food       = Σ menu dish costPer × headcount
decor      = Σ selected decor item cost
activities = 25                     (fixed prizes + printables allowance)
total      = food + decor + activities
remaining  = budget - total
perGuest   = total / headcount
over       = total > budget
pct        = min(100, round(total / budget × 100))
```

All money values are rounded to whole dollars for display (`fmtUSD`);
the underlying math uses exact decimals and rounds once at the end, so
the displayed parts always add up to the displayed total (±$1).

## Design decisions

- **One function, one truth.** Every tab reads the same `budgetBreakdown`
  result via `useMemo` in `App.jsx`. There is no second budget calculation
  anywhere — a second one would drift.
- **Fixed $25 activities.** Activities have no per-item price in the
  catalog (they are time, not purchases); a flat allowance keeps the
  budget honest without inventing prices.
- **Headcount floor of 1.** The host is always coming, so an empty guest
  list still prices food for one person instead of crashing on `/ 0`.
- **Over-budget is a state, not an error.** The user can exceed the budget
  on purpose (a splurge party); the UI warns in red and the advisor
  suggests cuts, but never blocks the plan.
- **USD estimates.** All prices are labelled estimates in the UI copy;
  the contest audience is US-based (Devpost judges).

## UI (Budget tab + Dashboard meter)

- Budget tab: editable budget input, breakdown table (food / decor /
  activities), cost per guest, remaining, over-budget banner.
- Dashboard: gradient budget meter card (slime → pumpkin, red when over)
  with the same numbers, so the money state is visible without switching tabs.
