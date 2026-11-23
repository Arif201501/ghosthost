# Night Plan — Design (Kiro Spec)

## Generation (`buildTimeline` in `src/lib/engine.js`)

```
start = party.startTime ("19:00"), parsed as HH:MM
at(offset) = start + offset minutes, formatted HH:MM

slots = [
  at(0)    "Doors creak open"            — fixed
  at(30)   "Welcome toast & costume parade" — fixed
  ...activities (scare ≤ spookLevel + 1, first 4)
      at(50 + i × (activity.mins + 10))
  at(50 + n×35 + 20)  "Costume contest & awards" — fixed
  at(50 + n×35 + 50)  "Midnight-ish finale"      — fixed
]
```

Activity slots are spaced `mins + 10` apart (10 minutes of breathing
room between activities); the two fixed closing slots use a flat 35-minute
stride so the math stays simple and the finale lands roughly 3 hours
after doors open for a 4-activity night.

## Why the +1 filter (Req N-3)

A spook-1 party (kids, cute pumpkins) must never schedule the haunted
house walkthrough (scare 4). But a strict `scare ≤ spookLevel` filter
would leave a spook-1 party with only scare-1 activities — dull. The
`+1` headroom lets a family party try one mildly spooky thing (murder
mystery, scare 2) while still banning the real horror.

## Data (`src/data/catalog.js`, `ACTIVITIES`)

Each activity: `{ id, name, mins, scare, guests }`. 10 activities,
scare 1–4, `guests` = all / adults / kids / brave (display hint only,
not a filter — the host decides who joins).

## Edge cases

- Missing start time → defaults to 19:00.
- Start time near midnight (e.g. 23:30) → `Date` arithmetic rolls past
  midnight correctly (`toTimeString` wraps to 00:xx).
- Spook 4 → all 10 activities pass the filter; only the first 4 are used
  so the night stays a reasonable length.
