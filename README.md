# Tawatchai — Luxury Retail & Learning Development Portfolio

A luxury-editorial portfolio for a retail professional (15+ years high-end retail, 10 years
CHANEL) transitioning into Retail Training and Learning & Development. Built with mock data
only — no CMS or database is connected yet.

## 1. Project folder structure

```
.
├── DESIGN.md                 # design system rules
├── .github/workflows/ci.yml  # lint, TypeScript, tests, build
├── next.config.mjs, tailwind.config.ts, postcss.config.mjs, eslint.config.mjs, tsconfig.json
├── public/                   # images and downloadable files
└── src/
    ├── app/                  # routes: / about contact hr insights/ld-career-roadmap planner
    │   │                     #         practice projects projects/[slug] toolkit
    │   ├── layout.tsx        # metadata, language provider, smooth scroll, header and footer
    │   ├── globals.css       # design tokens, font stacks, motion CSS
    │   └── fonts/            # IBM Plex Sans Thai (Thai subset) and its licence
    ├── components/
    │   ├── layout/           # header, footer, language switch, smooth-scroll (lenis), reveal (motion)
    │   ├── hero/
    │   ├── sections/         # page sections
    │   ├── project-card/
    │   ├── project-grid/     # filtering + search + empty state
    │   └── ui/               # buttons, badges, headings, bottom sheet
    ├── data/                 # English content (separate from UI)
    ├── i18n/                 # Thai translations and interface labels
    ├── lib/                  # queries, utils and tests
    │   └── i18n/             # language store, provider and Thai overlay logic
    └── types/
```

## 2. Technology stack

- Next.js 15 (App Router, static generation) · TypeScript (strict) · Tailwind CSS
- framer-motion (reveals, parallax, micro-interactions) · lenis (momentum scrolling)
- lucide-react (icons)
- Fonts: system font stacks for English (serif, sans, mono in `globals.css`);
  IBM Plex Sans Thai, self-hosted with `next/font/local`, for Thai
- Mock data only — Notion CMS / Supabase deliberately not connected. No secrets in client code.

## 3. Pages

- `/` — hero, professional highlights, marquee, featured projects, competencies bento, contact CTA
- `/about` — summary, career journey, employment history, responsibilities, skills, education
- `/projects` — featured case study, category filtering, search, responsive grid, empty state
- `/projects/[slug]` — case study (context, objective, role, approach, outcomes, skills, related)
- `/contact` — placeholder email/LinkedIn cards, CTA

## 4. Features

- Kinetic hero: masked line-by-line reveal, subtle parallax, status pill
- Lenis smooth scrolling, grain overlay, slow editorial ribbon marquee
- Project filtering with counts, search, animated grid, proper empty state
- Project records typed per the brief; only `publicationStatus === "Published"` renders
  (Draft / Needs Review / Private records are included as test data and correctly 404)
- Project types clearly labelled: Historical Experience · Portfolio Demonstration ·
  Proposed Framework — each detail page carries an explanatory credibility note
- SEO: per-page metadata, Open Graph, sitemap.xml, robots.txt; semantic HTML, alt text,
  skip link, keyboard-visible focus, reduced-motion support
- Mobile-first responsive at 390 / 768 / 1440+

## 5. Known limitations

- Contact email, LinkedIn, location, some role titles and all dates are **placeholders**,
  marked in `[brackets]` and with Placeholder chips, awaiting final verification
- No invented metrics: outcomes are qualitative by design
- Imagery is AI-generated editorial placeholder art
- Notion CMS integration is not wired yet; swapping `src/data/*` for CMS calls requires no UI changes

## 6. Run

```bash
cd tawatchai-portfolio
yarn install
yarn dev        # http://localhost:3000
yarn build && yarn start   # production
```

Deploy on Vercel: import the repo, framework auto-detected, no env vars required
(optionally set `NEXT_PUBLIC_SITE_URL` to the production URL for absolute OG/sitemap URLs).
