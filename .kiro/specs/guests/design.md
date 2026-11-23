# Guests — Design (Kiro Spec)

## Data model

```js
guest = {
  id: 'g' + Date.now(),   // unique per add
  name: string,           // required, trimmed
  email: string,          // optional, kept for future invites
  rsvp: 'maybe' | 'yes' | 'no',
  diet: '' | 'Vegetarian' | 'Vegan' | 'Gluten-free',
  costume: string,        // free text, matched against catalog names
  notes: string,          // free text; "kid" is read by the advisor
}
```

State lives in the single top-level state object in `src/App.jsx`
(`{ party, guests, menu, decor, playlist }`); there is no separate guest
store. Derived values (headcount, confirmed count) are computed with
`useMemo`, never stored, so they can never go stale.

## Behaviour

- **Headcount** = guests whose RSVP is not `no`. Used by the budget food
  cost and the menu per-head totals.
- **RSVP cycle** is a pure function of the current value — no modal, no
  undo stack; a misclick costs one more tap, which is cheaper than a
  confirmation dialog for a party-planning flow.
- **Diet matching** is substring-based and case-insensitive
  (`diet.toLowerCase().includes('vegan')`), so "Vegan" and "vegan (no nuts)"
  both match. This is deliberate: free-text diets stay flexible.
- **Costume text** is not validated against the catalog — the Costumes tab
  ranks ideas, the guest row just records the choice.

## UI (Guests tab)

- Add form: name + diet select + costume text + notes, one "Add guest" button.
- Each guest row: name, diet chip, costume, notes, RSVP badge (tap to
  cycle), remove ✕. RSVP badge colour: yes = slime green, maybe = pumpkin,
  no = blood red.
- Header counts: `X/Y confirmed` shown on the Dashboard stat cards.

## Edge cases

- Duplicate names are allowed (two cousins can both be "Alex").
- Removing the last guest leaves headcount at 1 (the host) so the budget
  never divides by zero (`Math.max(1, …)` in `budgetBreakdown`).
