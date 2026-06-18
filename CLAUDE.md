# CLAUDE.md

Guidance for Claude Code (and future sessions) working in this repository.

## What this is

A **retro, gamified developer portfolio** — a single-page Next.js site styled as
an 8-bit arcade game. Visitors "play" by scrolling: they gain XP, level up,
rack up score, and unlock achievements. Built as a **static export** for
Cloudflare Pages.

## Tech stack

- **Next.js 16** (App Router, Turbopack) with `output: "export"` — fully static, no server.
- **React 19**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`; theme tokens live in `@theme inline` inside `globals.css`).
- **TypeScript** (strict).
- **Wrangler** for Cloudflare Pages deploy.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build → static site in ./out
npm run preview  # build + serve via wrangler pages dev
npm run deploy   # build + wrangler pages deploy ./out
```

After meaningful changes, run `npm run build` to confirm the static export still
compiles (TypeScript + prerender). This is the cheapest full check.

## Architecture

All site content is data-driven from **`src/content/portfolio.ts`** — edit that
file to personalize (name, role, skills, quests/projects, experience,
achievements). Components render whatever is in there; avoid hardcoding copy in
components.

### Game state

`src/components/game/GameProvider.tsx` is a React context (`useGame()`) wrapping
the whole app (mounted in `src/app/layout.tsx`). It owns:

- **XP** (driven by scroll progress) → derived **level** + level-progress bar.
- **Score** (awarded by achievements + interactions).
- **Achievements** (`Set` of unlocked ids; `unlock(id)` is idempotent and fires a toast + sound).
- **Sound** — tiny Web Audio square-wave blips, **off by default**, enabled via the HUD toggle (must be created inside a user gesture).
- **Konami code** (↑↑↓↓←→←→ B A) → toggles a `cheat-mode` rainbow hue filter and unlocks the "Cheat Code" achievement.

Achievement ids are defined in `portfolio.ts` and referenced by string in
components (e.g. `<Level unlockId="quest-giver">`, `unlock("talent-scout")`).
Keep these in sync.

### Components (`src/components/game/`)

- **HUD** — fixed top status bar: level, XP bar, score, nav warps, sound toggle.
- **Hero** — full-screen "PRESS START" arcade start screen.
- **Level** — section shell ("WORLD 0X"); optionally unlocks an achievement when scrolled into view (IntersectionObserver).
- **StatBar** — RPG stat bar that animates to its level on scroll-in.
- **QuestCard** — a project rendered as a quest with difficulty + XP reward.
- **Achievements** — trophy cabinet reflecting unlock state.
- **Reveal** (`src/components/Reveal.tsx`) — generic fade-up-on-scroll wrapper.

Most game components are Client Components (`"use client"`) because they use
hooks/observers. `page.tsx` is also a client component since it consumes
`useGame()`. This is fine under static export (everything prerenders).

## Styling conventions

- **Fonts**: `Press Start 2P` (`.font-pixel`, used for headings/HUD/buttons) and
  `VT323` (body), loaded via `next/font/google` in `layout.tsx`.
- **Theme tokens**: CSS variables in `:root` in `globals.css`, exposed to Tailwind
  via `@theme inline`. Palette: phosphor green (`--accent`), magenta
  (`--accent-2`), cyan (`--accent-3`), coin yellow (`--accent-4`).
- Reusable classes in `globals.css`: `.panel` / `.panel-glow` (pixel cards),
  `.pixel-btn`, `.bar-track` / `.bar-fill`, `.neon`, `.glitch`, `.blink`, `.bob`.
- **CRT effect**: global scanline overlay via `body::after`.
- Animations use stepped easing (`steps(...)`) to feel pixelated.
- **Always respect `prefers-reduced-motion`** — there is a block at the bottom of
  `globals.css` that disables the heavy animations; extend it when adding new ones.

## Conventions / gotchas

- Static export: **no server-side code, no API routes, no dynamic params**, and
  `next/image` is `unoptimized`.
- `trailingSlash: true` — internal links resolve to directory-style routes.
- The footer year is intentionally static (`2026`) for deterministic output.
- When adding a new section: add its data to `portfolio.ts`, render it inside a
  `<Level>`, and (optionally) wire a new achievement id end-to-end.

## Git

- Commit messages should **not** include a Claude/AI co-author trailer.
