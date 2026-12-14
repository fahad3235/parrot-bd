# 🦜 Parrot BD — টিয়া

Offline bilingual (EN/বাংলা) field guide to the parakeets and hanging parrot of
Bangladesh: who they are, how to tell them apart, and why the cage trade is
emptying the sky.

**Live:** https://fahad3235.github.io/parrot-bd/ · **Repo:** https://github.com/fahad3235/parrot-bd

MUSE Project Factory Ω run #637 (2026-12-14, 18:00 slot).

## Problem

Bangladesh has six parrot species in Banglapedia's list — seven on the national
bird checklist — from the critically-endangered-in-Bangladesh Alexandrine
parakeet (চন্দনা) to the sparrow-sized vernal hanging parrot (লটকন). They are
also among the most trapped cage birds in the country: 1,445 parakeets were
rescued in one 2017 Chattogram market operation, and the reported price chain
runs from Tk 300–400 to the trapper to Tk 1,200–1,500 on resale. Most people
cannot name the green bird on the wire, let alone know that buying it is
illegal. This app fixes both, offline, in English and বাংলা.

## Features

- **Guide** — 6 source-labelled fact cards (species count, Alexandrine CR
  status, the 1,445-bird rescue, the Tk 300→1,500 price chain, 2,624 Wildlife
  Crime Control Unit drives, the 2023 CITES suspension) plus a
  never-buy-a-wild-parakeet warning citing the Wildlife (Conservation and
  Security) Act 2012.
- **Species** — all 7 parakeets with EN/বাংলা/scientific names, status badges
  (CR in BD / Near Threatened / not flagged), approximate size bars, where to
  look and field notes; search in any of the three names, status filter,
  favourites.
- **Identify** — size / head colour / breast colour ranking helper with an
  honesty note about females and young birds.
- **Keep them free** — cage-trade markup calculator (defaults are the reported
  Tk 350 → Tk 1,350 chain: 286% markup) and a 4-step what-to-do list for
  reporting caged native parakeets.
- **Sightings** — private localStorage log with validation (place required,
  no future dates, count 1–10,000), strict JSON export/import, typed-DELETE
  erase.
- **Quiz** — 10 bilingual questions with best-score persistence.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, zero network
  requests, responsive to 390px, dark-mode aware.

## Stack

Vanilla HTML/CSS/JS. No dependencies, no build step, no backend.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/parrot-bd.git
cd parrot-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 40 unit tests over the pure helpers
node tests/smoke.mjs      # 36 headless-Chromium checks at 1280px + 390px
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

GitHub Pages, `main` branch, root folder. Any static host works — copy the
files as-is.

## Limitations

- Sizes are approximate total lengths (including the long tail), for field
  comparison, not measurement.
- The ID helper ranks likely matches; it is not a certain identification,
  especially for females and juveniles.
- Trade figures are as reported by the cited sources; prices vary by place
  and season.
- Sightings and favourites live only in your browser's localStorage.

## Sources

Banglapedia “Parrot” (species list, Bangla names, Alexandrine status);
Bangladesh bird checklist, BRGB (plum-headed on the national list); Avibase
Bangladesh checklist (Near Threatened flags); The Business Standard via Agro
News Today (trapping season, prices, 1,445 rescue); New Age “Illegal bird
trade thrives online” (2,624 drives, CITES suspension, Act penalties);
The Business Standard / Daily Star rescue reports (Act prohibition).

## Status

Built and tested 2026-12-14. Publication state is recorded in the factory
ledger and `TEST_RESULTS.md`.
