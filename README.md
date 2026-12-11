# Evidence: FT03 (feat/bilingual-ft02 @ da0a294)

Never merge this branch. It holds evidence only.

- `shots/th`, `shots/en`: full-page screenshots, 21 routes × 1440 / 390, reduced motion, local `next start` (Chrome)
- `results/`: functional suite (`results-ft.json`, `tests-ft.log`), EN parity (`ac1.json`, `ac1-lines.txt`, `ac1-practice.json`), AC-17 (`ac17.json`), RI-01 (`scroll.json`), typography (`typo-ft.json`), coverage (`ft-coverage.json`), RI-06 (`axe-ri06.json` settled + reduced motion, `ri06-motion.json` timed), O-2 badge (`badge-o2.txt`)
- `scripts/`: every script used. `tests-p1.mjs` and `scroll-p1.mjs` are the original Phase 1 versions.
- `FT03-test-integrity.md`: original vs revised assertions, with exact diffs
- Baseline for EN parity: `main` @ 2f53508

## Update for da0a294 (GPT QA corrections, 2026-12-11)
- `results/tests-ft.log` + `results-ft.json`: **one complete run of the full suite on da0a294: 25/25**. This replaces the earlier 24/25 log from 21b8030, which still lives in this branch's git history (first commit).
- Education exception: `results/education-check.txt`, `shots/education/`, `shots/th/about-*.png` (recaptured; the only visual change).
- RI-01: `results/scroll-final.log` + `scroll.json` (final, 13/14), `results/scroll-optionB-no-reuse.json` (alternative tried: moves the miss to the round trip, 53 px), `results/ri01-skincare1440-trace.txt` (why the miss happens).
- Coverage (`ft-coverage.json`) and typography (`typo-ft.json`) re-run on da0a294.
