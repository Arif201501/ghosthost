# Playlist — Requirements (Kiro Spec)

> Per-feature detail of master spec `.kiro/specs/ghosthost/requirements.md`
> Req 7. Status: implemented 2026-11-23. Owner agent: `party-planner-agent`.

## Introduction

A Halloween party without music is a wake. The playlist builder sequences
20 tracks into a ~2-hour set ordered by the party's spook level: dark-first
for nightmare parties, fun-first for family parties. The track list is
metadata only (title/artist/mood/duration) — no audio files, no streaming
account, no copyrighted audio shipped.

## Requirements

- P-1. THE CATALOG SHALL contain ≥ 16 tracks, each with mood
  (fun / dance / spooky / dark), duration in minutes, and energy 1–5.
- P-2. THE ENGINE SHALL build a set of ~120 minutes by sequencing tracks
  in mood order: spook ≥ 3 → dark, spooky, dance, fun; spook 1 → fun,
  dance, spooky, dark; spook 2 → fun, spooky, dance, dark. Within a mood,
  higher energy first.
- P-3. WHEN the 20-track crate is shorter than the target, THE ENGINE
  SHALL cycle the crate (repeat favourites later in the night) until the
  target is reached — never return a short set.
- P-4. THE USER SHALL add/remove single tracks and add tracks by mood.
- P-5. THE USER SHALL see total runtime and track count; the Haunt Score
  SHALL require ≥ 8 tracks (see `haunt-score` spec, Req H-2).
- P-6. THE DARK/SPOOKY SHARE of the playlist SHALL feed the Scare-Meter
  (see `haunt-score` spec, Req H-6).

## Acceptance criteria

- [ ] Catalog has 20 tracks, 4 moods — asserted by the generated smoke test.
- [ ] Demo party (spook 3) builds ≥ 120 minutes; first tracks are dark mood.
- [ ] Spook 1 party builds a set whose first tracks are fun mood.
- [ ] Removing tracks below 8 drops the Haunt Score playlist points.
