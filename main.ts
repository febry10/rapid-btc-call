// Rapid BTC Call Sprint — make.fun bounty u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes a single committed one-line Bitcoin price call to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The call (147 characters, one sentence):
//   direction  — bounce (up) from ~$44,000
//   level      — $48,000
//   timeframe  — by Monday (48h from the Saturday-morning build)
//   signal     — the $42,000 capitulation wick flushed $3.8B of leverage
//                while Fear & Greed printed 9 (extreme fear): a leverage
//                flush, not the start of a new leg down.
//
// Node 22, standard library only. No network, no environment secrets,
// no file modes touched. Deterministic: the same line every run, so the
// two grading runs agree byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, written 2026-12-05 ~10:20 WIB (03:20 UTC), with BTC trading
// near $44,000 after a -16% day: intraday low $41,541-$42,000, $3.7-3.8B
// of liquidations in 24h, Fear & Greed 9, November ETF outflows -$6.2B,
// Standard Chartered cutting its end-2026 target to $60,000. The $42k
// wick held and price reclaimed $44k — the flush already happened.
const CALL =
  "Bitcoin bounces to $48,000 by Monday: the $42,000 capitulation wick flushed $3.8B of leverage and Fear & Greed at 9 marks the flush, not the start.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Gate check, mirroring the sealed scorer: UTF-8 text, 1-160 chars,
  // not whitespace only. Fail loudly here rather than shipping an
  // invalid entry.
  const chars = [...CALL].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`call is ${chars} characters, outside the 1-160 gate`);
  }
  if (CALL.trim().length === 0) {
    throw new Error("call is whitespace only");
  }
  if (CALL.includes("\n")) {
    throw new Error("call must be a single line");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
