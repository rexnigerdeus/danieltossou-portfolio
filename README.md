# Daniel Tossou — Portfolio

A recruiting-pitch portfolio for **Daniel Tossou**, Product Designer.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and `next-intl`
for path-based i18n (`/en`, `/fr`). Deploys to Vercel.

## Stack

- **Next.js 15** (App Router, RSC) + **TypeScript**
- **Tailwind CSS 3** with a custom design token system (navy + electric blue + amber)
- **next-intl** for path-based, SEO-friendly localization (`/en`, `/fr`)
- **MDX** for case-study content (`@next/mdx`)
- **next/font** (Space Grotesk + Inter), self-hosted on Vercel
- SEO: `metadata` API, `sitemap.ts`, `robots.ts`, OpenGraph, hreflang alternates

## Design system

| Token            | Value     | Usage                          |
| ---------------- | --------- | ------------------------------ |
| Background       | `#0B0F19` | Near-black navy, main bg       |
| Surface          | `#121826` | Cards, sections                |
| Accent (primary) | `#3B6EF5` | Electric blue, CTAs, links     |
| Accent (amber)   | `#E8B65A` | Rare touches, metrics          |
| Text primary     | `#F4F6FB` | Body text                      |
| Text secondary   | `#9AA4B8` | Captions, metadata             |
| Border           | `#1F2937` | Dividers                       |

Fonts: **Space Grotesk** (headings, metrics) · **Inter** (body).

See `portfolio-structure-daniel-tossou.md` for the full brand blueprint.

## Project structure

```
src/
├── app/
│   ├── [locale]/                 # i18n routes (en, fr)
│   │   ├── layout.tsx           # fonts, providers, header/footer, metadata
│   │   ├── globals.css          # design tokens + components
│   │   ├── page.tsx             # Home: hero, proof, work, process, about, CTA
│   │   ├── not-found.tsx
│   │   └── projects/
│   │       ├── page.tsx         # Projects index (with filters)
│   │       └── [slug]/page.tsx  # Case-study template (renders MDX)
│   ├── layout.tsx               # Root layout (metadata base)
│   ├── page.tsx                 # Redirects "/" → "/en"
│   ├── not-found.tsx            # Global 404
│   ├── sitemap.ts               # Dynamic, localized sitemap
│   └── robots.ts
├── components/
│   ├── SiteHeader.tsx           # Nav + LanguageSwitcher
│   ├── SiteFooter.tsx
│   ├── LanguageSwitcher.tsx     # FR/EN client toggle
│   ├── ProjectCard.tsx
│   └── ProjectsFilter.tsx
├── content/projects/            # MDX case studies: <slug>.<locale>.mdx
├── i18n/
│   ├── routing.ts               # locales config
│   ├── request.ts               # next-intl request config
│   └── navigation.ts            # localized Link/useRouter
├── lib/
│   └── projects.ts              # Project metadata registry
└── messages/                    # en.json, fr.json (UI strings)
```

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en)
```

### Build & lint

```bash
npm run build
npm run lint
npm run typecheck
```

## Adding a project case study

1. Add the project to `src/lib/projects.ts` (slug, title, role, type, etc.).
2. Create `src/content/projects/<slug>.en.mdx` and `<slug>.fr.mdx`.
   Follow the 7-section structure in `portfolio-structure-daniel-tossou.md`
   (Context → Problem → Approach → Process → Decisions → Result → Takeaway).
3. Add a cover image under `public/projects/<slug>/cover.svg` (or `.png`).
4. The page is auto-generated at `/en/projects/<slug>` and `/fr/projects/<slug>`,
   and appears in the sitemap.

## Content language

- UI strings: `messages/en.json`, `messages/fr.json`
- Case-study content: per-locale MDX in `src/content/projects/`

## TODO

- [ ] Replace placeholder `public/hero-portrait.svg` with your real portrait as
      `public/hero-portrait.jpg` (then update `src` in `src/app/[locale]/page.tsx`)
- [ ] Replace placeholder cover SVGs with real project mockups
- [ ] Replace placeholder `public/resume.pdf` with the real résumé
- [ ] Wire `ProjectsFilter` to actually filter the list (client-side)
- [ ] Fill in the three case studies (`insight-hq`, `dozzo`, `hygie-haccp`)
- [ ] Update `metadataBase` / `baseUrl` once the final domain is known
      (currently `https://danieltossou-portfolio.vercel.app`)

## Deploy to Vercel

This project is Vercel-ready. Push to a Git repo and import it in Vercel —
no extra config needed. `next-intl` middleware handles locale routing.