// ── GhostHost recommendation engine ─────────────────────────────────────────
// Smart rule engine: every suggestion is computed from the party inputs and
// the local catalog. Deterministic, explainable, zero network calls.
// (No LLM, no model, no API key — the "intelligence" is weighted scoring.)

import { COSTUMES, MENU, DECOR, PLAYLIST, ACTIVITIES } from '../data/catalog.js'

export const fmtUSD = (n) =>
  '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })

export function budgetBreakdown(party, guests, menuIds, decorIds) {
  const headcount = Math.max(1, guests.filter((g) => g.rsvp !== 'no').length)
  const food = menuIds.reduce((s, id) => {
    const m = MENU.find((x) => x.id === id)
    return s + (m ? m.costPer * headcount : 0)
  }, 0)
  const decor = decorIds.reduce((s, id) => {
    const d = DECOR.find((x) => x.id === id)
    return s + (d ? d.cost : 0)
  }, 0)
  const activities = 25 // prizes + printables allowance
  const total = food + decor + activities
  const budget = Number(party.budget) || 0
  return {
    headcount,
    food: Math.round(food),
    decor: Math.round(decor),
    activities,
    total: Math.round(total),
    budget,
    remaining: Math.round(budget - total),
    perGuest: Math.round(total / headcount),
    over: total > budget,
    pct: budget > 0 ? Math.min(100, Math.round((total / budget) * 100)) : 0,
  }
}

export function recommendCostumes(party, guests) {
  const themeVibe = party.themeVibe || 'classic'
  const budgetPer = (Number(party.budget) || 100) / Math.max(1, guests.length)
  const maxCost = budgetPer >= 40 ? 60 : budgetPer >= 20 ? 35 : budgetPer >= 10 ? 20 : 12
  const targetScare = party.spookLevel || 2
  const scored = COSTUMES.map((c) => {
    let score = 0
    if (c.vibe === themeVibe) score += 3
    if (Math.abs(c.scare - targetScare) <= 1) score += 2
    if (c.cost <= maxCost) score += 2
    if (c.group && guests.length >= 4) score += 1
    if (c.difficulty <= 2) score += 1
    return { ...c, score, fitsBudget: c.cost <= maxCost }
  })
  return scored.sort((a, b) => b.score - a.score || a.cost - b.cost)
}

export function recommendMenu(party, guests) {
  const headcount = Math.max(1, guests.filter((g) => g.rsvp !== 'no').length)
  const needsVeg = guests.some((g) => (g.diet || '').toLowerCase().includes('veg'))
  const needsVegan = guests.some((g) => (g.diet || '').toLowerCase().includes('vegan'))
  const needsGf = guests.some((g) => (g.diet || '').toLowerCase().includes('gluten'))
  const targetScare = party.spookLevel || 2
  const scored = MENU.map((m) => {
    let score = 0
    if (needsVegan && m.vegan) score += 3
    else if (needsVeg && m.veg) score += 2
    if (needsGf && m.gf) score += 2
    if (Math.abs(m.scare - targetScare) <= 1) score += 1
    if (m.costPer <= 2) score += 1
    return { ...m, score, totalCost: Math.round(m.costPer * headcount) }
  })
  const byType = (t) => scored.filter((m) => m.type === t).sort((a, b) => b.score - a.score)
  return {
    needs: { veg: needsVeg, vegan: needsVegan, gf: needsGf },
    picks: {
      snack: byType('snack').slice(0, 3),
      main: byType('main').slice(0, 3),
      dessert: byType('dessert').slice(0, 3),
      drink: byType('drink').slice(0, 3),
    },
  }
}

export function recommendDecor(party) {
  const targetScare = party.spookLevel || 2
  const budget = Number(party.budget) || 100
  const decorBudget = Math.max(20, budget * 0.25)
  const scored = DECOR.map((d) => {
    let score = 0
    if (d.essential) score += 3
    if (Math.abs(d.scare - targetScare) <= 1) score += 2
    if (d.cost <= 15) score += 1
    return { ...d, score }
  }).sort((a, b) => b.score - a.score)
  const picked = []
  let spent = 0
  for (const d of scored) {
    if (d.essential || spent + d.cost <= decorBudget) {
      picked.push(d)
      spent += d.cost
    }
  }
  return { picked, spent, decorBudget: Math.round(decorBudget) }
}

