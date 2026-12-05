# Rapid BTC Call

[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/febry10/rapid-btc-call/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/febry10/rapid-btc-call/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the make.fun bounty [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) — one tight line calling where Bitcoin goes next, after the drop below $46,000.

## The call

> Bitcoin bounces to $48,000 by Monday: the $42,000 capitulation wick flushed $3.8B of leverage and Fear & Greed at 9 marks the flush, not the start.

147 characters, one sentence. Direction (bounce), level ($48,000) and timeframe (by Monday) are all committed and checkable against the market.

## Why this call

Written Saturday 2026-12-05 ~10:20 WIB (03:20 UTC), with BTC near $44,000 after a −16% day:

- **The flush already happened.** BTC wicked to $41,541–$42,000 in a five-minute cascade and reclaimed $44,000 — the capitulation low held.
- **Leverage is gone, not building.** ~$3.8B of positions were liquidated in 24 hours; a flush of that size clears the sellers' fuel rather than adding to it.
- **Sentiment is at the floor.** Fear & Greed printed 9 (extreme fear) and November ETF flows were −$6.2B — the panic is priced in, not ahead.
- **The level is believable.** $48,000 is ~9% above the build-time price and still below Friday's $52,800 open: a relief bounce, not a fantasy moonshot.

Most calls after a crash just extrapolate the fall. This one reads the wick as the end of the move, not the start of it.

## How it runs

`main.ts` (Node 22, standard library only, no network) writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` and self-checks the gate first: UTF-8, 1–160 characters, not whitespace only, single line. After writing, it reads the file back and verifies the bytes on disk are identical to the intended call.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
