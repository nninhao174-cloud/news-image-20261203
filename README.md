# The World Today — 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/nninhao174-cloud/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/nninhao174-cloud/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image summing up the world's news of **Thursday, 3 December 2026**,
for make.fun's **Sum up 3 December's world news in one image** bounty
($100, 50 places). The program is `main.ts` (Node 22, standard library
only): it copies the front page in this directory, `entry.png`
(1024×1024, under 1 MiB), to `/output/entry.png`, byte for byte.

## What the image shows

- **Kim's China visit ends** — Kim Jong Un's first state visit to China
  (1–3 December) wraps up in Beijing.
- **Chips on trial** — Nvidia chief Jensen Huang testifies before the
  US Senate as chip-export curbs bite.
- **5 years, upheld** — South Korea's Supreme Court upholds ex-first
  lady Kim Keon Hee's five-year prison term.
- **€6.7bn space arms** — Germany plans a €6.7 billion space-defence
  package, including satellite lasers.
- **$35M Epstein settlement approved** — a US judge signs off on the
  estate's payout to victims.
- **Markets** — dollar at a 19-month high, yen at 160.67, gold $3,645,
  bitcoin $59,004.
- **Ticker** — Syria aid cleared by Trump, UAE quits the Sudan peace
  Quad, Mexico election protests build, UK EV sales hit a record,
  Japan PMI slows to a six-month low, Fed hike seen on Dec 9.

Every story was verified against Reuters, AFP, Xinhua or Yonhap
reporting of 2–3 December 2026 before it was drawn. The four
photographic panels were generated as editorial illustrations
(no text in them); all headlines, captions and the markets chart
were drawn programmatically, so no label can come out garbled.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — run it twice, the bytes are identical
```
