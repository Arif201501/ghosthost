import { useEffect, useMemo, useState } from 'react'
import {
  COSTUMES, MENU, DECOR, PLAYLIST, THEMES, SPOOK_LEVELS,
} from './data/catalog.js'
import {
  fmtUSD, budgetBreakdown, recommendCostumes, recommendMenu, recommendDecor,
  buildPlaylist, buildTimeline, hauntScore, scareMeter, advisorTips,
  SAMPLE_PARTY, SAMPLE_GUESTS, SAMPLE_MENU, SAMPLE_DECOR,
} from './lib/engine.js'

const LS_KEY = 'ghosthost-party-v1'

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* corrupted save → fall back to demo */ }
  return {
    party: SAMPLE_PARTY,
    guests: SAMPLE_GUESTS,
    menu: SAMPLE_MENU,
    decor: SAMPLE_DECOR,
    playlist: buildPlaylist(SAMPLE_PARTY, 120).tracks.map((t) => t.id),
  }
}

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏚️' },
  { id: 'guests', label: 'Guests', icon: '🧟' },
  { id: 'budget', label: 'Budget', icon: '💰' },
  { id: 'menu', label: 'Menu', icon: '🎃' },
  { id: 'costumes', label: 'Costumes', icon: '🎭' },
  { id: 'decor', label: 'Decor', icon: '🕷️' },
  { id: 'playlist', label: 'Playlist', icon: '🎵' },
  { id: 'timeline', label: 'Night Plan', icon: '🕯️' },
]

