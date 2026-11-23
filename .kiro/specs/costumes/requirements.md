# Costumes — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 5. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

Costume ideas are the Costume Contest heart of the entry: 24 ideas ranked
by theme vibe, spook level, per-guest budget and DIY difficulty, including
group costumes for parties of 4+. The ranking must respect the money:
a $55 Headless Horseman must never be the top pick for a $10-per-guest party.

## Requirements

- C-1. THE CATALOG SHALL contain ≥ 20 costume ideas, including group
  costumes, each with vibe, difficulty 1–4, cost (USD estimate), group
  flag, scare rating 1–4 and a DIY tip.
- C-2. THE ENGINE SHALL rank costumes by: theme vibe match (+3), scare
  fit within 1 of spook level (+2), fits the per-guest budget (+2),
  group costume when 4+ guests (+1), easy DIY (+1).
- C-3. THE ENGINE SHALL derive the per-guest costume budget cap from the
  party budget: ≥ $40/guest → $60 cap; ≥ $20 → $35; ≥ $10 → $20;
  otherwise $12.
- C-4. THE USER SHALL filter the full catalog by vibe and by group-only.
- C-5. THE USER SHALL assign a costume idea to a guest (free text in the
  Guests tab); the Costumes tab SHALL show which ideas are already taken.
- C-6. WHEN the theme, spook level or budget changes, THE RANKING SHALL
  re-rank on the same render.

## Acceptance criteria

- [ ] Catalog has 24 costumes, ≥ 1 group costume — asserted by the
  generated smoke test.
- [ ] Demo party (Haunted Mansion, spook 3, $250/8 guests ≈ $31/guest)
  ranks "Mummy" at the top.
- [ ] Budget $80 with 8 guests ($10/guest) → top picks all cost ≤ $20.
- [ ] Vibe filter "elegant" shows only elegant costumes.
