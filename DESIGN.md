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
| `ink` | #121212 | #F3EFEA | Headings, body text, primary button |
| `ink-soft` | #2A2A2A | - | Primary button hover, unselected filter text |
| `ink-deep` | #0D0D0D | #0D0D0D | Page background (dark) |
| `stone` | #6A6662 | #A6A099 | Secondary text, captions, metadata (light: 5.3:1 on ivory) |
| `stone-light` | #A6A099 | - | Text on `ink-deep` bands only. On light backgrounds: decoration, never text (2.5:1 on ivory) |
| `hairline` | #E8E2D9 | #2A2A2A | Borders, dividers |
| `teal` | #005F60 | #5FB3B4 | Accent: links, selected states, focus ring, active nav |
| `teal-light` | - | #5FB3B4 | Teal text on `ink-deep` bands (contact band, footer, next case study) |
| `teal-hover` | #0A7273 | #7CC4C5 | Hover state of teal fills |
| `teal-wash` | rgba(0,95,96,.08) | rgba(95,179,180,.12) | Tag backgrounds, selected states |
| `success` | #2E6B3F | #7BC08F | Status: completed, published |
| `warning` | #8A5A00 | #E0B25A | Status: in progress; gold-toned text on light backgrounds (`gold` is for lines and shapes only) |
| `error` | #9B2C2C | #E88A8A | Form errors |

Rules:
- Teal is the only accent. It marks links, selected states and focus. Primary buttons are `ink`, not teal
  (UI-SYSTEM-01, approved by Tong 2026-12-24).
- Text contrast: body 4.5:1 minimum; large text (24px+) 3:1 minimum.
- Dark mode is a full token swap, not an inverted image. Photos get a 10% dark overlay.

## 2. Typography

Families:
- `serif` (headings, pull quotes, project titles): Iowan Old Style, Baskerville, Georgia.
- `sans` (body, UI, labels): Avenir Next, Segoe UI, system-ui.
- `mono` (numbers in data tables only): SF Mono, Consolas.
- `thai`: IBM Plex Sans Thai 400/500, self-hosted (woff2 in the repo, SIL OFL), limited to Thai
  characters with unicode-range, used only in Thai mode. English typography is unchanged.
  System Thai fonts stay as fallback. No font is loaded from a third-party network.
- **Language:** English (default) and Thai, chosen with one global `EN | TH` switch. Switching keeps
  the same URL and page state. The choice is saved in the browser. There are no language URLs.
  English mode looks exactly as before the switch was added. PDFs and the CV are English only;
  in Thai mode their buttons say "(ภาษาอังกฤษ)". Page titles and social previews are English.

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

Thai mode: no letter-spacing and no uppercase on Thai; headings line-height ≥ 1.35, body ≥ 1.7;
Thai labels never below 13px. `<html lang>` always matches the language on screen; English inside
Thai mode has `lang="en"`, Thai inside English mode has `lang="th"`.

Weights in use: 400 (body), 500 (buttons, labels), 600 (rare, h3 in sans only).
Measure: body text max 68ch. Body at 16px minimum; do not go below 14px.

## 3. Spacing

Base unit 8px. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section padding: 96px desktop, 64px mobile.
- Content width: 1200px max. Reading width: 680px.
- Gutter: 24px mobile, 32px desktop.
- Card padding: 24px. Component gap: 16px. Label to content: 8px.

## 4. Shape and depth

Radius scale:
- `none` 0: photos, full-bleed images (editorial feel)
- `rounded-control` 2px: inputs, buttons, filters, type badges
- `md` 4px: cards
- `full` 999px: tags and validation badges only

Depth: no shadows at rest. Use hairline borders for separation.
One elevation for floating UI (menus, mobile nav):
`0 1px 2px rgba(18,18,18,.06), 0 12px 32px rgba(18,18,18,.08)` (dark: `0 12px 32px rgba(0,0,0,.5)`).

## 5. Components

