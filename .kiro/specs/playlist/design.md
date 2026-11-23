# Playlist — Design (Kiro Spec)

## Sequencing (`buildPlaylist` in `src/lib/engine.js`)

```
moodOrder =
  spook >= 3 ? ['dark','spooky','dance','fun']
  : spook == 1 ? ['fun','dance','spooky','dark']
  : ['fun','spooky','dance','dark']

pool = PLAYLIST sorted by (moodOrder index, energy desc)
tracks = []
total  = 0
i = 0
while total < 120 and i < pool.length × 3:
  tracks.push(pool[i % pool.length]); total += mins; i++
```

The mood order is the whole design: a nightmare party opens dark and
only lightens up when the night is nearly over; a family party opens
fun and only gets spooky once the kids are warmed up. Energy breaks ties
inside a mood so the set never opens with a slow ballad.

## Why cycle the crate (Req P-3)

20 tracks × ~3.7 min ≈ 74 minutes — short of the promised 2 hours. The
first build shipped 72 minutes and the spec's correctness property P3
caught it. Cycling repeats favourites later in the night (a real DJ
technique: the crowd's favourite song returns at midnight), capped at 3
passes so a track can appear at most 3 times. Demo result: 33 tracks /
122 minutes.

## Data (`src/data/catalog.js`, `PLAYLIST`)

Each track: `{ id, title, artist, mood, mins, energy }`. Titles are real
Halloween staples (Monster Mash, Thriller, Ghostbusters) as metadata only;
the app ships no audio and streams nothing.

## Behaviour

- The Playlist tab shows the built set with total runtime, plus the full
  crate with per-track add and mood add ("+ all spooky").
- The user's playlist is the `playlist` array in top-level state (track
  ids); the built set is the suggestion, "Use this set" copies it in.
- Removing tracks below 8 costs the Haunt Score playlist points (10).
