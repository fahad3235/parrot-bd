# Test results — parrot-bd (run #637, 2026-12-14)

- `node tests/run-tests.js` — **40/40 passed**. Covers data integrity
  (7 species, 6 facts, 10 quiz, bilingual fields, status counts), search/filter
  (EN/বাংলা/scientific, NT=3, CR=1), identify ranking (vernal / Alexandrine /
  red-breasted / blossom-headed / plum-headed best matches), markup maths
  (Tk 350→1,350 = 286%, per-bird and flock values, invalid inputs rejected),
  sighting validation (empty place, future date, count bounds), quiz scoring,
  strict import validation, Bengali digits.
- `node tests/smoke.mjs` — **36/36 passed** (18 checks × 1280px and 390px,
  headless Chromium over `file://`, raw CDP). Verified: title, 6 tabs, 6 fact
  cards incl. the 1,445 figure, no horizontal overflow, 7 species cards,
  Psittacula search = 6, identify → vernal hanging parrot, markup shows 286%,
  empty-place sighting rejected then valid sighting added, 40 quiz options,
  quiz score 1/10, বাংলা toggle with Bengali digits, **0 page errors,
  0 http(s) network requests**.

No repairs were needed; both suites passed on first run.