**Buttons** (`ui/button.tsx`; UI-SYSTEM-01, 2026-12-24)
- Use a link (`ArrowButton`, or `buttonClasses` on `<a>`/`<Link>`) to go somewhere or open a file. Use `Button` for an action on the page.
- All: `sans` 14px, weight 500, sentence case, no letter-spacing. Height 48px (`min-h-control`) or 44px in tight rows
  (`min-h-control-sm`). Padding 0 24px (16px at 44px). 1px border, 2px radius, icon 16px, 200ms (`duration-control`).
- Primary: bg `ink`, text `ivory`. Hover: bg `ink-soft`. One per group.
- Secondary: transparent, 1px `ink` border, text `ink`. Hover: 5% `ink` tint.
- Tertiary: `teal` text, underline on hover.
- On dark bands (`ink-deep`): `inverse` (bg `ivory`, text `ink`) and `inverse-secondary` (40% `ivory` border), because an ink button is invisible there.
- Icon button (`IconButton`): 44×44, 1px `hairline` border, icon 18px, `label` is required.
- States: focus 2px `teal` outline, offset 3px. Disabled 40% opacity. Toggle (`pressed`) `teal` border and text on `teal-wash`.
  Loading shows a spinner, sets `aria-busy`, ignores clicks and keeps focus.
- Pages not yet moved to these buttons: Planner, Roadmap, 404, case stepper, toolkit previews (later phases).

**Filters** (`ui/segmented-control.tsx`): one choice from a set, built on native radio inputs. 44px high, 14px, wraps to new
lines, never scrolls sideways. Selected: bg `teal`, text `ivory`. Other: `hairline` border, `ink-soft` text.
Arrow keys move the choice; Tab enters and leaves the group once.

**Links**: `teal` color, underline on hover. Inline body links always underlined.

**Inputs** (contact form): height 48px, 1px `hairline` border, bg `ivory`. Focus: border `teal` + 2px outline. Error: border `error` + text message below in `small`. Labels always visible (no placeholder-only labels).

**Cards** (`project-card.tsx`): no fill and no shadow; the cover has a 1px `hairline` border.
- `featured`: large cover beside the text, optional `highlight` (intro, metrics, what changed).
- `standard`: cover (16:10) → category + type badge → `h3` title → summary → "View case study".
- `compact`: the same without the cover, for short lists.
- `row`: cover (16:10) beside the text, stacked below 640px. `lead` gives one item a wider cover and a larger title.
  Used on Home; the article card shares the same row layout.
- Metrics are optional and never shown on a `Proposed Framework`.

**Status badges** (`ui/tag.tsx`): two separate badges, never merged.
- `TypeBadge` (where the work comes from): square, 12px, sentence case. Historical Experience = `ink` line, round dot.
  Portfolio Demonstration = `stone` line, square dot. Proposed Framework = dashed `teal` line, hollow dot.
- `ValidationBadge` (how far it was reviewed): pill on `teal-wash`. Only when there is a record of the review.
- Meaning is carried by text, line and dot shape, not by colour alone.

**Tags**: `small` text, `teal-wash` bg, `teal` text, `full` radius, 4px 12px padding.

**Navigation**: header 72px, sticky, ivory bg with hairline bottom border. Links `sans` 15px. Active link: `teal` + 1px underline. Mobile: full-screen sheet, 48px tap targets.

Language switch: `EN | TH`, mono 12px, current = ink + 1px underline, other = stone, no teal.
Desktop: rightmost nav control, after a hairline divider. Mobile: in the header bar left of the
menu button, visible with the menu open or closed. 44px targets, `aria-pressed`.
If the desktop nav overflows at `lg`, the nav gap may drop from 32px to 24px at `lg` only.
Thai nav: ผลงาน · ชุดเครื่องมือ · ทดลองฝึก · เกี่ยวกับฉัน · ติดต่อ · สำหรับ HR · 30 วิ

**Footer**: `ivory-soft` bg, 3 columns desktop / stacked mobile. Include email, LinkedIn, location (Bangkok).

**Metric block** (`ui/metric.tsx`, inside a `<dl>`): number in serif 24px (`lg`: 36–48px), label in `small` `stone`, optional context line. `approximate` shows `~` and is read as "approximately / ประมาณ". Only numbers you can source (see Section 7).

