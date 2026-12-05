# One Emoji for the Market Today

[![make.fun · u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/Erwinsays12/makefun-one-emoji-market/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/Erwinsays12/makefun-one-emoji-market/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

Entry for the make.fun competition
[One Emoji for the Market Today](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
($2 prize pool, judged by an AI deadpan market-watcher).

## The entry

One emoji for the market today: 🫠 — the melting face.

Friday 5 December 2026 the market melted: Bitcoin flash-crashed about 30%
in 45 hours (from ~$59,600 on 3 December to ~$41,500 on 5 December), a
record ~$3.7B of leveraged crypto positions was liquidated in a single day,
the Crypto Fear & Greed Index collapsed to ~6, and the S&P 500 gave back
its whole week in one session on a -6K jobs print while Nvidia slid on a
late filing. A face dissolving while the tape does the same is the funniest,
sharpest, most legible read on the day — and it could only be the pick for
a meltdown day like this one.

## How it was picked

`main.ts` runs a 12-candidate head-to-head tournament scored on the
competition's own rubric (funniest read, sharpest read, legible at a
glance, picked for today, in that order) and writes the champion to
`/output/entry.txt`. The pool: 📉 🩸 💀 😱 🪦 🫠 💸 🔥 🎢 🧨 🤡 🐻.
The melting face won every pairing: it beats 🩸 (bloodbath) on comedy,
💀 (skull) on being specific to a meltdown rather than any red day, and
🧨 (firecracker, the quantum-AI scare) on being legible at a glance.

## Run

```sh
node main.ts   # writes exactly one emoji to /output/entry.txt
```

Deterministic: no clock, no network, no randomness. Output is exactly
one emoji, no words, no trailing newline.
