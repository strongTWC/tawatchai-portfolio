# Thai hero H1 typography fix: proposal (not implemented)

- **Owner decision:** Option A, 2026-12-12: prepare a narrowly scoped fix for 336–359 px and 1024–1039 px, with Before/After previews. **No repo change until implementation is authorized.**
- **Commit measured:** PR #68 head `a3aa9a5` (local `next start`, Chrome 158, Playwright, reduced motion, fonts ready).
- **Repo state:** unchanged. The CSS was injected into the page at test time only.

## 1. Problem, measured at 1 px steps

Line 3 `การเรียนรู้และพัฒนา` is 306.9 px wide at 36 px font size and 511.4 px at 60 px. Where the column is narrower, the line wraps and the heading becomes 4 rows.

| Range | Before (a3aa9a5) | Note |
|---|---|---|
| 320–335 px | 4 rows | Same on the old copy (`da0a294`). Outside the approved target. |
| 336–354 px | 4 rows | New with Batch 01. Earlier 8 px sweep reported 336–359; the 1 px sweep shows it ends at 354. |
| 355–1023 px | 3 rows | |
| 1024–1033 px | 4 rows | New with Batch 01. Earlier report said 1024–1039; the 1 px sweep shows it ends at 1033. |
| 1034–1920 px | 3 rows | |
| English, 320–1920 px | 3 rows everywhere | |

## 2. Proposed CSS (`proposal.css`)

To add at the end of the Thai-mode block in `src/app/globals.css`, if authorized:

```css
/* TH-ED01: Thai hero H1 only. Keeps the three approved lines on one row each
   at the two ranges where line 3 is wider than the column. */
@media (min-width: 336px) and (max-width: 359.98px) {
  html[data-lang="th"] [data-testid="home-hero"] h1 {
    font-size: calc((100vw - 3rem) / 8.65); /* 33.3px @336 → 35.95px @359 (was 36px) */
  }
}
@media (min-width: 1024px) and (max-width: 1039.98px) {
  html[data-lang="th"] [data-testid="home-hero"] h1 {
    font-size: 5.75vw; /* 58.9px @1024 → 59.7px @1039 (was 60px) */
  }
}
```

- Scoped three ways: `html[data-lang="th"]` (Thai mode only), the hero `h1` only, and the two width ranges only. Same pattern the repo already uses for Thai rules (DESIGN.md §2 block in `globals.css`).
- Changes font size only. No change to copy, keys, colours, the teal `<em>`, line-height, letter-spacing, layout, animation or English.
- The ranges cover the full approved target (336–359, 1024–1039) even though the wrap ends at 354 and 1033, so there is a small safety margin for font rendering differences (e.g. Safari).

## 3. Results with the CSS injected (1 px sweep, 337 widths × 2 languages)

| Check | Result |
|---|---|
| Thai 4-row widths | 320–335 only (unchanged, out of scope) |
| Thai 336–359 and 1024–1039 | 3 rows at every width |
| Widths whose font size or height changed | Thai 336–359 and 1024–1039 only |
| English | identical to before at all 337 widths |
| Horizontal overflow | 0 at all widths |
| Font size at the range edges | 33.29 px @336, 35.95 px @359, 36 px @360 (unchanged); 58.88 px @1024, 59.74 px @1039, 60 px @1040 (unchanged) |

Files: `sweep-before.json`, `sweep-after.json`, `sweep.mjs`.

## 4. Previews

- `compare-th-mobile.png`: Thai at 336 / 344 / 354 px, Before | After.
- `compare-th-desktop.png`: Thai at 1024 / 1032 px, Before | After.
- `compare-en-mobile.png`, `compare-en-desktop.png`: English at the same widths, Before | After (identical).
- The hero photo is not in the crop; only the text column changes.

## 5. Things to decide or know

1. **320–335 px stays 4 rows** (true before Batch 01 as well). The same rule with `min-width: 320px` would fix it too (33.29 px → 31.45 px at 320). That widens the approved scope, so it is not included.
2. **Font size drops by at most 2.7 px (mobile) and 1.1 px (desktop)** inside the ranges, and only there. At the range edges the size steps back to 36 / 60 px; the step is under 0.3 px at 359/360 and 1039/1040.
3. **Fixed px ranges are tied to the current copy and font.** If the Thai heading text or font changes later, the ranges must be re-measured. A fluid rule across all widths would be more general but would change sizes outside the approved target.
4. **Safari not measured.** The fix should be rechecked on Safari/iPhone with the RI-07 retest after implementation.
