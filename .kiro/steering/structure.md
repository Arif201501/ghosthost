# Steering — Structure

```
kiroween-2026/                 # repo root (this is the Devpost repo)
├── .kiro/                     # Kiro specs, steering, hooks, agents — NEVER gitignored
│   ├── specs/ghosthost/       # master spec: requirements.md · design.md · tasks.md
│   ├── specs/{guests,budget,menu,costumes,decor,playlist,night-plan,haunt-score}/
│   │                          # per-feature spec (requirements · design · tasks each)
│   ├── steering/              # product.md · tech.md · structure.md · ghost-persona.md · code-conventions.md
│   ├── hooks/                 # verify-and-guard.json (4 hooks) · README.md
│   └── agents/                # custom agents
├── scripts/                   # smoke-test.mjs · generate-engine-tests.mjs · secret-scan.sh
├── src/
│   ├── App.jsx                # all UI (8 tabs)
│   ├── index.css              # Tailwind v4 theme + haunted animations
│   ├── data/catalog.js        # local knowledge base (no API)
│   └── lib/engine.js          # recommendation engine + demo data
├── public/                    # static assets (favicon)
├── index.html                 # title + Google Fonts
├── package.json               # React 19 + Vite + Tailwind 4
├── README.md                  # project readme (judges read this first)
├── KIRO.md                    # write-up: how Kiro was used
├── DEPLOY.md                  # free-host deploy instructions
└── LICENSE                    # MIT
```

Rules:
- Feature logic goes in `src/lib/engine.js`, data in `src/data/catalog.js`,
  presentation in `src/App.jsx`. Do not mix them.
- Every new feature starts as a requirement in
  `.kiro/specs/ghosthost/requirements.md` before code is written.
- Never put secrets, keys or tokens in the repo. There are none by design.
