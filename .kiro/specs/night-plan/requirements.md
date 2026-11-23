# Night Plan — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 8. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

The Night Plan is the run-of-show: a timed timeline generated from the
party start time, so the host knows what happens when. Activities are
filtered by spook level — no nightmare-fuel activity at a family party.

## Requirements

- N-1. THE SYSTEM SHALL generate a timed timeline from `party.startTime`.
- N-2. THE TIMELINE SHALL always contain: doors-open slot at start time,
  welcome toast & costume parade at +30 min, a costume contest & awards
  slot, and a midnight-ish finale.
- N-3. ACTIVITIES SHALL be filtered by spook level: only activities with
  `scare ≤ spookLevel + 1` may appear; at spook level 1 no activity above
  scare 2 appears.
- N-4. EACH ACTIVITY SLOT SHALL show its duration in minutes and who it
  is best for (all / adults / kids / brave).
- N-5. THE TIMELINE SHALL show the first 4 slots on the Dashboard
  ("Tonight at a glance") and the full timeline on the Night Plan tab.
- N-6. WHEN the start time changes, THE TIMELINE SHALL shift every slot
  with it.

## Acceptance criteria

- [ ] Demo party (19:00 start, spook 3) → 8 slots, first at 19:00.
- [ ] Spook 1 party → no activity with scare 3–4 in the timeline.
- [ ] Change start time to 20:00 → first slot reads 20:00.
- [ ] Dashboard shows the same first 4 slots as the Night Plan tab.
