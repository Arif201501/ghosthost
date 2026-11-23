# Steering — Tech

- Stack: React 19 + Vite 8 + Tailwind CSS 4. JavaScript (no TypeScript) to
  keep the build simple for judges.
- No backend. No database. State in React + `localStorage`
  (`ghosthost-party-v1`). Derived data via `useMemo`, never stored.
- All "intelligence" is a smart rule engine: deterministic weighted scoring
  in `src/lib/engine.js` over the curated catalog in `src/data/catalog.js`.
  No LLM, no model, no `fetch()` calls for recommendations. The only external
  request is Google Fonts (graceful fallback to system fonts).
- Never add a dependency that needs an API key, a paid tier, or a server.
- Keep the bundle small and the build green: `npm run build` must pass
  with zero errors before any commit.
- Accessibility: real `<button>`, `<label>`, `<input>` elements; focus
  rings on inputs; buttons have visible text, not icon-only.
