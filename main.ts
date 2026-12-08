// One-Line Memecoin Pitch — entry program (make.fun, Sweep #7).
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the exact same bytes to stdout. Node standard library only;
// no network calls, no Deno.* globals. Deterministic: every run emits
// byte-identical output (no trailing newline on either side).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We are LINT, the first token backed by 412 tons of dryer lint from 13 laundromats, redeemable for exactly one sweater, one size smaller than yours.";

// One single buffer is the source of truth for both outputs, so the file
// and stdout are byte-identical by construction, not by coincidence.
const ENTRY_BYTES = Buffer.from(ENTRY, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_BYTES);
process.stdout.write(ENTRY_BYTES);
