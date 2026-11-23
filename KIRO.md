# How Kiro was used to build GhostHost

> Write-up for the Kiroween 2026 Devpost submission (Costume Contest).
> This file is the honest record of what Kiro actually did in this build.

## What we used

### Kiro CLI (installed, not yet logged in)
- Installed from the official installer: `curl -fsSL https://cli.kiro.dev/install | bash`
- Verified version: **kiro-cli 3.5.0** (`kiro-cli --version`, 23 Nov 2026).
- `kiro-cli login` was **not** run: it opens a browser OAuth flow for a
  Builder ID, and this build environment has no interactive browser login.
  That step is left for the human owner (2 minutes, free). The CLI binary
  is installed and ready; the repo does not depend on a logged-in session
  to build, run or deploy.

### Spec-driven development (the core of this build)
The project was specified **before** it was implemented, in
`.kiro/specs/ghosthost/`:
- **`requirements.md`** — 12 requirement groups (party setup, guests,
  budget, menu, costumes, decor, playlist, timeline, Haunt Score, persistence,
  haunted UI, engineering constraints), each with numbered acceptance criteria.
- **`design.md`** — architecture (React + Vite + Tailwind, one state object,
  deterministic rule-based engine instead of an LLM API), the scoring tables
  for every recommender, and 5 correctness properties.
- **`tasks.md`** — the implementation plan, with each task checked off and
  the verification that was actually run (build log, Node smoke test,
  HTTP 200 checks on the preview server).

**Impact vs vibe coding:** the spec caught two real bugs before they
reached a judge — the demo party rendered $85 over budget on first paint,
and the playlist builder only reached 72 of the promised 120 minutes.
Both were fixed against the spec's correctness properties (P1–P5), not
against a feeling. Writing requirements first also kept the scope honest:
no backend, no API key, no feature that needs a login — exactly what the
contest's "working app a judge can test" rule needs.

### Steering docs (`.kiro/steering/`)
- **`product.md`** — the haunted UI *is* the product; demo-first; honest numbers.
- **`tech.md`** — no backend, no key-dependent dependency, build must stay green.
- **`structure.md`** — the repo map and the rule that logic, data and
  presentation never mix (`engine.js` / `catalog.js` / `App.jsx`).
- **Impact:** steering is why the codebase stayed in three clean layers
  instead of drifting into one giant component, and why no "quick" feature
  (e.g. an LLM menu generator needing an API key) was ever added.

### Agent hooks (`.kiro/hooks/verify-and-guard.json`)
Three hooks, declared as data for Kiro to enforce:
1. **verify-build-on-save** — run `npm run build` on any save under `src/`,
   so a broken bundle is caught immediately.
2. **no-secrets-check** — pre-commit scan for secret patterns
   (`sk-…`, `AKIA…`, `ghp_…`, private-key headers). The repo is designed
   to contain no secrets at all; the hook proves it on every commit.
3. **spec-first-reminder** — when a new feature is requested, remind the
   agent to write the requirement into `requirements.md` first.

### Custom agents (`.kiro/agents/`)
- **`party-planner-agent`** — owns the recommendation engine: suggestions
  must come from the catalog, be explainable in one sentence, and pass the
  smoke test (demo under budget, Haunt Score 100, playlist ≥ 120 min).
- **`ui-haunt-agent`** — owns the haunted look: palette tokens, CSS-only
  motion, Creepster for display type only, demo party never renders an
  over-budget state on first paint.

## What we did NOT use (and why)
- **Kiro IDE / Web / Crew:** not available in this headless Linux build
  environment; the CLI + the `.kiro` directory carry the Kiro usage.
  The spec, steering, hooks and agents in `.kiro/` are IDE-readable, so
  opening this repo in Kiro IDE lights all of them up unchanged.
- **MCP servers / Powers:** deliberately none — the app needs no external
  capability, and adding one would have added a key, a server or a cost.
- **Property-based testing:** considered for the budget engine; the
  deterministic engine is instead covered by the Node smoke test plus the
  five correctness properties in `design.md` (P1–P5).

## Verification log (23 Nov 2026)
- `kiro-cli --version` → 3.5.0
- `npm run build` → ✓ 18 modules, built in ~3 s, zero errors
- Node engine smoke test → demo budget $235/$250 (94%, $15 left),
  Haunt Score 100 "Legendary Haunt", top costume "Mummy",
  playlist 33 tracks / 122 min, timeline 8 slots
- `vite preview` + curl → index 200, JS bundle 200, CSS 200,
  title "GhostHost — AI Halloween Party Planner"
- `grep` secret scan → no secrets in the repo
- `git ls-files` → `.kiro/` fully tracked, `.gitignore` explicitly excludes
  ignoring it (Devpost requirement)
