# SUBMISSION — GhostHost (Kiroween 2026, Costume Contest)

## Project name
**GhostHost — Smart Rule-Engine Halloween Party Planner**

## Hackathon
[Kiroween 2026](https://kiroween.devpost.com/) — Costume Contest category.
Deadline: Jumat, 4 Des 2026 14:00 PST (22:00 UTC) = Sabtu, 5 Des 2026 05:00 WIB.
Prize pool: $100,000 — overall 1st $30.000, 2nd $20.000, 3rd $10.000;
Best Costume Contest $5.000 (1 pemenang).
Kriteria juri (5 kriteria, bobot sama): Potential Impact, Technological
Implementation (termasuk seberapa menyeluruh Kiro dipakai), Design,
Innovation and Idea, Presentation. Costume Contest menilai UI yang
haunting + polished, di mana desain atmosferik memperkuat fungsi aplikasi.

## Short description (Devpost "About" field)
GhostHost plans a whole Halloween party — guests, budget, spooky menu,
costumes, decor, playlist and the night-of timeline — with a haunted-mansion
UI and smart suggestions computed entirely on your device. No API keys, no
accounts, no servers. The "brain" is a deterministic rule engine over a
curated local catalog: weighted, explainable scoring, not a language model.

## What it does
| Tab | What you get |
|---|---|
| **Dashboard** | Haunt Score (0–100 readiness), live Scare-Meter, budget meter, "GhostHost whispers" advice, tonight at a glance |
| **Guests** | Add guests with diet + costume, tap to cycle RSVP (maybe → yes → no) |
| **Budget** | Food per confirmed guest + decor + activities, cost-per-guest, over-budget warning |
| **Menu** | 18 spooky dishes ranked for your guests' diets (vegan / vegetarian / gluten-free) |
| **Costumes** | 24 ideas ranked by theme, spook level and per-guest budget — solo + group |
| **Decor** | 16-item checklist across 5 rooms, with GhostHost's suggested set + per-room progress |
| **Playlist** | 20 tracks; summon a ~2-hour set sequenced for your spook level |
| **Night Plan** | A timed run-of-show generated from your start time |

The demo party — "The Haunted Hollow Bash" (Oct 31, 19:00, Haunted Mansion
theme, spook level 3, $250 budget, 8 guests) — boots ready: Haunt Score
100/100, budget $235/$250, playlist 122 min. Judges can click through every
feature with zero setup. "Start empty" plans your own party; everything
persists in localStorage.

## How Kiro was used (honest record — see KIRO.md)
- **Kiro CLI 3.5.0** installed from the official installer. `kiro-cli login`
  not run in the build environment (browser OAuth) — left for the owner.
- **Spec-driven development:** master spec in `.kiro/specs/ghosthost/` plus
  one spec per feature (8 features, each with EARS requirements, design with
  scoring tables + 5 correctness properties, tasks checklist). The spec caught
  two real bugs before judging: demo party $85 over budget on first paint,
  playlist only 72 of the promised 120 minutes.
- **Steering docs** (`.kiro/steering/`): product, tech, structure,
  ghost-persona, code-conventions — kept the code in three clean layers
  (engine / catalog / presentation) and blocked any API-key feature.
- **Agent hooks** (`.kiro/hooks/`): verify-build-on-save,
  regenerate-and-run-engine-tests, no-secrets-check (pre-commit),
  spec-first-reminder.
- **Custom agents** (`.kiro/agents/`): party-planner-agent (recommendations
  from the catalog only, explainable in one sentence), ui-haunt-agent.
- **NOT used:** Kiro IDE / Web / Crew (not available in the headless build
  environment), MCP servers / Powers (deliberately none — no external
  capability needed), property-based testing (deterministic engine covered
  by smoke test + correctness properties instead).

## What is verified (local, 23–24 Nov 2026)
- `npm run build` — 0 errors (18 modules, ~3 s).
- `npm test` — 28/28 smoke checks pass (budget, Haunt Score, playlist,
  re-ranking, Scare-Meter).
- `npm run scan-secrets` — clean, no secrets in the repo.
- `vite preview` + HTTP check — index 200, JS bundle 200, CSS 200.
- `.kiro/` fully tracked in git (37 files; `.gitignore` explicitly excludes
  ignoring it — Devpost requirement).

## Demo script for judges (60 seconds)
1. Open the demo — Haunt Score 100/100, budget $235/$250.
2. Dashboard: Scare-Meter, budget meter, GhostHost's advice.
3. Change the spook level — costume/menu/playlist rankings change.
4. Guests tab: add a guest with a vegan diet, watch the menu re-rank.
5. Night Plan: timed run-of-show from your start time.
6. Reload — the party persists (localStorage).

## Links
- Repo GitHub: https://github.com/Arif201501/ghosthost *(repo dibuat 27 Nov 2026; push kode masih menunggu — lihat perintah push di laporan koordinator)*
- Demo yang jalan: *(diisi saat fase deploy)*
- Video demo: *(fase lain — belum direkam)*

## Still needed before submitting (browser steps)
1. Create the public GitHub repo `ghosthost`, push this directory.
2. **Rebuild dulu sebelum deploy:** `dist/` saat ini dibuat 27 Nov 07:59,
   sebelum `base: '/ghosthost/'` ditambahkan ke `vite.config.js` (08:05) —
   `dist/index.html` masih memakai path `/assets/...` (root), jadi deploy
   dari `dist/` ini ke GitHub Pages project site akan 404 untuk JS/CSS.
   Jalankan `npm run build` ulang setelah push, lalu deploy.
3. Deploy to free hosting (GitHub Pages / Vercel / Netlify — see DEPLOY.md)
   and put the live URL in the Devpost submission.
3. Record the demo video and upload it to YouTube.
4. Submit on Devpost with: live URL, public repo URL, video URL,
   description of the Kiro usage above.
5. (Optional) `kiro-cli login` + request the 4,000 Kiro credits before
   2 Dec 2026 03:00 WIB.
