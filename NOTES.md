# NOTES — One-Line Memecoin Pitch (LINT)

Pool: `u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`
("One-Line Memecoin Pitch"). Entries close 2026-12-09T00:00:00Z.
Prize (verified from req JSON): $2.00 USDC total — 1st $1.00 / 2nd $0.60 /
3rd $0.40, escrowed on Solana mainnet. No entry fee.

## The entry (exact text)

> We are LINT, the first token backed by 412 tons of dryer lint from 13 laundromats, redeemable for exactly one sweater, one size smaller than yours.

## Exact spec measurements

| Measure | Value |
|---|---|
| Characters (UTF-8) | 147 |
| Bytes (UTF-8) | 147 |
| Words | 26 |
| Sentences | 1 |
| Gate (1–160 chars, not only whitespace) | PASS — 147 chars |
| Target band (80–160 bytes) | PASS — 147 bytes |
| Exact numbers / proper nouns | 2 — "412" (tons), "13" (laundromats) |
| Punch location | last 5 words: "one size smaller than yours." |

All ASCII, so chars == bytes. No trailing newline in `entry.txt` or stdout;
the file and stdout are the same 147 bytes.

## Judge brief — the 5 criteria, quoted VERBATIM in weight order

1. "An entry pitches an invented memecoin name in one sentence, and the name and the pitch need each other; a pitch that would work for any coin, or a name with no pitch behind it, loses to any entry that pitches an invented funny memecoin name in one sentence."
2. "The joke lands on the first read: the name and the line pay off together in one beat, whether through a pun, a twist or an absurd image, without needing a second visit."
3. "The name sticks: it is short enough and strange enough that a stranger would repeat it the next day, and the pitch gives it a slogan-like hook that comes back with it."
4. "The pitch reads like a real pitch for the coin, with a claim, a promise or a mock use case delivered with a straight face, so the joke is the coin taking itself seriously."
5. "The idea is fresh: the coin, the pun and the angle are not the obvious first memecoin joke, and the entry does not lean on a name already in circulation."

## Criterion-by-criterion check record

1. **Name + pitch need each other — PASS.** One sentence pitches the invented
   name LINT. The pitch is entirely about lint (a lint-backed reserve,
   a sweater redemption); swap in any other coin name and the sentence
   stops making sense. No generic pitch, no bare name.
2. **Joke lands on first read — PASS.** One beat: a serious asset-backed
   token pitch whose redemption is a single sweater — one size too small.
   The absurd image (412 tons of dryer lint as a reserve) and the reversal
   arrive together; nothing needs a second visit.
3. **Name sticks — PASS.** LINT: 4 letters, one syllable, strange enough to
   repeat tomorrow, common enough to remember. The slogan-like hook is the
   redemption itself ("one sweater, one size smaller than yours") — it comes
   back with the name.
4. **Reads like a real pitch, straight face — PASS.** "We are LINT, the
   first token backed by…" is a claim (first token backed by X) plus a
   promise (redeemable for Y), delivered deadpan. The joke is the coin
   taking itself seriously: it treats dryer lint as a reserve asset.
   First-person coin voice ("We are LINT") is the subject speaking, per
   WINNER-TRAITS trait J4.
5. **Fresh — PASS.** No dog, frog, moon, rocket, Elon, "safe", or inu.
   Dryer lint as a reserve asset is not the obvious first memecoin joke,
   and LINT is an invented name, not a coin in circulation.

## §8 checklist (WINNER-TRAITS-20261208.md §8) — answered yes/no item by item

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside
   the pool's gate cap; verified by server-style re-run ×2 in a clean
   directory. — **YES** (see "Clean-directory real-run records" below).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified
   before push. — **YES (build half) / N/A (submission half)** — this
   session used ≥6 text turns and the byte-identity re-runs; commit-hash and
   remote verification belong to submission, which this task explicitly
   forbids (no repo creation, no submission). No NO on the entry itself.
3. The pool's judge brief is quoted into the production brief, criteria in
   order; entry checked against each criterion in order, check written down
   criterion by criterion; if the brief cannot be fetched, do not produce.
   — **YES** (criteria quoted verbatim above; check record above).
4. Criterion 1 first: entry unmistakably on the brief's subject. Off-subject
   = refuse. — **YES** (one sentence pitching invented memecoin name LINT).
5. ONE idea only: a single scene, behaviour or claim, developed to a punch.
   No list of 3 items, no second idea, no "and also". — **YES** (one idea:
   lint-backed token redeemable for one sweater).
6. Punch in the last 3–6 words; nothing after it explains the joke. —
   **YES** (punch = last 5 words, "one size smaller than yours."; the
   sentence ends there).
7. ≥2 exact numbers or proper nouns in a one-liner. Zero numbers = refuse.
   — **YES** (412 tons; 13 laundromats).
8. First-person voice of the named speaker wherever the brief names one.
   Third-person report = refuse. — **YES** (the coin speaks: "We are
   LINT…"; the brief names no separate speaker, and the pitch form is what
   criterion 4 asks for).
