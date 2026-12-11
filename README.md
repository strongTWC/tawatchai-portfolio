# Evidence: FT03 (feat/bilingual-ft02 @ 21b8030)

Never merge this branch. It holds evidence only.

- `shots/th`, `shots/en`: full-page screenshots, 21 routes × 1440 / 390, reduced motion, local `next start` (Chrome)
- `results/`: functional suite (`results-ft.json`, `tests-ft.log`), EN parity (`ac1.json`, `ac1-lines.txt`, `ac1-practice.json`), AC-17 (`ac17.json`), RI-01 (`scroll.json`), typography (`typo-ft.json`), coverage (`ft-coverage.json`), RI-06 (`axe-ri06.json` settled + reduced motion, `ri06-motion.json` timed), O-2 badge (`badge-o2.txt`)
- `scripts/`: every script used. `tests-p1.mjs` and `scroll-p1.mjs` are the original Phase 1 versions.
- `FT03-test-integrity.md`: original vs revised assertions, with exact diffs
- Baseline for EN parity: `main` @ 2f53508
