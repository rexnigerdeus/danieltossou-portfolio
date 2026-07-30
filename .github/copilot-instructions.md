# Workspace-specific instructions for Copilot

## Project

Daniel Tossou's portfolio — a recruiting-pitch website for a Product Designer.
Next.js 15 (App Router) + TypeScript + Tailwind CSS + next-intl, deploying to Vercel.

## Architecture rules

- Main language is English; French is a full translation via path-based i18n
  (`/en`, `/fr`). All UI strings live in `messages/en.json` and `messages/fr.json`.
  Never hard-code user-facing copy in components — use `useTranslations`.
- Case-study content is MDX, one file per project per locale:
  `src/content/projects/<slug>.<locale>.mdx`.
- Project metadata lives in `src/lib/projects.ts` (single source of truth).
- Use the localized `Link`/`useRouter` from `src/i18n/navigation.ts`, never
  `next/link`/`next/navigation` directly for internal locale-aware links.
- Fonts are self-hosted via `next/font` (Space Grotesk + Inter) and exposed as
  CSS variables (`--font-space-grotesk`, `--font-inter`).

## Design system

- Background `#0B0F19`, surface `#121826`, accent blue `#3B6EF5`,
  accent amber `#E8B65A`, text `#F4F6FB` / `#9AA4B8`, border `#1F2937`.
- Tailwind tokens are defined in `tailwind.config.ts` (`bg-primary`,
  `bg-secondary`, `accent-blue`, `accent-amber`, `text-primary`, etc.).
- Reusable component classes live in `globals.css` under `@layer components`
  (`.btn-primary`, `.card`, `.heading-xl`, `.metric`, `.section`, ...).
- Amber is rare: max 2–3 uses per screen.

## Tone

- Direct, confident, result-oriented. Never "I hope to" — always "I design".
- Every claim must be defensible in an interview. No empty jargon.

## Commands

- `npm run dev` — dev server (redirects to `/en`)
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`

## SEO

- `metadataBase` and sitemap `baseUrl` are `https://danieltossou.com` — update
  once the final domain is confirmed.
- Sitemap and robots are generated dynamically in `src/app/sitemap.ts` and
  `src/app/robots.ts`. Add a project in `src/lib/projects.ts` and it appears.