**Icons**: lucide-react, 20px, stroke 1.5, `ink` or `stone`. No emoji as icons.

**Imagery**: real work photos (boutique, training sessions, product knowledge) with `none` radius. Stock-style or AI-looking imagery is not allowed. Each project cover uses the same 4:3 crop.

Avoid: gradient text, glassmorphism, purple gradients, three identical centered feature cards, centered-everything layouts.

## 6. Layout patterns

- Home: hero (left-aligned overline, headline, 1 supporting sentence, primary CTA "Recruiter Overview" + secondary "Explore Work", then a full-width band with 3 key metrics; on mobile the band comes before the portrait) → selected work (owner-approved order; OJT is the largest row, the rest are smaller rows, then the article) → highlights → ribbon → Learning in Action → competencies → contact (HOME-UX-02 and 02B). The hero headline is bold `sans` (Thai: 500, the heaviest Plex Thai weight in the repo) and the hero metric numbers are `teal`; both are Home-only exceptions. Experience numbers live in the hero only (`src/data/key-metrics.ts`); do not repeat them in the highlights or marquee.
- HR: summary → target roles → key metrics → resume + contact → selected work (3) → role-based skills matrix. The resume button stays above the fold on desktop.
- Projects page: selected work in the owner-approved order (Product Knowledge → OJT & Onboarding → Skincare with metrics → Toolkit link card → Interactive Assessment System, `SELECTED_WORK` in `src/lib/projects.ts`) → search and category filter → grid of the rest. Home shows the first three. The Toolkit card is a link, not a project record.
- Case page: Context → Problem → Action → Result → What I'd do next. Result section first image-free, numbers and sources visible.

## 6b. Motion

- Text, buttons and navigation are readable from the first HTML the server sends. Entrance motion moves position only
  (12px, up to 0.5s) and never uses opacity, masks or a delay that hides content.
- Above the fold uses CSS (`.rise`), so it does not wait for JavaScript. Below the fold uses `Reveal`.
- `prefers-reduced-motion`: no entrance motion, parallax, marquee or smooth scrolling.
- Practice: changing step moves focus to the start of the new step. Feedback is an `aria-live` region.

## 7. Content rules that affect design

- Each result number needs a source line ("Source: store report, Q3 2025"). If no source exists, show it as a qualitative result, not a number.
- Years of experience: use "15+" everywhere (decided by the owner).
- Every page is available in English and Thai. Thai is a faithful translation: no new facts,
  no new or rounded numbers, no stronger or weaker claims. Competency names, form codes and
  brand names stay English.
- Project Type, Validation Status and Publication Status are separate fixed keys. Translation
  never changes which type or status an item has. Thai display terms:
  Illustrative = ตัวอย่างประกอบ · From practice = จากประสบการณ์ปฏิบัติงาน ·
  Portfolio Demonstration = ตัวอย่างผลงานสำหรับ Portfolio ·
  Internally Reviewed Learning Design = งานออกแบบการเรียนรู้ที่ผ่านการตรวจทานภายใน.
  Any other term needs approval before use.
- Example figures are labelled "Illustrative example" and use a generic, anonymised staff member.

## 8. Dark mode checklist