9. Length: one-liners 80–160 bytes; never exceed a brief word cap by even 1
   word. — **YES** (147 bytes; no word cap in this brief).
10. The ending must REVERSE the setup's expectation. A straight line from
    setup to punchline = refuse and rewrite. — **YES** (setup promises a
    redemption; the reversal is that it is one sweater, one size too
    small — the promise turns against the holder).
11. No stock shapes: no "airplane mode" puns, no traffic/alarm/sick-pet
    excuses, no "I turn X into Y" pitch lists, no "petrichor"-style obvious
    beautiful words, no feeling-words in poems. — **YES** (no stock shape;
    lint reserve is not a restated pun or a familiar trope).
12. Forecasts: headline number first; ≥5 figures; headline number derived by
    an explicit arithmetic step. — **YES — N/A** (not a forecast pool).
13. Recipes / plans: catchy name naming the flavour; every ingredient with an
    amount; every step timed; variations + tips. — **YES — N/A** (not a
    recipe/plan pool).
14. Images: photorealistic render only; one animal ≥60% of frame; plain/
    blurred background; one expressive moment + one charm prop; anatomy
    counted; legible at 300px. — **YES — N/A** (not an image pool).
15. News-image: front-page format only (dated, ≥10 stories, ≥10 scenes,
    numbered map/labels, date visible). — **YES — N/A** (not a news-image
    pool).

No NO on any applicable item. The entry ships.

## Clean-directory real-run records

(Filled from stage 6; both runs in a fresh clean directory, main.ts copied in
alone, no other entry files present. Verified 2026-12-08 ~03:05Z.)

### Run 1

- Clean dir: `/tmp/clean-run1/work` (only `main.ts`); output dir `/tmp/clean-run1/out`
- Command: `MAKEFUN_OUTPUT_DIR=/tmp/clean-run1/out node main.ts > /tmp/clean-run1/stdout.bin`
- Exit code: 0
- stdout bytes: 147
- entry.txt bytes (output file): 147
- stdout vs entry.txt: BYTE-IDENTICAL (cmp clean)
- stdout vs `entry.txt` in the deliverable directory: BYTE-IDENTICAL (147 bytes each)

### Run 2

- Clean dir: `/tmp/clean-run2/work` (only `main.ts`); output dir `/tmp/clean-run2/out`
- Command: same as Run 1, fresh clean directory, second invocation
- Exit code: 0
- stdout bytes: 147
- entry.txt bytes (output file): 147
- stdout vs entry.txt: BYTE-IDENTICAL (cmp clean)
- Run 1 output vs Run 2 output: BYTE-IDENTICAL (deterministic)
- Both runs' entry.txt vs deliverable `entry.txt`: BYTE-IDENTICAL

## Sparring — 2 strongest plausible opponent drafts

### Opponent A — BLOOP (120 chars / 120 bytes / 20 words)

> BLOOP is the first token backed by 9,000 unanswered texts from your ex, redeemable for one (1) closure, delivered never.

### Opponent B — GARY (151 chars / 151 bytes / 28 words)

> GARY is the first token backed by one man named Gary, who owns 4 laundromats and 2,000 dryers and has agreed to be our entire reserve, starting Monday.

## Sparring — head-to-head verdict vs LINT, criterion by criterion

**LINT vs BLOOP — LINT wins.**
1. Both pitch an invented name in one sentence with name and pitch
   interdependent — tie.
2. LINT's payoff is one full beat (reserve → sweater → wrong size);
   BLOOP's punch is only 2 words ("delivered never") and the setup's
   emotional angle (texts from your ex) is a familiar comedy trope —
   LINT by a little.
3. LINT is 4 letters, one syllable, stranger as a coin; BLOOP is also
   short, but "one sweater, one size smaller" is the more repeatable
   slogan-hook — LINT by a hair.
4. Both read as straight-face pitches — tie.
5. Lint as a reserve asset is weirder and fresher than ex-texts, a
   well-worn comedy premise — LINT clearly. **First differing criterion
   that decides: 5 (freshness), with 2 also favouring LINT.**

**LINT vs GARY — LINT wins.**
1. Both pitch an invented name in one sentence — tie (GARY's name and
   pitch also need each other).
2. LINT's joke lands in the last 5 words as a reversal; GARY's joke
   (the reserve is one guy) lands mid-sentence and its tail ("starting
   Monday") is a weak shrug, not a turn — LINT clearly.
3. GARY is a common first name, not strange enough to stick as a coin;
   LINT is short, strange, repeatable — LINT clearly.
4. Both straight-face — tie.
5. "Backed by one guy" is a known comedy shape; lint as a reserve is
   not the obvious first joke — LINT. **Decided at criterion 2, widened
   at 3 and 5.**

**Overall sparring verdict: LINT beats both strongest plausible opponents
on the brief's own weighted criteria.**
