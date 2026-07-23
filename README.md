# Sheikha Abdullah Almamari — Portfolio

An immersive, scroll-driven portfolio built with Next.js (App Router), Tailwind CSS v4, GSAP + ScrollTrigger, Lenis smooth scroll, and Framer Motion.

The hero is a pinned, scroll-scrubbed "walkthrough": a camera push into a dense jungle path, a crossfade into a sunlit clearing with drifting light-speck particles, then the headline and CTAs settle in. It respects `prefers-reduced-motion` and scales down the effect on small screens.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/` — root layout, global styles, page composition.
- `components/` — `ForestHero` (the cinematic hero), `SmoothScroll` (Lenis ↔ GSAP ScrollTrigger sync), section components (`AboutSection`, `SkillsMatrix`, `ExperienceTimeline`, `CertificationsShowcase`, `ContactSection`), and small building blocks (`RevealOnScroll`, `TiltCard`, `ParticleField`, `ForegroundLeaves`, `icons`).
- `lib/data.ts` — all portfolio content (profile, skills, experience, certifications) in one typed file — edit this to update copy.
- `public/images/bg-jungle-path.jpg` / `bg-sunlit-clearing.jpg` — the two hero background images.

## Replacing the hero images

`public/images/bg-jungle-path.jpg` and `bg-sunlit-clearing.jpg` currently ship as procedurally generated placeholders (see `scripts/generate-placeholders.mjs`). Drop in real photography at the same filenames and dimensions (roughly 2400×1600, landscape) to replace them — no code changes needed. To regenerate the placeholders instead:

```bash
npm install --no-save sharp
node scripts/generate-placeholders.mjs
```

## Scripts

- `npm run dev` — start the dev server.
- `npm run build` — production build.
- `npm run lint` — ESLint.
