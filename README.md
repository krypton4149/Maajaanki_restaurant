# Maa Jaanki Restaurant

Marketing site for **Maa Jaanki** — heritage dining, menu, gallery, reservations (WhatsApp), and contact. Built with [Next.js](https://nextjs.org/) App Router.

**Repository:** [github.com/krypton4149/Maajaanki_restaurant](https://github.com/krypton4149/Maajaanki_restaurant)

## Tech stack

- **Next.js** 16 (App Router, static pages where applicable)
- **React** 19
- **TypeScript**
- **Tailwind CSS** v4 (`@import "tailwindcss"` + `@theme` in `app/globals.css`)
- **next/image** for optimized images from `public/images/`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run production server locally
npm run lint    # ESLint
```

## Project structure

| Path | Purpose |
|------|--------|
| `app/` | Routes: home, menu, heritage, the-thali, gallery, contact, reservations, legal pages |
| `components/` | UI sections (header, footer, menu, heritage, contact, reservations, gallery) |
| `public/images/` | **Source assets** for the site (PNGs/SVGs). Served as static files at `/images/...` |

Favicon: `app/icon.svg` (branded mark).

## Images on production (Vercel)

All imagery lives under **`public/images/`** and is referenced in code as **`/images/filename.png`**. That folder is committed to Git so Vercel receives the same files on every deploy — no separate “upload images” step is required as long as you deploy from this repo.

Tips for sharp, fast images:

1. **Deploy from GitHub** — Vercel clones the repo including `public/images/`.
2. **`next/image`** — Already used across the app; Vercel’s image optimization applies in production.
3. **Large PNGs** — Current assets are a few MB each (fine for Git and Vercel). If you add much larger files, consider compressing or switching to WebP/AVIF for faster loads.

## Deploy on Vercel

1. Push this repository to GitHub (see below).
2. In [Vercel](https://vercel.com/new), **Import** the GitHub project `krypton4149/Maajaanki_restaurant`.
3. Framework preset: **Next.js** (auto-detected). Build: `npm run build`, output: default (`.next`).
4. Install command: `npm install`. No extra env vars required for a static marketing build unless you add analytics or APIs later.
5. Deploy — production URL will serve all routes and **`/images/*`** from `public/`.

## Push to GitHub

From the project root (after [GitHub authentication](https://docs.github.com/en/get-started/getting-started-with-git/caching-your-github-credentials-in-git)):

```bash
git remote add origin https://github.com/krypton4149/Maajaanki_restaurant.git
git branch -M main
git push -u origin main
```

If the remote already exists, use `git remote set-url origin https://github.com/krypton4149/Maajaanki_restaurant.git` instead.

---

© Maa Jaanki. Site content and branding belong to the restaurant.
