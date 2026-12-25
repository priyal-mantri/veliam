# VELIAM

> Knowledge is structured like an institution.

VELIAM is an independent digital university built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Brand Assets

- `public/assets/Veliam.mp4` — Opening brand introduction video (~2.8s)
- `public/assets/images/Logo_chex.png` — Supplied transparent monogram logo (navbar, intro, footer, favicon)

## Pages

- `/` — Minimal bottom-left hero + vertical scroll into the Featured Programmes 3D ribbon showcase
- `/programmes` — Academic programme directory
- `/programmes/[programmeSlug]` — Programme overview & courses included
- `/programmes/[programmeSlug]/[courseSlug]` — Course overview, expandable module syllabus, and Watch / Read / Visualize learning interface
- `/about` — Institutional overview

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
