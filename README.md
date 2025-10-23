# Heurixa Landing (Vite + React + Tailwind)

A production-ready, pay-on-results landing site for UK SMEs.

## Local Development

```bash
npm install
npm run dev
```

Visit http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## One-click Hosting (Vercel)

1. Create an account at https://vercel.com and install the Vercel CLI (optional).
2. Push this folder to a new GitHub repo.
3. In Vercel, click **New Project** → **Import Git Repo** → select your repo.
4. Framework preset: **Vite**. Build command: `npm run build`, Output dir: `dist`.
5. Click **Deploy**. You’ll get a URL like `https://heurixa.vercel.app`.
6. Add a custom domain (e.g. `heurixa.co.uk`) in **Settings → Domains**.

## One-click Hosting (Netlify)

1. Create an account at https://netlify.com.
2. Drag & drop the `dist` folder to **Sites** (after `npm run build`), or connect your Git repo and let Netlify build it.
3. Set build command: `npm run build`, publish directory: `dist`.