export function buildPlaylist(party, minutes = 120) {
  const targetScare = party.spookLevel || 2
  const moodOrder =
    targetScare >= 3 ? ['dark', 'spooky', 'dance', 'fun'] : targetScare === 1 ? ['fun', 'dance', 'spooky', 'dark'] : ['fun', 'spooky', 'dance', 'dark']
  const pool = [...PLAYLIST].sort((a, b) => {
    const ma = moodOrder.indexOf(a.mood)
    const mb = moodOrder.indexOf(b.mood)
    return ma - mb || b.energy - a.energy
  })
  const tracks = []
  let total = 0
  let i = 0
  // Cycle the crate: a party playlist repeats favourites later in the night.
  while (total < minutes && i < pool.length * 3) {
    const t = pool[i % pool.length]
    tracks.push(t)
    total += t.mins
    i++
  }
  return { tracks, totalMins: total }
}

export function buildTimeline(party) {
  const start = party.startTime || '19:00'
  const [h, m] = start.split(':').map(Number)
  const at = (offsetMins) => {
    const d = new Date(2026, 9, 31, h, m + offsetMins)
    return d.toTimeString().slice(0, 5)
  }
  const acts = ACTIVITIES.filter((a) => a.scare <= (party.spookLevel || 2) + 1).slice(0, 4)
  const slots = [
    { time: at(0), title: 'Doors creak open', desc: 'Guests arrive, fog machine on, playlist starts. Hand out name tags: "Hello, my name is ___ (deceased)".' },
    { time: at(30), title: 'Welcome toast & costume parade', desc: 'Everyone shows off their costume on the "catwalk of the damned".' },
    ...acts.map((a, i) => ({
      time: at(50 + i * (a.mins + 10)),
      title: a.name,
      desc: `${a.mins} minutes of chaos. Best for: ${a.guests} guests.`,
    })),
    { time: at(50 + acts.length * 35 + 20), title: 'Costume contest & awards', desc: 'Vote: Scariest, Funniest, Best Group, Best DIY. Prizes from the $25 prize stash.' },
    { time: at(50 + acts.length * 35 + 50), title: 'Midnight-ish finale', desc: 'Group photo at the spider-web backdrop, leftover candy grab, ghosts go home.' },
  ]
  return slots
}

export function hauntScore(party, guests, menuIds, decorIds, playlistCount) {
  let score = 0
  const checks = []
  const add = (ok, label, pts) => {
    if (ok) score += pts
    checks.push({ label, done: !!ok, pts })
  }
  add(party.name?.trim(), 'Party has a name', 10)
  add(party.date, 'Date is set', 10)
  add(guests.length >= 4, `${guests.length} guests invited (4+ needed)`, 15)
  add(guests.some((g) => g.rsvp === 'yes'), 'At least one guest confirmed', 10)
  add(menuIds.length >= 4, `${menuIds.length} dishes on the menu (4+ needed)`, 15)
  add(decorIds.length >= 5, `${decorIds.length} decorations checked off (5+ needed)`, 15)
  add(playlistCount >= 8, `${playlistCount} tracks in the playlist (8+ needed)`, 10)
  add((Number(party.budget) || 0) > 0, 'Budget is set', 15)
  return { score: Math.min(100, score), checks, rank: score >= 90 ? 'Legendary Haunt 👑' : score >= 70 ? 'Properly Haunted 🏚️' : score >= 45 ? 'Spooky-in-Progress 🎃' : 'Just Waking Up 👻' }
}

export function scareMeter(party, decorIds, playlistIds) {
  // Dynamic Scare-Meter: how scary will the night feel? Pure derived value.
  // spook level (intent) 40% + average scare of checked decor (what guests
  // see) 35% + dark/spooky share of the playlist (what guests hear) 25%.
  // A level-4 party with no decor and a fun playlist scores only 40 — the
  // meter calls the bluff. Spec: .kiro/specs/haunt-score/ (Req H-6…H-8).
  const spook = party.spookLevel || 2
  const spookPart = ((spook - 1) / 3) * 40
  const picked = (decorIds || [])
    .map((id) => DECOR.find((d) => d.id === id))
    .filter(Boolean)
  const avgScare = picked.length ? picked.reduce((s, d) => s + d.scare, 0) / picked.length : 0
  const decorPart = (avgScare / 4) * 35
  const tracks = (playlistIds || [])
    .map((id) => PLAYLIST.find((t) => t.id === id))
    .filter(Boolean)
  const darkShare = tracks.length
    ? tracks.filter((t) => t.mood === 'dark' || t.mood === 'spooky').length / tracks.length
    : 0
  const musicPart = darkShare * 25
  const value = Math.round(spookPart + decorPart + musicPart)
  const label =
    value >= 75 ? 'Terrifying 😱' : value >= 55 ? 'Properly Haunted 🧟' : value >= 30 ? 'Spooky Fun 👻' : 'Cute & Cozy 🎃'
  return {
    value,
    label,
    breakdown: `Spook ${spook} · decor avg ${avgScare.toFixed(1)} · ${Math.round(darkShare * 100)}% dark tracks`,
  }
}

