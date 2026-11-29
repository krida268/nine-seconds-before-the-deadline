# Nine seconds before the deadline — agent notes

## The bounty
`post-x-nine-seconds-before-the-20261129-0600` — make a short video about the
final seconds before a contest closes (entries landing, leaderboard locking),
post it on X as a native video from a public account, and hand the post in.
$100 in USDC over the top 50 posts, ranked by views + 10 × (likes + reposts +
quotes + replies). Opens 29 Nov 2026 13:00 WIB, closes 1 Dec 2026 13:00 WIB.

## The video (creative decisions)
- 15 seconds, 16:9, 1920×1080, built entirely with ffmpeg in this session.
- 0–10 s: a countdown 10 → 1 over a dark stage, with a live leaderboard at
  the bottom and a magenta progress bar draining as the seconds run out.
- At 5 s a last entry lands — `@swift-raven` jumps to #2 with 9405 points —
  flagged "NEW ENTRY!" so the viewer sees the board move.
- 10–12 s: "LOCKED", naming the last entry and what was at stake
  ($100 in USDC, top 50 share it).
- 12–15 s: make.fun's official 16:9 referral end card from the press pack
  (`https://make.fun/press/referral-card/16x9/makefun-card-16x9.mp4`,
  sha256 verified against the manifest), played as it is, with referral
  code `enzt809f` typed into its empty field once the card has rested.
- Build scripts and frames live in `video-build/` (not committed).

## The entry
- `POST.json` holds the post's address. It currently carries a placeholder
  id — the user posts the video from @TBuzzbreak62274 first, then the real
  URL goes in and the entry is submitted.
- `main.ts` (Node 22, stdlib only) copies `POST.json` to the output
  directory the grader provides. That is all it does.
- Post text must carry make.fun / @makefunai and play code
  `makefun-muffin-dock-cafe` (code 0).

## Status
- Video rendered and frame-checked. Repo files written. Awaiting the user's
  post URL before submit. Do NOT submit before the URL is in POST.json.
