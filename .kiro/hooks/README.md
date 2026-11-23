# GhostHost hooks

Kiro agent hooks in `.kiro/hooks/verify-and-guard.json`. Kiro IDE and CLI
load standalone JSON hook files from `.kiro/hooks/`; each hook is a
trigger + an action. All four hooks below run real repo commands — nothing
here is a placeholder.

> Note: save triggers fire on changes the *agent* makes, not on the
> human's own edits in the editor. The `preCommit` trigger runs before a
> commit; `onPrompt` matches the user's message text.

## The hooks

| # | Name | Trigger | Action |
|---|---|---|---|
| 1 | `verify-build-on-save` | `onSave` on `src/**.{js,jsx,css}` | `npm run build` — a broken bundle is caught on save, not at commit time |
| 2 | `regenerate-and-run-engine-tests` | `onSave` on `src/lib/**` or `src/data/**` | `npm run test:generate && npm test` — regenerates the catalog-count assertions from the live catalog (auto-generated tests), then runs the full Node smoke test (correctness properties P1–P5 + Scare-Meter invariants) |
| 3 | `no-secrets-check` | `preCommit` | `npm run scan-secrets` — greps the repo for API keys, tokens and private-key headers; a match fails the commit |
| 4 | `spec-first-reminder` | `onPrompt` matching "add a/the/new feature" | Shows the spec-first reminder: write the requirement into `.kiro/specs/<feature>/requirements.md` before writing code |

## The commands they run

- `npm run build` — `vite build` (production bundle).
- `npm run test:generate` — `node scripts/generate-engine-tests.mjs`.
  Reads `src/data/catalog.js` and writes
  `scripts/generated-catalog-checks.mjs`: the expected counts
  (8 themes, 24 costumes, 18 dishes, 16 decor, 20 tracks, 10 activities)
  as importable assertions. Change the catalog, and the test regenerates
  itself — the counts in the test can never drift from the catalog.
- `npm test` — `node scripts/smoke-test.mjs`. Imports the engine and the
  generated checks; asserts P1–P5 plus the Scare-Meter invariants.
- `npm run scan-secrets` — `bash scripts/secret-scan.sh`. Greps for
  `sk-…`, `sk-ant-…`, `AKIA…`, `ghp_…`/`gho_…`, `xox[baprs]-…`,
  `AIza…`, private-key headers, JWT-shaped strings and generic
  `api_key/secret/token = "…"` assignments, excluding `node_modules`,
  `dist` and `.git`.

## Schema note

Hook-file schemas differ slightly across Kiro versions (trigger objects
vs trigger strings). This file uses the trigger-object form the repo was
built with (`trigger: { "type": "onSave", "paths": […] }`,
`action: { "type": "runCommand", "command": "…" }` /
`{ "type": "showMessage", "message": "…" }`). If a newer Kiro version
rejects it, the equivalent v1 string-trigger form is:
`{"version": "v1", "hooks": [{ "name", "trigger": "PostFileSave",
"matcher": "regex", "action": {"type": "command", "command": "…"} }]}`.
