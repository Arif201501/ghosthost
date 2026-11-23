# Guests — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 2. Written before the feature was implemented; status: implemented
> 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

The guest list is the input every other recommender reads: diets drive the
menu ranking, headcount drives the budget, group size drives costume
suggestions. A guest is `{ id, name, email, rsvp, diet, costume, notes }`.
RSVP is one of `yes` / `maybe` / `no`; only guests who are not `no` count
toward headcount.

## Requirements

- G-1. WHEN the user adds a guest, THE SYSTEM SHALL accept name, diet and
  costume idea; name SHALL be required (blank names are rejected).
- G-2. WHEN the user taps a guest's RSVP badge, THE SYSTEM SHALL cycle
  `maybe → yes → no → maybe` in one tap, with no confirmation dialog.
- G-3. WHEN the user removes a guest, THE SYSTEM SHALL remove them from
  the list immediately; budget, menu ranking and Haunt Score SHALL
  recompute on the same render.
- G-4. WHEN a guest's diet contains "vegan", "vegetarian" or "gluten-free",
  THE SYSTEM SHALL flag it so the menu engine can rank dishes for it
  (see `menu` spec, Req M-2).
- G-5. WHEN a guest's `notes` contains "kid", THE SYSTEM SHALL surface the
  kids + high-scare advisor warning (see `haunt-score` spec, Req H-4).
- G-6. THE SYSTEM SHALL load with the 8-guest Addams-family demo list so
  every downstream feature is demonstrable with zero data entry.
- G-7. THE SYSTEM SHALL persist the guest list in `localStorage` key
  `ghosthost-party-v1` and restore it on reload.

## Acceptance criteria

- [ ] Add guest with diet "Vegan" → menu ranking promotes vegan dishes.
- [ ] RSVP cycle: maybe → yes → no → maybe, headcount updates each tap.
- [ ] Removing a guest drops the food cost in the Budget tab live.
- [ ] Empty guest list → Haunt Score loses the 15 + 10 guest points.