function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl border border-haunt-700 bg-haunt-900/80 p-5 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur ${className}`}>
      {children}
    </div>
  )
}

function SectionTitle({ emoji, title, sub }) {
  return (
    <div className="mb-4">
      <h2 className="font-display text-3xl tracking-wide text-pumpkin-400">{emoji} {title}</h2>
      {sub && <p className="mt-1 text-sm text-bone-100/60">{sub}</p>}
    </div>
  )
}

function Btn({ children, onClick, variant = 'primary', className = '' }) {
  const styles = {
    primary: 'bg-pumpkin-500 text-haunt-950 hover:bg-pumpkin-400 font-bold',
    ghost: 'border border-ghost-400/50 text-ghost-300 hover:bg-haunt-700',
    danger: 'border border-blood-500/60 text-red-300 hover:bg-blood-500/20',
    slime: 'bg-slime-400 text-haunt-950 hover:brightness-110 font-bold',
  }[variant]
  return (
    <button onClick={onClick} className={`rounded-xl px-4 py-2 text-sm transition active:scale-95 ${styles} ${className}`}>
      {children}
    </button>
  )
}

const inputCls = 'w-full rounded-xl border border-haunt-700 bg-haunt-950 px-3 py-2 text-sm text-bone-100 placeholder:text-bone-100/30 outline-none focus:border-pumpkin-500 focus:ring-2 focus:ring-pumpkin-500/30'

export default function App() {
  const [state, setState] = useState(loadState)
  const [tab, setTab] = useState('dashboard')
  const [toast, setToast] = useState('')
  const { party, guests, menu, decor, playlist } = state

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)) } catch { /* private mode */ }
  }, [state])

  const patch = (p) => setState((s) => ({ ...s, ...p }))
  const setParty = (p) => setState((s) => ({ ...s, party: { ...s.party, ...p } }))
  const say = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2600) }

  const budget = useMemo(() => budgetBreakdown(party, guests, menu, decor), [party, guests, menu, decor])
  const score = useMemo(() => hauntScore(party, guests, menu, decor, playlist.length), [party, guests, menu, decor, playlist])
  const scare = useMemo(() => scareMeter(party, decor, playlist), [party, decor, playlist])
  const tips = useMemo(() => advisorTips(party, guests, budget), [party, guests, budget])
  const costumeRecs = useMemo(() => recommendCostumes(party, guests), [party, guests])
  const menuRecs = useMemo(() => recommendMenu(party, guests), [party, guests])
  const decorRecs = useMemo(() => recommendDecor(party), [party])
  const timeline = useMemo(() => buildTimeline(party), [party])
  const playlistTracks = useMemo(() => playlist.map((id) => PLAYLIST.find((t) => t.id === id)).filter(Boolean), [playlist])
  const playlistMins = playlistTracks.reduce((s, t) => s + t.mins, 0)
  const confirmed = guests.filter((g) => g.rsvp === 'yes').length

  const toggle = (list, id, key) => {
    const next = state[key].includes(id) ? state[key].filter((x) => x !== id) : [...state[key], id]
    patch({ [key]: next })
  }

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'ghosthost-party.json'
    a.click()
    URL.revokeObjectURL(a.href)
    say('👻 Party plan exported as JSON')
  }

  const resetDemo = () => {
    patch({ party: SAMPLE_PARTY, guests: SAMPLE_GUESTS, menu: SAMPLE_MENU, decor: SAMPLE_DECOR, playlist: buildPlaylist(SAMPLE_PARTY, 120).tracks.map((t) => t.id) })
    say('🎃 Demo party restored')
  }

  const theme = THEMES.find((t) => t.id === party.theme)
  const spook = SPOOK_LEVELS.find((s) => s.id === party.spookLevel)

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-haunt-950">
      {/* fog + floating ghosts */}
      <div className="fog-layer left-0 top-24 w-[420px]" style={{ animationDuration: '46s' }} />
      <div className="fog-layer left-0 top-[520px] w-[520px]" style={{ animationDuration: '64s', animationDelay: '-20s' }} />
      <div className="pointer-events-none fixed right-6 top-24 z-0 hidden text-6xl opacity-20 anim-floaty md:block">👻</div>
      <div className="pointer-events-none fixed bottom-10 left-4 z-0 hidden text-5xl opacity-15 anim-floaty md:block" style={{ animationDelay: '-2s' }}>🦇</div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16">
        {/* ── header ── */}
        <header className="pt-8 text-center">
          <div className="anim-bob inline-block text-6xl">🎃</div>
          <h1 className="anim-flicker font-display text-6xl tracking-wide text-pumpkin-500 drop-shadow-[0_0_25px_rgba(255,123,28,0.45)] md:text-7xl">
            GhostHost
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-bone-100/70">
            The smart rule-engine Halloween party planner. Guests, budget, a spooky menu, costumes,
            decor and a playlist — planned by the ghosts, hosted by you.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-ghost-400/40 bg-haunt-800 px-4 py-1 text-xs text-ghost-300">
            🕯️ No API keys · No accounts · No servers — every suggestion is computed on your device
          </p>
        </header>

        {/* ── party setup strip ── */}
        <Card className="mt-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Party name</span>
              <input className={inputCls} value={party.name} onChange={(e) => setParty({ name: e.target.value })} placeholder="The Haunted Hollow Bash" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Date</span>
              <input type="date" className={inputCls} value={party.date} onChange={(e) => setParty({ date: e.target.value })} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Starts at</span>
              <input type="time" className={inputCls} value={party.startTime} onChange={(e) => setParty({ startTime: e.target.value })} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Budget (USD)</span>
              <input type="number" min="0" className={inputCls} value={party.budget} onChange={(e) => setParty({ budget: Number(e.target.value) })} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Theme</span>
              <select className={inputCls} value={party.theme} onChange={(e) => { const t = THEMES.find((x) => x.id === e.target.value); setParty({ theme: t.id, themeVibe: t.vibe }) }}>
                {THEMES.map((t) => <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">Where</span>
              <input className={inputCls} value={party.location} onChange={(e) => setParty({ location: e.target.value })} placeholder="13 Black Cat Lane…" />
            </label>
            <div className="md:col-span-2">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ghost-300">
                Spook level — {spook?.emoji} {spook?.label}
              </span>
              <div className="flex gap-2">
                {SPOOK_LEVELS.map((s) => (
                  <button key={s.id} onClick={() => setParty({ spookLevel: s.id })}
                    className={`flex-1 rounded-xl border px-2 py-2 text-center text-xs transition active:scale-95 ${party.spookLevel === s.id ? 'border-pumpkin-500 bg-pumpkin-500/20 text-pumpkin-400' : 'border-haunt-700 bg-haunt-950 text-bone-100/60 hover:border-ghost-400/50'}`}>
                    <span className="block text-lg">{s.emoji}</span>{s.label}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-bone-100/50">{spook?.desc}. Every recommendation below re-ranks instantly.</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Btn onClick={exportJson} variant="ghost">⬇ Export plan (JSON)</Btn>
            <Btn onClick={resetDemo} variant="ghost">🎃 Restore demo party</Btn>
            <Btn onClick={() => { localStorage.removeItem(LS_KEY); patch({ party: { name: '', date: '2026-10-31', startTime: '19:00', theme: 'haunted-mansion', themeVibe: 'classic', spookLevel: 2, budget: 100, location: '' }, guests: [], menu: [], decor: [], playlist: [] }); say('🧹 Clean slate — plan your own haunt') }} variant="danger">🧹 Start empty</Btn>
          </div>
        </Card>

        {/* ── tabs ── */}
        <nav className="mt-6 flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95 ${tab === t.id ? 'bg-pumpkin-500 text-haunt-950 shadow-[0_0_20px_rgba(255,123,28,0.5)]' : 'border border-haunt-700 bg-haunt-900 text-bone-100/70 hover:border-pumpkin-500/60 hover:text-pumpkin-400'}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </nav>

        <main className="anim-rise mt-6" key={tab}>
          {tab === 'dashboard' && (
            <div className="grid gap-5 lg:grid-cols-3">
              <Card className="anim-glow text-center lg:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-ghost-300">Haunt Score</p>
                <p className="font-display mt-2 text-7xl text-pumpkin-400">{score.score}<span className="text-3xl text-bone-100/50">/100</span></p>
                <p className="mt-1 font-semibold text-bone-100">{score.rank}</p>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-haunt-950">
                  <div className="h-full rounded-full bg-gradient-to-r from-ghost-400 to-pumpkin-500 transition-all duration-700" style={{ width: `${score.score}%` }} />
                </div>
                <ul className="mt-4 space-y-1.5 text-left text-sm">
                  {score.checks.map((c) => (
                    <li key={c.label} className={c.done ? 'text-slime-400' : 'text-bone-100/45'}>
                      {c.done ? '✅' : '⬜'} {c.label} <span className="text-bone-100/35">(+{c.pts})</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
                {[
                  { icon: '🧟', n: `${confirmed}/${guests.length}`, l: 'guests confirmed' },
                  { icon: '💰', n: fmtUSD(budget.total), l: `of ${fmtUSD(budget.budget)} budget · ${fmtUSD(budget.perGuest)}/guest` },
                  { icon: '🎃', n: `${menu.length} dishes`, l: 'on the spooky menu' },
                  { icon: '🎵', n: `${playlist.length} tracks`, l: `· ${playlistMins} min of music` },
                ].map((s) => (
                  <Card key={s.l} className="text-center">
                    <p className="text-3xl">{s.icon}</p>
                    <p className="mt-1 text-2xl font-bold text-bone-100">{s.n}</p>
                    <p className="text-xs text-bone-100/55">{s.l}</p>
                  </Card>
                ))}
                <Card className={`sm:col-span-2 ${budget.over ? 'border-blood-500/70' : ''}`}>
                  <p className="text-sm font-semibold">💰 Budget meter — {budget.pct}% used {budget.over && <span className="text-red-400">· OVER BUDGET by {fmtUSD(-budget.remaining)}</span>}</p>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-haunt-950">
                    <div className={`h-full rounded-full ${budget.over ? 'bg-blood-500' : 'bg-gradient-to-r from-slime-400 to-pumpkin-500'}`} style={{ width: `${Math.min(100, budget.pct)}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-bone-100/60">Food {fmtUSD(budget.food)} · Decor {fmtUSD(budget.decor)} · Activities & prizes {fmtUSD(budget.activities)} · {fmtUSD(Math.max(0, budget.remaining))} left</p>
                </Card>
                <Card className="sm:col-span-2">
                  <p className="text-sm font-semibold">😱 Scare-Meter — {scare.value}/100 · {scare.label}</p>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-haunt-950">
                    <div className="h-full rounded-full bg-gradient-to-r from-slime-400 via-pumpkin-500 to-blood-500" style={{ width: `${scare.value}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-bone-100/60">Live from your party — {scare.breakdown}. Raise the spook level, add scarier decor or darker tracks to push it up.</p>
                </Card>
              </div>

              <Card className="lg:col-span-3">
                <SectionTitle emoji="🔮" title="GhostHost whispers…" sub="Live advice from the house spirits, recomputed from your party every time you change anything." />
                <div className="grid gap-3 md:grid-cols-2">
                  {tips.map((t) => (
                    <div key={t.title} className="rounded-xl border border-haunt-700 bg-haunt-950/70 p-4">
                      <p className="font-semibold">{t.icon} {t.title}</p>
                      <p className="mt-1 text-sm text-bone-100/65">{t.body}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="lg:col-span-3">
                <SectionTitle emoji="🕯️" title="Tonight at a glance" sub={`${theme?.emoji} ${theme?.name} · ${spook?.emoji} ${spook?.label} · ${party.date || 'date TBD'} from ${party.startTime} · ${party.location || 'location TBD'}`} />
                <ol className="space-y-2">
                  {timeline.slice(0, 4).map((s) => (
                    <li key={s.title} className="flex gap-3 text-sm">
                      <span className="w-14 shrink-0 font-mono font-semibold text-pumpkin-400">{s.time}</span>
                      <span><b>{s.title}</b> <span className="text-bone-100/60">— {s.desc}</span></span>
                    </li>
                  ))}
                </ol>
                <Btn className="mt-4" onClick={() => setTab('timeline')} variant="ghost">See the full night plan →</Btn>
              </Card>
            </div>
          )}

          {tab === 'guests' && (
            <GuestTab guests={guests} setGuests={(g) => patch({ guests: g })} say={say} />
          )}

          {tab === 'budget' && (
            <div className="grid gap-5 lg:grid-cols-2">
              <Card>
                <SectionTitle emoji="💰" title="Where the money goes" sub="Food is priced per confirmed guest; decor is one-off. Change the menu or decor and this updates live." />
                {[
                  { label: `🍽️ Food & drinks (${budget.headcount} guests)`, v: budget.food },
                  { label: '🕷️ Decorations', v: budget.decor },
                  { label: '🏆 Activities & prizes', v: budget.activities },
                ].map((r) => (
                  <div key={r.label} className="mb-3">
                    <div className="flex justify-between text-sm"><span>{r.label}</span><b className="text-pumpkin-400">{fmtUSD(r.v)}</b></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-haunt-950">
                      <div className="h-full bg-pumpkin-500" style={{ width: `${budget.total ? (r.v / budget.total) * 100 : 0}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-4 flex justify-between border-t border-haunt-700 pt-3 text-lg font-bold">
                  <span>Total planned</span><span className={budget.over ? 'text-red-400' : 'text-slime-400'}>{fmtUSD(budget.total)}</span>
                </div>
                <p className="mt-1 text-sm text-bone-100/60">
                  {budget.over
                    ? `🚨 ${fmtUSD(-budget.remaining)} over your ${fmtUSD(budget.budget)} budget. Trim decor or swap a main for a snack.`
                    : `✅ ${fmtUSD(budget.remaining)} still in the coffers — that's ${fmtUSD(budget.remaining / Math.max(1, budget.headcount))} extra per guest.`}
                </p>
              </Card>
              <Card>
                <SectionTitle emoji="📊" title="Cost per guest" sub="The number that decides whether this party is a treat or a trick." />
                <p className="font-display text-6xl text-pumpkin-400">{fmtUSD(budget.perGuest)}</p>
                <p className="mt-1 text-sm text-bone-100/60">per confirmed guest · budget allows {fmtUSD(Math.floor((Number(party.budget) || 0) / Math.max(1, budget.headcount)))} each</p>
                <div className="mt-5 space-y-2 text-sm">
                  <p>🎃 <b>Under $8/guest:</b> snack-heavy menu, DIY decor, playlist over a live DJ.</p>
                  <p>👻 <b>$8–$15/guest:</b> the sweet spot — full menu, fog machine, one showpiece prop.</p>
                  <p>🧛 <b>Over $15/guest:</b> vampire-ball territory. Add a signature cocktail and a photo backdrop.</p>
                </div>
                <Btn className="mt-5" variant="slime" onClick={() => setTab('menu')}>Tune the menu to fit the budget →</Btn>
              </Card>
            </div>
          )}

          {tab === 'menu' && (
            <div>
              <Card className="mb-5">
                <SectionTitle emoji="🎃" title="The spooky menu" sub={`GhostHost's picks for your party — dietary needs detected from your guest list: ${menuRecs.needs.vegan ? '🌱 vegan' : menuRecs.needs.veg ? '🥬 vegetarian' : '—'} ${menuRecs.needs.gf ? '· 🌾 gluten-free' : ''} · ${budget.headcount} mouths to feed`} />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {Object.entries(menuRecs.picks).map(([type, items]) => (
                    <div key={type}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-ghost-300">{type}</p>
                      {items.map((m) => (
                        <button key={m.id} onClick={() => toggle(menu, m.id, 'menu')}
                          className={`mb-2 block w-full rounded-xl border p-3 text-left text-sm transition active:scale-95 ${menu.includes(m.id) ? 'border-pumpkin-500 bg-pumpkin-500/15' : 'border-haunt-700 bg-haunt-950 hover:border-ghost-400/50'}`}>
                          <span className="text-lg">{m.emoji}</span> <b>{m.name}</b>
                          <span className="block text-xs text-bone-100/55">{m.desc}</span>
                          <span className="mt-1 block text-xs text-pumpkin-400">{fmtUSD(m.totalCost)} for the party · {m.score >= 3 ? '⭐ top pick' : ''}</span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <SectionTitle emoji="📜" title="Full kitchen grimoire" sub="Every dish in the haunted cookbook. Tap to add or remove from your menu." />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {MENU.map((m) => (
                    <button key={m.id} onClick={() => toggle(menu, m.id, 'menu')}
                      className={`rounded-xl border p-3 text-left text-sm transition active:scale-95 ${menu.includes(m.id) ? 'border-pumpkin-500 bg-pumpkin-500/15' : 'border-haunt-700 bg-haunt-950 hover:border-ghost-400/50'}`}>
                      <span className="text-lg">{m.emoji}</span> <b>{m.name}</b>
                      <span className="block text-xs text-bone-100/55">{m.desc}</span>
                      <span className="mt-1 block text-xs text-bone-100/60">
                        {fmtUSD(m.costPer)}/guest · {m.veg ? '🥬 veg ' : ''}{m.vegan ? '🌱 vegan ' : ''}{m.gf ? '🌾 GF' : ''} · {'💀'.repeat(m.scare)}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm text-bone-100/60">Menu total: <b className="text-pumpkin-400">{fmtUSD(budget.food)}</b> for {budget.headcount} guests.</p>
              </Card>
            </div>
          )}

          {tab === 'costumes' && (
            <div>
              <Card className="mb-5">
                <SectionTitle emoji="🎭" title="Costume matcher" sub={`Ranked for your ${theme?.name} theme, spook level ${party.spookLevel} and a ~${fmtUSD(Math.max(5, Math.floor((Number(party.budget) || 100) / Math.max(1, guests.length))))} costume budget per guest. Tap a card to assign it to yourself — or steal the idea for a guest.`} />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {costumeRecs.slice(0, 9).map((c, i) => (
                    <div key={c.id} className={`rounded-xl border p-4 ${i === 0 ? 'border-pumpkin-500 bg-pumpkin-500/10 anim-glow' : 'border-haunt-700 bg-haunt-950'}`}>
                      <p className="text-3xl">{c.emoji} {i === 0 && <span className="align-middle text-xs font-bold text-pumpkin-400">👑 TOP PICK</span>}</p>
                      <p className="mt-1 font-bold">{c.name} {c.group && <span className="text-xs text-ghost-300">· 👥 group</span>}</p>
                      <p className="mt-1 text-sm text-bone-100/65">{c.tip}</p>
                      <p className="mt-2 text-xs text-bone-100/60">
                        {fmtUSD(c.cost)} · {c.difficulty <= 2 ? 'DIY easy' : c.difficulty === 3 ? 'DIY medium' : 'DIY ambitious'} · scare {'💀'.repeat(c.scare)}
                        {!c.fitsBudget && <span className="text-red-400"> · over per-guest budget</span>}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <SectionTitle emoji="📚" title="All 24 costume ideas" sub="Filter by vibe or group size." />
                <CostumeBrowser guests={guests} />
              </Card>
            </div>
          )}

          {tab === 'decor' && (
            <div className="grid gap-5 lg:grid-cols-5">
              <Card className="lg:col-span-3">
                <SectionTitle emoji="🕷️" title="Decoration checklist" sub={`${decor.length} of ${DECOR.length} placed · ${fmtUSD(decorRecs.spent)} spent · GhostHost suggests about ${fmtUSD(decorRecs.decorBudget)} of your budget for decor`} />
                <div className="space-y-2">
                  {[...DECOR].sort((a, b) => (b.essential - a.essential) || a.room.localeCompare(b.room)).map((d) => {
                    const on = decor.includes(d.id)
                    const suggested = decorRecs.picked.some((x) => x.id === d.id)
                    return (
                      <label key={d.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${on ? 'border-slime-400/60 bg-slime-400/5' : 'border-haunt-700 bg-haunt-950 hover:border-ghost-400/50'}`}>
                        <input type="checkbox" checked={on} onChange={() => toggle(decor, d.id, 'decor')} className="h-5 w-5 accent-orange-500" />
                        <span className="flex-1">
                          <b className={on ? 'line-through opacity-60' : ''}>{d.name}</b>
                          <span className="block text-xs text-bone-100/55">{d.room} · effort {'🕯️'.repeat(d.effort)} · scare {'💀'.repeat(d.scare)}</span>
                        </span>
                        {suggested && !on && <span className="rounded-full bg-ghost-400/20 px-2 py-0.5 text-xs text-ghost-300">✨ suggested</span>}
                        {d.essential && <span className="rounded-full bg-pumpkin-500/20 px-2 py-0.5 text-xs text-pumpkin-400">essential</span>}
                        <b className="text-pumpkin-400">{fmtUSD(d.cost)}</b>
                      </label>
                    )
                  })}
                </div>
              </Card>
              <Card className="lg:col-span-2">
                <SectionTitle emoji="🏚️" title="Room by room" sub="Where the haunt lives." />
                {['Entrance', 'Living Room', 'Dining', 'Hallway', 'Yard'].map((room) => {
                  const items = DECOR.filter((d) => d.room === room)
                  const done = items.filter((d) => decor.includes(d.id)).length
                  return (
                    <div key={room} className="mb-4">
                      <div className="flex justify-between text-sm"><b>{room}</b><span className="text-bone-100/60">{done}/{items.length} done</span></div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-haunt-950">
                        <div className="h-full bg-ghost-400 transition-all" style={{ width: `${(done / items.length) * 100}%` }} />
                      </div>
                    </div>
                  )
                })}
                <p className="mt-4 rounded-xl bg-haunt-950 p-3 text-sm text-bone-100/70">
                  💡 <b>GhostHost tip:</b> the entrance sets the tone. If you only buy three things, make them the jack-o-lanterns, the cobwebs and the orange string lights.
                </p>
              </Card>
            </div>
          )}

          {tab === 'playlist' && (
            <div className="grid gap-5 lg:grid-cols-5">
              <Card className="lg:col-span-3">
                <SectionTitle emoji="🎵" title="Your haunted playlist" sub={`${playlist.length} tracks · ${playlistMins} minutes · auto-sequenced for spook level ${party.spookLevel}: ${party.spookLevel >= 3 ? 'dark first, dance later' : 'fun first, spooky after dark'}`} />
                {playlistTracks.length === 0 && <p className="text-sm text-bone-100/60">No tracks yet — hit “Summon a playlist” and the ghosts will queue one.</p>}
                <ol className="space-y-2">
                  {playlistTracks.map((t, i) => (
                    <li key={`${t.id}-${i}`} className="flex items-center gap-3 rounded-xl border border-haunt-700 bg-haunt-950 p-3 text-sm">
                      <span className="w-6 text-center font-mono text-pumpkin-400">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1"><b>{t.title}</b> <span className="text-bone-100/55">— {t.artist}</span></span>
                      <span className="rounded-full bg-haunt-800 px-2 py-0.5 text-xs text-ghost-300">{t.mood}</span>
                      <span className="text-bone-100/60">{t.mins} min</span>
                      <button onClick={() => patch({ playlist: playlist.filter((x) => x !== t.id) })} className="text-red-400 hover:text-red-300" title="Remove">✕</button>
                    </li>
                  ))}
                </ol>
              </Card>
              <Card className="lg:col-span-2">
                <SectionTitle emoji="🔮" title="Summon music" sub="Pick a mood, or let GhostHost build a 2-hour set for the whole night." />
                <div className="flex flex-wrap gap-2">
                  <Btn variant="slime" onClick={() => { const p = buildPlaylist(party, 120); patch({ playlist: p.tracks.map((t) => t.id) }); say(`🎵 ${p.tracks.length} tracks summoned · ${p.totalMins} min`) }}>🎵 Summon 2-hour set</Btn>
                  {['fun', 'spooky', 'dance', 'dark'].map((mood) => (
                    <Btn key={mood} variant="ghost" onClick={() => {
                      const add = PLAYLIST.filter((t) => t.mood === mood && !playlist.includes(t.id)).slice(0, 4).map((t) => t.id)
                      patch({ playlist: [...playlist, ...add] }); say(`🎵 Added ${add.length} ${mood} tracks`)
                    }}>
                      + {mood}
                    </Btn>
                  ))}
                </div>
                <p className="mt-4 text-sm text-bone-100/65">Full record crate — tap to add a single track:</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PLAYLIST.map((t) => (
                    <button key={t.id} onClick={() => { if (!playlist.includes(t.id)) patch({ playlist: [...playlist, t.id] }) }}
                      className={`rounded-full border px-2.5 py-1 text-xs transition ${playlist.includes(t.id) ? 'border-pumpkin-500 bg-pumpkin-500/20 text-pumpkin-400' : 'border-haunt-700 text-bone-100/70 hover:border-ghost-400/60'}`}>
                      {playlist.includes(t.id) ? '✓ ' : '+ '}{t.title}
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === 'timeline' && (
            <Card>
              <SectionTitle emoji="🕯️" title={`The night plan — ${party.date || 'Oct 31'}`} sub={`Doors open ${party.startTime} · ${theme?.emoji} ${theme?.name} · activities auto-picked for spook level ${party.spookLevel}`} />
              <ol className="relative space-y-5 border-l-2 border-pumpkin-500/40 pl-6">
                {timeline.map((s) => (
                  <li key={s.title} className="relative">
                    <span className="absolute -left-[31px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-pumpkin-500 text-[9px]">🎃</span>
                    <p className="font-mono text-sm font-semibold text-pumpkin-400">{s.time}</p>
                    <p className="font-bold">{s.title}</p>
                    <p className="text-sm text-bone-100/65">{s.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 rounded-xl bg-haunt-950 p-3 text-sm text-bone-100/70">
                🕯️ <b>Host's last rite:</b> at 15 minutes before doors, walk the house once with the lights off. If anything looks unfinished in the dark, nobody will notice — that is the magic of a haunted house.
              </p>
            </Card>
          )}
        </main>

        <footer className="mt-10 text-center text-xs text-bone-100/40">
          <p>👻 GhostHost — built with Kiro for Kiroween 2026 · Costume Contest · MIT licensed · All data lives in your browser (localStorage), nothing leaves your device.</p>
          <p className="mt-1">Sample party pre-loaded for demo. “Start empty” wipes it. Export the plan any time as JSON.</p>
        </footer>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-pumpkin-500 px-5 py-2.5 text-sm font-bold text-haunt-950 shadow-2xl anim-rise">
          {toast}
        </div>
      )}
    </div>
  )
}

function GuestTab({ guests, setGuests, say }) {
  const [name, setName] = useState('')
  const [diet, setDiet] = useState('')
  const [costume, setCostume] = useState('')

  const addGuest = () => {
    if (!name.trim()) { say('👻 A guest needs a name — even ghosts have one'); return }
    setGuests([...guests, { id: 'g' + Date.now(), name: name.trim(), email: '', rsvp: 'maybe', diet, costume, notes: '' }])
    setName(''); setDiet(''); setCostume('')
    say(`🧟 ${name.trim()} added to the guest list`)
  }
  const cycleRsvp = (g) => {
    const next = g.rsvp === 'yes' ? 'no' : g.rsvp === 'no' ? 'maybe' : 'yes'
    setGuests(guests.map((x) => (x.id === g.id ? { ...x, rsvp: next } : x)))
  }
  const rsvpBadge = (r) => r === 'yes' ? 'bg-slime-400/20 text-slime-400' : r === 'no' ? 'bg-blood-500/20 text-red-300' : 'bg-haunt-700 text-bone-100/70'

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      <Card className="lg:col-span-3">
        <SectionTitle emoji="🧟" title="Guest list" sub={`${guests.length} invited · ${guests.filter((g) => g.rsvp === 'yes').length} coming · ${guests.filter((g) => g.rsvp === 'maybe').length} maybe · ${guests.filter((g) => g.rsvp === 'no').length} declined (cowards)`} />
        <div className="space-y-2">
          {guests.map((g) => (
            <div key={g.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-haunt-700 bg-haunt-950 p-3 text-sm">
              <span className="text-2xl">🧟</span>
              <span className="min-w-32 flex-1">
                <b>{g.name}</b>
                <span className="block text-xs text-bone-100/55">
                  {g.costume ? `🎭 ${g.costume}` : '🎭 no costume yet'} {g.diet ? `· 🥬 ${g.diet}` : ''} {g.notes ? `· ${g.notes}` : ''}
                </span>
              </span>
              <button onClick={() => cycleRsvp(g)} className={`rounded-full px-3 py-1 text-xs font-bold ${rsvpBadge(g.rsvp)}`} title="Tap to change RSVP">
                {g.rsvp === 'yes' ? '✅ Coming' : g.rsvp === 'no' ? '❌ Out' : '❓ Maybe'}
              </button>
              <button onClick={() => setGuests(guests.filter((x) => x.id !== g.id))} className="text-red-400 hover:text-red-300" title="Remove guest">✕</button>
            </div>
          ))}
          {guests.length === 0 && <p className="text-sm text-bone-100/60">No guests yet. Even a haunted house needs the living — invite someone.</p>}
        </div>
      </Card>
      <Card className="lg:col-span-2">
        <SectionTitle emoji="📜" title="Invite a soul" sub="Add a guest, set their diet and costume. The menu and budget adapt automatically." />
        <div className="space-y-3">
          <input className={inputCls} placeholder="Name — e.g. Morticia Addams" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addGuest()} />
          <input className={inputCls} placeholder="Diet — Vegetarian / Vegan / Gluten-free" value={diet} onChange={(e) => setDiet(e.target.value)} />
          <input className={inputCls} placeholder="Costume idea (optional)" value={costume} onChange={(e) => setCostume(e.target.value)} list="costume-ideas" />
          <datalist id="costume-ideas">{COSTUMES.map((c) => <option key={c.id} value={c.name} />)}</datalist>
          <Btn className="w-full" onClick={addGuest}>🧟 Invite to the haunt</Btn>
        </div>
        <p className="mt-4 rounded-xl bg-haunt-950 p-3 text-sm text-bone-100/70">
          💡 <b>GhostHost tip:</b> guests with a diet set automatically push vegan / vegetarian / gluten-free dishes to the top of the menu ranking.
        </p>
      </Card>
    </div>
  )
}

function CostumeBrowser({ guests }) {
  const [vibe, setVibe] = useState('all')
  const [groupOnly, setGroupOnly] = useState(false)
  const list = COSTUMES.filter((c) => (vibe === 'all' || c.vibe === vibe) && (!groupOnly || c.group))
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {['all', 'classic', 'cozy', 'mystic', 'elegant', 'gore', 'weird', 'quirky', 'adventure'].map((v) => (
          <button key={v} onClick={() => setVibe(v)} className={`rounded-full px-3 py-1 text-xs font-semibold ${vibe === v ? 'bg-pumpkin-500 text-haunt-950' : 'border border-haunt-700 text-bone-100/70 hover:border-pumpkin-500/60'}`}>{v}</button>
        ))}
        <button onClick={() => setGroupOnly(!groupOnly)} className={`rounded-full px-3 py-1 text-xs font-semibold ${groupOnly ? 'bg-ghost-400 text-haunt-950' : 'border border-haunt-700 text-bone-100/70'}`}>👥 group only</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c) => (
          <div key={c.id} className="rounded-xl border border-haunt-700 bg-haunt-950 p-3 text-sm">
            <span className="text-2xl">{c.emoji}</span> <b>{c.name}</b>
            <span className="block text-xs text-bone-100/55">{c.tip}</span>
            <span className="mt-1 block text-xs text-bone-100/60">{fmtUSD(c.cost)} · {c.group ? '👥 group' : '🧍 solo'} · scare {'💀'.repeat(c.scare)}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-bone-100/50">{list.length} ideas shown · {guests.length} guests on the list</p>
    </div>
  )
}
