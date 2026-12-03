# DESIGN.md: Tawatchai Portfolio

Audience: HR and hiring managers scanning a candidate for Retail Training, Product Training, or L&D roles.
Goal: credible, clear, scannable in under 2 minutes. Evidence first, decoration last.
Direction: calm, editorial, premium-retail. Not a fashion or beauty-brand look.

Existing brand values are kept (from `tailwind.config.ts`). Source of truth for code: CSS variables in `globals.css`, mapped to Tailwind names. Pages use token names, never raw hex.

## 1. Color

| Token | Light | Dark | Role |
|---|---|---|---|
| `ivory` | #FAF8F5 | - | Page background (light) |
| `ivory-soft` | #F3EFEA | #161616 | Alternate section, cards |
| `ink` | #121212 | #F3EFEA | Headings, body text |
| `ink-deep` | #0D0D0D | #0D0D0D | Page background (dark) |
| `stone` | #6A6662 | #A6A099 | Secondary text, captions, metadata (light: 5.3:1 on ivory) |
| `stone-light` | #A6A099 | - | Decorative only. Never for text (2.5:1 on ivory) |
| `hairline` | #E8E2D9 | #2A2A2A | Borders, dividers |
| `teal` | #005F60 | #5FB3B4 | Primary: buttons, links, focus ring, active nav |
| `teal-hover` | #0A7273 | #7CC4C5 | Hover state of primary |
| `teal-wash` | rgba(0,95,96,.08) | rgba(95,179,180,.12) | Tag backgrounds, selected states |
| `success` | #2E6B3F | #7BC08F | Status: completed, published |
| `warning` | #8A5A00 | #E0B25A | Status: in progress |
| `error` | #9B2C2C | #E88A8A | Form errors |

Rules:
- Teal is the only accent. Use it on at most one primary action per view.
- Text contrast: body 4.5:1 minimum; large text (24px+) 3:1 minimum.
- Dark mode is a full token swap, not an inverted image. Photos get a 10% dark overlay.

## 2. Typography

Families:
- `serif` (headings, pull quotes, project titles): Iowan Old Style, Baskerville, Georgia.
- `sans` (body, UI, labels): Avenir Next, Segoe UI, system-ui.
- `mono` (numbers in data tables only): SF Mono, Consolas.
- **Thai (required):** add Noto Serif Thai (headings) and Noto Sans Thai (body) via `next/font/google`. Avenir and Iowan have no Thai glyphs, so Thai text falls back to whatever the device has, which looks inconsistent.

Scale (desktop / mobile):

| Token | Size / Line height | Use |
|---|---|---|
| `display` | 64 / 68 (mobile 40 / 44) | Hero name and title, serif |
| `h1` | 48 / 52 (32 / 38) | Page titles, serif |
| `h2` | 32 / 38 (26 / 32) | Section titles, serif |
| `h3` | 22 / 30 (20 / 28) | Project and card titles, serif |
| `lead` | 20 / 32 | Intro paragraphs, sans |
| `body` | 16 / 26 | Default text, sans |
| `small` | 14 / 22 | Captions, tags, metadata |
| `label` | 12 / 16, uppercase, tracking 0.25em | Eyebrow labels (use sparingly) |

Weights in use: 400 (body), 500 (buttons, labels), 600 (rare, h3 in sans only).
Measure: body text max 68ch. Thai body at 16px minimum; do not go below 14px.

## 3. Spacing

Base unit 8px. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section padding: 96px desktop, 64px mobile.
- Content width: 1200px max. Reading width: 680px.
- Gutter: 24px mobile, 32px desktop.
- Card padding: 24px. Component gap: 16px. Label to content: 8px.

## 4. Shape and depth

Radius scale:
- `none` 0: photos, full-bleed images (editorial feel)
- `sm` 2px: inputs, buttons
- `md` 4px: cards
- `full` 999px: tags only

Depth: no shadows at rest. Use hairline borders for separation.
One elevation for floating UI (menus, mobile nav):
`0 1px 2px rgba(18,18,18,.06), 0 12px 32px rgba(18,18,18,.08)` (dark: `0 12px 32px rgba(0,0,0,.5)`).

## 5. Components

**Buttons**
- Primary: bg `teal`, text `ivory` (dark: bg `teal`-dark value #5FB3B4, text `ink-deep`). Height 48px, padding 0 24px, weight 500.
  - Hover: bg `teal-hover`. Focus: 2px `teal` outline, offset 3px. Disabled: 40% opacity, no pointer.
- Secondary: 1px `ink` border, text `ink`. Hover: bg `ivory-soft`.
- Quiet (text link with arrow): `teal` text, underline sweep on hover (existing `.link-sweep`).

**Links**: `teal` color, underline on hover. Inline body links always underlined.

**Inputs** (contact form): height 48px, 1px `hairline` border, bg `ivory`. Focus: border `teal` + 2px outline. Error: border `error` + text message below in `small`. Labels always visible (no placeholder-only labels).

**Cards** (project card): bg `ivory-soft`, 1px `hairline` border, `md` radius, 24px padding. Hover: border `stone-light`. No lift shadow.
- Structure: cover image (4:3, `none` radius) → label (role/type) → `h3` title → one-line result → tags.

**Tags**: `small` text, `teal-wash` bg, `teal` text, `full` radius, 4px 12px padding.

**Navigation**: header 72px, sticky, ivory bg with hairline bottom border. Links `sans` 15px. Active link: `teal` + 1px underline. Mobile: full-screen sheet, 48px tap targets.

**Footer**: `ivory-soft` bg, 3 columns desktop / stacked mobile. Include email, LinkedIn, location (Bangkok), language switch (TH / EN).

**Case-study metric block** (for STAR and other results): number in `h2` serif, one-line label in `small` `stone`. Only numbers you can source (see Section 7).

**Language switch**: visible in header, text labels `ไทย` / `EN`. Never flags.

**Icons**: lucide-react, 20px, stroke 1.5, `ink` or `stone`. No emoji as icons.

**Imagery**: real work photos (boutique, training sessions, product knowledge) with `none` radius. Stock-style or AI-looking imagery is not allowed. Each project cover uses the same 4:3 crop.

Avoid: gradient text, glassmorphism, purple gradients, three identical centered feature cards, centered-everything layouts.

## 6. Layout patterns

- Home: hero (left-aligned name, role, 1-line value statement, 2 CTAs) → quick scan (role, years, specialties, languages) → featured case (STAR) → competencies → selected projects grid (2 columns) → contact.
- Projects page: filter by type (Training / Sales / Process), grid, each card links to a case page.
- Case page: Context → Problem → Action → Result → What I'd do next. Result section first image-free, numbers and sources visible.

## 7. Content rules that affect design

- Each result number needs a source line ("Source: store report, Q3 2025"). If no source exists, show it as a qualitative result, not a number.
- Years of experience: pick one figure and use it everywhere. Profile memory says 14+ (2012–2026); site currently says 15+. Decide before launch.
- Thai first, English second. Same layout; the language switch changes text only.

## 8. Dark mode checklist

- All text tokens pass 4.5:1 on `ink-deep`.
- Teal primary uses the dark value (#5FB3B4), not #005F60 (about 2.6:1 on black).
- Images get a 10% dark overlay. Hairlines use #2A2A2A.
- Focus ring stays visible (teal dark value).

## 9. Accessibility floor

- Focus ring on every interactive element.
- Tap targets 44px minimum.
- Motion: respect `prefers-reduced-motion` (ribbon and reveal animations off).
- Alt text on all project images; Thai and English alt both provided.
