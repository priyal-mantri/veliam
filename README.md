# VELIAM

> "Veliam was not only a website but also your very own university."

VELIAM is an immersive educational platform built with React, TypeScript, Vite, Tailwind CSS, GSAP (ScrollTrigger), React Router, and Lucide React.

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Architecture

- `public/assets/Veliam.mp4` — Opening logo film (plays once per session, respects `prefers-reduced-motion`, includes an accessible `Skip Intro` button and `Replay Introduction` control).
- `src/data/` — Structured data for programmes (`programmes.ts`), courses (`courses.ts`), and expandable modules (`modules.ts`).
- `src/components/` — Reusable layout, navigation, animation, media, card, programme, and course (`WATCH` / `READ` / `VISUALIZE`) components.
- `src/pages/` — Dynamic routes for `/`, `/programmes`, `/programmes/:programmeSlug`, `/programmes/:programmeSlug/:courseSlug`, `/about`, and `/contact`.

## Design Palette

- Primary background: `#08080A` (Obsidian Black)
- Primary text: `#FFFFFF` (White)
- Accent: `#C6B16F` (Antique Gold)
- Secondary background: `#21172F` (Deep Purple)
- Secondary text: `#AAA6B0` (Muted Grey)
