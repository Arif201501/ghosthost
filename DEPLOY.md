# Deploying GhostHost (free hosts)

The app is a static Vite build (`dist/`). Any static host works.
Pick one — all free, no backend needed.

## Option A — Vercel (recommended, fastest)

```bash
npm i -g vercel   # or: npx vercel
vercel            # follow the prompts (link a project, accept defaults)
vercel --prod     # → https://ghosthost-….vercel.app
```

> ⚠️ `vercel login` opens a browser OAuth flow. That step needs a human
> with a browser — it was **not** done from this headless build VM.
> Once logged in, deploys are one command.

## Option B — Netlify

```bash
npm i -g netlify-cli
netlify login     # browser OAuth — needs a human
netlify deploy --prod --dir=dist
```

Or drag-and-drop the `dist/` folder onto <https://app.netlify.com/drop>
(no CLI needed).

## Option C — GitHub Pages (no extra account)

```bash
npm run build
# push the repo to GitHub, then:
# Settings → Pages → Build and deployment → GitHub Actions → Static HTML
# …or serve dist/ via the `gh-pages` branch:
npx gh-pages -d dist
```

## Verify after deploy

1. Open the URL in a private window — the demo party must load with
   Haunt Score **100/100** and budget **$235 / $250**.
2. Click every tab (Dashboard → Night Plan). No tab may be blank.
3. Change the spook level — costume/menu/playlist rankings must change.
4. Reload — the party must persist (localStorage).

## Local run (no deploy needed)

```bash
npm install
npm run dev      # http://localhost:5173
npm run preview  # serves the production build on http://localhost:4173
```
