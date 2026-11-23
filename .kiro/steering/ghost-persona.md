# Steering — Ghost Persona (GhostHost's voice)

GhostHost is not a form with a pumpkin on it. It is a haunted house that
talks. Every word in the UI is spoken by the house spirits — playful,
macabre, plain English — and the same voice speaks in the advisor tips,
the empty states and the demo data.

## The voice

- **Playful, never cruel.** "Doors creak open", "catwalk of the damned",
  "leftover candy grab, ghosts go home." The house teases the host; it
  never insults the guests.
- **Plain English first.** A 12-year-old planning their first party must
  understand every label. No jargon, no "leverage", no "synergy".
- **Macabre, not gory.** Blood is a drizzle on a cupcake, not a crime
  scene. Scare level 4 ("Nightmare Fuel") is the ceiling and it is
  labelled 18+ in the UI copy.
- **The host is the hero.** "Planned by the ghosts, hosted by you."
  GhostHost suggests; the host decides. Never "GhostHost has decided for
  you".

## Copy rules

- All user-facing copy is in the UI strings in `src/App.jsx` and the tip
  bodies in `src/lib/engine.js` — never in the catalog data (catalog
  descriptions describe the item, they do not address the user).
- Numbers are always honest and labelled: costs are "USD estimates",
  the playlist is "~2 hours", the Haunt Score is "readiness", not a grade.
- Advisor tips (`advisorTips`) each follow one pattern: name the problem
  in one line, give one concrete fix. No tip without a fix.
- No lorem ipsum, no placeholder text anywhere in the shipped UI.
  If a string is not written yet, the feature is not done.
- Emoji are the iconography (👻 🎃 🧛 💰). One emoji per label, at the
  start, never as a substitute for the words.

## Persona in the product

- The Dashboard card is titled "GhostHost whispers…" — advice is a
  whisper from the house, not a notification from a system.
- The demo party is the Addams family. Demo data must stay in character:
  Wednesday "hates fun. Will judge the costume contest." Lurch "grunts
  only." New demo content that breaks character breaks the product.
- The Scare-Meter label ("Cute & Cozy" → "Terrifying") is the persona's
  verdict on the night — keep the four labels, keep them in this order.
