# Evidence — BL03 Phase 1 (bilingual EN/TH)

Evidence only. Never merge. Implementation PR head: 00ce89a (branch feat/bilingual-p1 → feat/bilingual).
Baseline: main @ 2f53508. Tested on local `next start` (production build), headless Chrome.

- `screenshots/` desktop 1440 + mobile 390, EN and TH (home, practice library + feedback, toolkit modules, 404, mobile menu open), header at 1024 / 1280.
- `results/results.json` functional AC run; `coverage.json` translation coverage; `ac1*.json` EN parity; `ac9*.json` header measurements before/after S-a.
- `scripts/` the scripts used (run outside the repo).

## Revision 2 (PR #67 head b086289, 2026-12-10)

Screenshots in `screenshots/` were regenerated on b086289 (404 copy + Thai typography changed).
The round-1 versions stay in this branch's history (commit 6b80d02).

- `results/r2/results-r2.json`: AC suite, 23/25 (AC-6 roadmap = P3; AC-11 home@390 contrast = animation timing, 0 after settle, same as baseline)
- `results/r2/ac1.json`: EN parity, text 80/80, pixels 79/80 (same 0.101% capture noise as round 1)
- `results/r2/coverage.json`: 11/11 + 7 approved strings exact + no `draft` left
- `results/r2/scroll.json`: P1-R04 on b086289, 7 routes x 1440/390 (`scroll-pre-r05.json` = same test before the typography fix)
- `results/r2/typo-before.json` / `typo-after.json`: P1-R05 computed Thai typography, 174 -> 40 failures (28 roadmap = P3, 12 toolkit mixed paragraphs)
