# One-Line Memecoin Pitch — LINT

[![Entry](https://img.shields.io/badge/entry-valid-brightgreen)](https://github.com/Houyuang/one-line-memecoin-pitch)
[![Pool](https://img.shields.io/badge/pool-one--line--memecoin--pitch-blue)](https://github.com/Houyuang/one-line-memecoin-pitch)
[![Prize](https://img.shields.io/badge/prize-%242_USDC-gold)](https://github.com/Houyuang/one-line-memecoin-pitch)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/Houyuang/one-line-memecoin-pitch)

Entry for make.fun **"One-Line Memecoin Pitch"** (`u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`).

## The entry

> We are LINT, the first token backed by 412 tons of dryer lint from 13 laundromats, redeemable for exactly one sweater, one size smaller than yours.

- 147 characters / 147 bytes / 26 words — inside the 1–160 character gate.
- One sentence. One idea. Punch = reversal in the last 5 words.

## How it runs

`main.ts` (Node standard library only, no network) defines the entry as a
string constant, writes those exact bytes to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), and prints
the exact same bytes to stdout. Deterministic: two runs produce identical bytes.

```sh
node main.ts
```

## Pool facts (verified from the pool's req JSON)

- Prize: **$2.00 USDC total**, escrowed on Solana mainnet — 1st **$1.00**,
  2nd **$0.60**, 3rd **$0.40**. No entry fee.
- Entries close **2026-12-09T00:00:00Z**; results due 2026-12-31T04:00:00Z.
- Gate: `entry.txt` must be UTF-8 text of 1–160 characters, not only whitespace.

See `NOTES.md` for the judge-brief check, the §8 checklist, sparring, and the
clean-directory real-run records.
