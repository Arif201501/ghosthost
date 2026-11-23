# Haunt Score & Scare-Meter — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 9. Status: implemented 2026-11-23 (Scare-Meter added 2026-11-24).
> Owner agent: `party-planner-agent`.

## Introduction

Two gauges, two questions. The **Haunt Score** (0–100) answers "is the
party ready?" from 8 completeness checks. The **Scare-Meter** (0–100)
answers "how scary will the night feel?" from the spook level, the decor
actually checked off, and the playlist's mood — it moves live as the host
tweaks the party, which is the point: a meter that never moves is wallpaper.

## Requirements

- H-1. THE SYSTEM SHALL compute a 0–100 Haunt Score from 8 checks: party
  name (10), date set (10), 4+ guests (15), 1+ confirmed (10), 4+ dishes
  (15), 5+ decor (15), 8+ tracks (10), budget set (15).
- H-2. THE SYSTEM SHALL show a rank label: ≥ 90 "Legendary Haunt 👑",
  ≥ 70 "Properly Haunted 🏚️", ≥ 45 "Spooky-in-Progress 🎃", else
  "Just Waking Up 👻".
- H-3. THE SYSTEM SHALL list each check with done / not-done state so the
  host can see exactly what is missing.
- H-4. THE ADVISOR SHALL surface contextual tips: over budget, tight
  budget per guest (< $8), kids + spook ≥ 3, ≥ 3 "maybe" RSVPs, no
  costumes assigned yet; otherwise "The house is ready".
- H-5. THE DEMO party SHALL score exactly 100 ("Legendary Haunt"); a
  fully empty party SHALL score 0.
- H-6. THE SCARE-METER SHALL compute 0–100 from: spook level (40%),
  average scare of checked decor (35%), dark/spooky share of the
  playlist (25%). It SHALL move when any of the three inputs changes.
- H-7. THE SCARE-METER SHALL show a label: ≥ 75 "Terrifying 😱",
  ≥ 55 "Properly Haunted 🧟", ≥ 30 "Spooky Fun 👻", else "Cute & Cozy 🎃".
- H-8. THE SCARE-METER SHALL be a pure derived value (no new stored
  state) computed with the same `useMemo` pattern as the budget.

## Acceptance criteria

- [ ] Demo party: Haunt Score 100, rank "Legendary Haunt 👑".
- [ ] Empty party: Haunt Score 0, rank "Just Waking Up 👻".
- [ ] Demo party Scare-Meter is 50–60 ("Spooky Fun 👻") — the demo decor
  averages only scare 1.4, so the meter honestly calls the night
  spooky-fun rather than terrifying.
- [ ] Spook 1 + only scare-1 decor + all-fun playlist → meter < 30.
- [ ] Raising spook level 1 → 4 raises the meter (same decor/playlist).
- [ ] Removing decor / swapping to fun tracks lowers the meter.
