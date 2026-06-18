# Portfolio Website

A fast, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**, configured for static export and deployment to **Cloudflare Pages**.

## Features

- Single-page layout: Hero, About, Skills, Projects, Experience, Contact
- Automatic light/dark theme (follows the system preference)
- Smooth scroll, animated gradient headline, and reveal-on-scroll animations
- Fully responsive with a mobile nav
- Accessible and `prefers-reduced-motion` aware
- SEO/OpenGraph metadata out of the box
- Static export → deploys anywhere, optimized for Cloudflare Pages

## Customize

All content lives in one file — edit it and the whole site updates:

```
src/content/portfolio.ts
```

Update Nischal Phuyal, role, tagline, socials, skills, projects, and experience there.
Theme colors are defined as CSS variables at the top of `src/app/globals.css`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # outputs a static site to ./out
```

## Deploy to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push this repo to GitHub/GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Set the build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Deploy. Every push to the main branch redeploys automatically.

### Option B — Direct upload with Wrangler

```bash
npm run deploy   # builds, then runs: wrangler pages deploy ./out
```

You'll be prompted to log in to Cloudflare the first time (`wrangler login`).

To preview the production build locally on the Cloudflare runtime:

```bash
npm run preview
```

## Notes

- This project uses `output: "export"` (see `next.config.ts`), so it produces a
  fully static site — no server runtime needed. If you later add server-side
  features (API routes, SSR), switch to the
  [`@opennextjs/cloudflare`](https://github.com/opennextjs/opennextjs-cloudflare)
  adapter instead.
- `next/image` optimization is disabled (`images.unoptimized`) because static
  export has no image server. Drop images into `public/` and reference them by path.
