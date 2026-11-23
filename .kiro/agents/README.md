# GhostHost agents

Custom agents defined for this repo (Kiro agent definitions).

## party-planner-agent

- **File:** `.kiro/agents/party-planner-agent.md`
- **Role:** Owns the recommendation engine. Given a party brief (theme,
  spook level, budget, guest diets) it proposes the menu, costumes, decor
  and playlist by editing `src/data/catalog.js` / `src/lib/engine.js`,
  then runs the Node smoke test to prove the numbers.
- **Rules:** never invent a price without marking it an estimate; never
  suggest anything that needs an API key; every suggestion must be
  explainable in one sentence.

## ui-haunt-agent

- **File:** `.kiro/agents/ui-haunt-agent.md`
- **Role:** Owns the haunted look. Edits `src/index.css` and the JSX in
  `src/App.jsx` for palette, motion and layout.
- **Rules:** dark purple-black base, pumpkin orange accents, Creepster for
  display type only (never body text); motion must be CSS-only; the demo
  party must never render an over-budget state on first paint.
