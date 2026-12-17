# Umbrella Excuse — one line, in the umbrella's own voice

An entry for make.fun's bounty *The Funniest One-Line Excuse Your Umbrella Gave
for Vanishing in the Rain*.

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/zhensmarks/umbrella-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/zhensmarks/umbrella-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)

## What it is

`main.ts` writes one line to `/output/entry.txt` (`MAKEFUN_OUTPUT_DIR` stands in
outside the grader): the umbrella's excuse for vanishing in the rain, in its own
voice. The program holds a short pool of candidate lines, each scored for how
hard its twist lands, and emits the strongest one that fits the 280-character
cap — flattened to a single line, trimmed, byte-identical between runs.

The line it ships:

> Nothing personal. I was a free umbrella from a bank, and the first time it
> rained you leaned on me like a mortgage — so I did what banks do with a bad
> loan and vanished.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

Node 24 runs the TypeScript as it is; Node 22.6 to 22.17 needs
`node --experimental-strip-types`.

## Files

- `main.ts` — the entrypoint, standard library only, no network
- `LICENSE` — MIT
- `.makefun/owner.json` — the wallet that claims this entry's prize
