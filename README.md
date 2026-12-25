# VELIAM

> Knowledge is structured like an institution.

VELIAM is an independent digital university built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Architecture

- **Framework**: Next.js 15 App Router (Vercel-ready)
- **Motion**: Framer Motion with `reducedMotion="user"` accessibility support
- **Brand Assets**:
  - `public/assets/Veliam.mp4` — opening brand film (~2.8s, plays once per session with skip control and `Replay Intro` in the footer)
  - `public/assets/images/Logo_chex.png` — transparent monogram logo (navbar, hero, intro, footer, favicon)
- **Data**: Preserved structured data in `src/data/` (`programmes.ts`, `courses.ts`, `modules.ts`)

## Route Structure

- `/` — Horizontal editorial homepage (Introduction → Featured Programmes → Learning Philosophy)
- `/programmes` — Academic directory
- `/programmes/[programmeSlug]` — Discipline overview & course ledger
- `/programmes/[programmeSlug]/[courseSlug]` — Simplified public course overview (learning objectives, prerequisites, concise module structure, enrollment status)
- `/learn/[programmeSlug]/[courseSlug]` — Protected Learning Workspace architecture with retractable right glass sidebar (`WATCH`, `READ`, `VISUALIZE`)
- `/dashboard` — Planned student dashboard placeholder
- `/login` — Planned Supabase Auth placeholder
- `/about` — Institutional overview

## Future Backend Integration (Supabase)

Auth, enrollment checks, progress tracking, and protected storage are **not active yet**. Environment placeholders live in `.env.example` and `src/lib/supabase/config.ts`.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
