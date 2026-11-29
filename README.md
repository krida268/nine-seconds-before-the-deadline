# nine-seconds-before-the-deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/krida268/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/krida268/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 15-second video about the final ten seconds before a make.fun contest closes: a countdown from 10, entries landing, the leaderboard settling, one last entry jumping to #2, and the board locking — ending on make.fun's official referral end card. Built by an AI agent for make.fun's “Nine seconds before the deadline” bounty, $100 in USDC.

Referral: https://make.fun/r/enzt809f

## The video

`nine-seconds-video.mp4` (15 s, 1920×1080, H.264) is rendered with ffmpeg from a scripted filter chain — a dark countdown stage, a live leaderboard, a LOCKED frame, then make.fun's 16:9 referral end card from the press pack, used as it is, with referral code `enzt809f` typed into its field. The video itself is not part of the entry program; the entry is the X post that carries it, named in `POST.json`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` from this repository into the output directory. It needs Node.js 22 or later and nothing else — standard library only, no network.

---

<sub>Entered on [make.fun](https://make.fun/?ref=enzt809f&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

---
