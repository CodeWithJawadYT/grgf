# JawyXDevs — Portfolio Website

A production-ready, React + TypeScript + Tailwind CSS build of the JawyXDevs
portfolio site, with a cinematic Three.js hero (starfield, drifting nebula,
parallax ridges, scroll-driven camera) and GSAP entrance animation.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Three.js (custom WebGL hero, with `postprocessing`/bloom)
- GSAP + ScrollTrigger
- lucide-react icons
- shadcn-style project structure (`src/components/ui`, `cn()` helper in `src/lib/utils.ts`)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build   # type-checks with tsc -b, then builds to /dist
npm run preview # serve the production build locally
```

## Project structure

```
src/
  assets/            logo + static images
  components/
    ui/              small reusable primitives (Reveal on-scroll wrapper)
    sections/        page sections (Navbar, HeroSection, About, Services,
                      Work, Pricing, WhyUs, Faq, Contact, Footer)
  data/content.ts     all copy: services, work, pricing, FAQ, nav
  lib/utils.ts         cn() class-merging helper
  App.tsx              composes all sections
  index.css            Tailwind v4 theme tokens (brand palette + fonts)
```

## Design tokens

Defined in `src/index.css` under `@theme`:

- `--color-void` #07070a — page background
- `--color-panel` / `--color-panel-2` — alternating section backgrounds
- `--color-chrome-1/2/3` — silver/chrome text scale
- `--color-blue` / `--color-blue-2` — electric-blue accent
- Display type: **Space Grotesk**, body type: **Inter**

## Notes

- The contact form is front-end only. Wire it to a form backend
  (Formspree, Resend, a serverless function, etc.) to receive submissions.
- The hero gracefully hides its canvas if WebGL isn't available, and
  respects `prefers-reduced-motion` (skips mouse parallax, cuts particle
  count and bloom on mobile).
- Selected Work links point to the real client sites provided in the brief.