export function advisorTips(party, guests, budget) {
  const tips = []
  const headcount = Math.max(1, guests.filter((g) => g.rsvp !== 'no').length)
  const perGuest = (Number(party.budget) || 0) / headcount
  if (perGuest > 0 && perGuest < 8) {
    tips.push({ icon: '💰', title: 'Tight budget per guest', body: `Only ${fmtUSD(perGuest)} per guest. Lean on the snack + dessert picks — Mummy Dogs and Graveyard Dirt Cups cost under $1.50 per head.` })
  }
  if (budget.over) {
    tips.push({ icon: '🚨', title: 'Over budget!', body: `You're ${fmtUSD(-budget.remaining)} over. Drop the fog machine or the screaming skeleton first — they're the priciest decor.` })
  }
  if (party.spookLevel >= 3 && guests.some((g) => (g.notes || '').toLowerCase().includes('kid'))) {
    tips.push({ icon: '🧒', title: 'Kids on the list + high scare level', body: 'Your scare level is set to nightmare territory but kids are invited. Add a "safe zone" room with the lights on and cute pumpkins.' })
  }
  const noRsvp = guests.filter((g) => g.rsvp === 'maybe').length
  if (noRsvp >= 3) {
    tips.push({ icon: '📬', title: `${noRsvp} guests still "maybe"`, body: 'Send a reminder with the costume theme — maybes decide once they know what to wear.' })
  }
  if (guests.length > 0 && !guests.some((g) => g.costume)) {
    tips.push({ icon: '🎭', title: 'No costumes assigned yet', body: 'Open the Costumes tab — the matcher already ranked ideas by your theme, budget and scare level.' })
  }
  if (tips.length === 0) {
    tips.push({ icon: '🎃', title: 'The house is ready', body: 'Budget, menu and scare level all line up. All that is left is carving the pumpkins.' })
  }
  return tips
}

// ── demo data: a complete party, pre-loaded so judges can click everything ──
export const SAMPLE_PARTY = {
  name: 'The Haunted Hollow Bash',
  date: '2026-10-31',
  startTime: '19:00',
  theme: 'haunted-mansion',
  themeVibe: 'classic',
  spookLevel: 3,
  budget: 250,
  location: '13 Black Cat Lane, the old mansion on the hill',
  hostNote: 'Come hungry, leave haunted. Costumes mandatory — no costume, no candy.',
}

export const SAMPLE_GUESTS = [
  { id: 'g1', name: 'Morticia Addams', email: 'morticia@example.com', rsvp: 'yes', diet: 'Vegetarian', costume: 'Witch of the Woods', notes: 'Bringing her famous pumpkin soup' },
  { id: 'g2', name: 'Gomez Addams', email: 'gomez@example.com', rsvp: 'yes', diet: '', costume: 'Vampire Aristocrat', notes: '' },
  { id: 'g3', name: 'Wednesday Addams', email: 'wednesday@example.com', rsvp: 'yes', diet: 'Vegan', costume: 'Haunted Doll', notes: 'Hates fun. Will judge the costume contest.' },
  { id: 'g4', name: 'Uncle Fester', email: 'fester@example.com', rsvp: 'maybe', diet: '', costume: '', notes: 'Might bring the lightbulb trick' },
  { id: 'g5', name: 'Lurch', email: 'lurch@example.com', rsvp: 'yes', diet: 'Gluten-free', costume: 'Grim Reaper', notes: 'On door duty. Grunts only.' },
  { id: 'g6', name: 'Casper Friendly', email: 'casper@example.com', rsvp: 'yes', diet: '', costume: 'Classic Ghost', notes: 'The friendliest ghost we know' },
  { id: 'g7', name: 'Elvira Night', email: 'elvira@example.com', rsvp: 'maybe', diet: 'Vegetarian', costume: '', notes: '' },
  { id: 'g8', name: 'Ichabod Crane', email: 'ichabod@example.com', rsvp: 'no', diet: '', costume: '', notes: 'Afraid of headless horsemen. Understandable.' },
]

export const SAMPLE_MENU = ['m1', 'm2', 'm4', 'm5', 'm6', 'm8', 'm13', 'm15']
export const SAMPLE_DECOR = ['d1', 'd2', 'd4', 'd5', 'd9', 'd13', 'd14']