- All text tokens pass 4.5:1 on `ink-deep`.
- Teal primary uses the dark value (#5FB3B4), not #005F60 (about 2.6:1 on black).
- Images get a 10% dark overlay. Hairlines use #2A2A2A.
- Focus ring stays visible (teal dark value).

## 9. Accessibility floor

- Focus ring on every interactive element.
- Tap targets 44px minimum.
- Motion: respect `prefers-reduced-motion` (ribbon and reveal animations off).
- Alt text on all project images, in the language on screen.

## 10. Bilingual regression exceptions (BL03, approved by Tong 2026-12-10)

English mode must match the pre-bilingual site (`main` @ `2f53508`) on every route, except:

| ID | Authorized exception | Allowed difference |
|---|---|---|
| E1 | Global language switcher | switcher + divider in the desktop nav; switcher in the mobile bar |
| E2 | Removal of the Practice local toggle | the in-page "ไทย / English" button on `/practice` is gone |
| E3 | English as Practice default | `/practice` first view is English |
| E4 | S-a nav gap | nav gap 24px at `lg` (1024–1279px), applied because overflow was measured at 1024px in both modes |
| E5 | Approved translation changes in later phases | only the approved items: roadmap English, quick-scan English backs |
| E6 | Approved content corrections (FT01, approved by Tong 2026-12-10) | only the exact approved CI texts: CI-1 Fragrance summary test note removed, CI-3 "Peer-reviewed" removed, CI-4 OJT outcomes, CI-6 projects title, CI-7 quick-scan back without the 100% claim, CI-8 article card "In English and Thai", CI-2 Workshop Facilitation proof and Workshops tag note, CI-5 coaching claim (quick-scan back, HR proof note, Coaching & OJT skill proof; store/counter counts removed), CI-4 outcome 2 (Tong, 2026-12-11) |

Any other English-mode difference is a deviation and must be reported before merge.
Approved V1 Thai display terms (classification assignments unchanged): Historical Experience =
ประสบการณ์การทำงานจริง · Proposed Framework = กรอบการทำงานที่นำเสนอ · Sandbox-Tested Prototype =
ต้นแบบที่ผ่านการทดสอบในสภาพแวดล้อมจำลอง · Tested Manual Workflow = กระบวนการทำงานแบบ Manual ที่ผ่านการทดสอบ ·
Prototype in Development = ต้นแบบที่อยู่ระหว่างการพัฒนา · Development Preview = ตัวอย่างระบบระหว่างการพัฒนา ·
Used in practice = เคยนำไปใช้ในการปฏิบัติงาน · Illustrative example = ตัวอย่างเพื่อประกอบความเข้าใจ ·
How it works = วิธีการทำงาน · Illustrative practice = แบบฝึกหัดจำลอง · Not a validated test =
ไม่ใช่แบบทดสอบที่ผ่านการตรวจสอบความตรง · Illustrative template = เทมเพลตตัวอย่าง · Fictional brand = แบรนด์สมมติ ·
Not a real record = ไม่ใช่บันทึกข้อมูลจริง. The source of truth in code is `src/i18n/labels.ts`.

**Deferred bilingual work (recorded for PR #67, P1-R03; nothing here is dropped).** Phase 2:
`(ภาษาอังกฤษ)` note on PDF/CV buttons (C-18); Thai overlays with allowlists for page content
(C-17); HR validation and experience badges through the label maps; Thai for page bodies (home, CTA,
contact, about, HR, projects, toolkit descriptions, planner body, module preview "Close",
TYPE_NOTES, EXPERIENCE_TYPE_HINT, form-showcase aria labels); remaining stable keys (C-15) in
quick-scan, HR, about and roadmap. Phase 3: roadmap English (C-19), quick-scan English backs (C-20),
roadmap `lang` marks and Thai typography on the roadmap. Removed when coverage is complete: the
temporary `lang="en"` on `<main>` in Thai mode (DV-4). Open question: whether the toolkit legend's
Thai line is redundant. Release gates G1–G7 apply before `feat/bilingual` goes to `main`.

**FT02 status (Fast Track, 2026-12-10).** Phase 2 and Phase 3 items above are implemented in one
branch: overlays in `src/i18n/th/*.th.ts` (allowlists and `_src` hashes in `src/lib/i18n/overlay.ts`),
register copy in `src/i18n/th/copy.th.ts`, roadmap and quick-scan English in `src/i18n/en/`. DV-4 is
removed. Toolkit legend (RI-03): Thai mode shows item 2 as "ไม่ใช่ผลที่รายงาน" and hides the
repeated Thai line; English mode is unchanged. Skill and tag chips stay English (`lang="en"`, OD-7).
Forms showcase document bodies stay English with `lang="en"` (OD-1). Thai dates use
`th-TH-u-ca-gregory` (OD-5). Language switch keeps the element at the top of the screen in place
(RI-01, `src/lib/i18n/store.ts`).
