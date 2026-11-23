# GhostHost — Requirements (Kiro Spec)

> Spec-driven development for Kiroween 2026, Costume Contest category.
> Written before implementation; every requirement maps to a task in `tasks.md`
> and a check in `design.md`. Status: all requirements implemented 2026-11-23.

## Introduction

GhostHost is a single-page web app that plans a Halloween party end to end:
party setup, guest list, budget, spooky menu, costume ideas, decoration
checklist, playlist and a night-of timeline. All suggestions come from a
smart rule engine computed locally from a curated knowledge base — no
external API, no API key, no account, no server, no language model. The haunted-house UI is the product: it must
feel like a mansion, not a form.

## Glossary

- **Party**: name, date, start time, theme, spook level (1–4), budget, location.
- **Guest**: name, RSVP (`yes` / `maybe` / `no`), diet, costume, notes.
- **Haunt Score**: 0–100 readiness score computed from party completeness.
- **Recommendation engine**: deterministic rule-based scoring in `src/lib/engine.js`.

## Requirements

### 1. Party setup
- 1.1 The user SHALL set party name, date, start time, budget (USD), location.
- 1.2 The user SHALL pick one of 8 themes (Haunted Mansion, Witch's Coven,
      Zombie Apocalypse, Vampire Ball, Mad Science Lab, Graveyard Picnic,
      Pumpkin Patch Party, Ghost Ship).
- 1.3 The user SHALL pick a spook level 1–4; changing it SHALL re-rank every
      recommendation on the page immediately.
- 1.4 The app SHALL load with a complete demo party ("The Haunted Hollow
      Bash", 8 guests) so judges can evaluate without entering data.
- 1.5 The user SHALL be able to wipe to an empty party and restore the demo.

### 2. Guests
- 2.1 The user SHALL add guests with name, diet and costume idea.
- 2.2 The user SHALL cycle each guest's RSVP (maybe → yes → no) with one tap.
- 2.3 The user SHALL remove guests.
- 2.4 Diet flags (vegetarian / vegan / gluten-free) SHALL influence the menu
      ranking (see Req 4).

### 3. Budget
- 3.1 The app SHALL compute food cost per confirmed guest from the selected
      menu, decor as one-off costs, and a fixed $25 activities allowance.
- 3.2 The app SHALL show total, remaining budget, cost per guest, and an
      over-budget warning state.
- 3.3 Changing the menu, decor or guest RSVPs SHALL update the budget live.

### 4. Spooky menu
- 4.1 The catalog SHALL contain ≥ 16 dishes across snack / main / dessert / drink.
- 4.2 The engine SHALL rank dishes by dietary match, scare-level fit and cost.
- 4.3 The user SHALL toggle dishes on/off the menu; the menu total SHALL
      update the budget (Req 3).

### 5. Costumes
- 5.1 The catalog SHALL contain ≥ 20 costume ideas, including group costumes.
- 5.2 The engine SHALL rank costumes by theme vibe, scare-level fit,
      per-guest costume budget and DIY difficulty.
- 5.3 The user SHALL filter the full catalog by vibe and group-only.

### 6. Decorations
- 6.1 The checklist SHALL contain ≥ 12 items across ≥ 4 rooms, with cost,
      effort and scare rating.
- 6.2 The engine SHALL suggest a decor set within ~25% of the party budget,
      always including essentials.
- 6.3 The app SHALL show per-room completion progress.

### 7. Playlist
- 7.1 The catalog SHALL contain ≥ 16 tracks with mood and duration.
- 7.2 The engine SHALL build a ~2-hour set sequenced by spook level
      (dark-first for high scare, fun-first for low scare).
- 7.3 The user SHALL add/remove single tracks and add tracks by mood.

### 8. Night timeline
- 8.1 The app SHALL generate a timed run-of-show from the party start time.
- 8.2 Activities SHALL be filtered by spook level (no nightmare-fuel
      activities at spook level 1).

### 9. Haunt Score & advisor
- 9.1 The app SHALL compute a 0–100 Haunt Score from 8 checklist items
      (name, date, 4+ guests, 1+ confirmed, 4+ dishes, 5+ decor, 8+ tracks,
      budget set) with a rank label.
- 9.2 The advisor SHALL surface contextual tips (over budget, kids +
      high scare, many "maybe" RSVPs, no costumes yet).

### 10. Persistence & portability
- 10.1 All state SHALL persist in `localStorage` and survive reloads.
- 10.2 The user SHALL export the whole party plan as JSON.
- 10.3 The app SHALL run with zero network calls for its core function
      (fonts via Google Fonts CDN degrade gracefully offline).

### 11. Haunted UI (Costume Contest)
- 11.1 The UI SHALL use a dark haunted-mansion palette (near-black purple,
      pumpkin orange, ghost violet, slime green) with the Creepster display font.
- 11.2 The UI SHALL include motion: drifting fog, floating ghosts, a
      flickering title and a glowing Haunt Score card.
- 11.3 Every section SHALL be reachable from a tab bar; the app SHALL be
      usable on mobile widths.

### 12. Engineering constraints
- 12.1 Stack: React 19 + Vite + Tailwind CSS 4. No backend, no paid services.
- 12.2 The production build (`npm run build`) SHALL succeed with zero errors.
- 12.3 No secret, API key or credential SHALL exist anywhere in the repo.
