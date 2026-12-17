# Boost X Daily — 4 Quotes from @rezaldisegd

[![make.fun · boost-x-daily-20261216-2000](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/durov001/boost-x-daily-20261216-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/durov001/boost-x-daily-20261216-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

Four quote posts from the public X account [@rezaldisegd](https://x.com/rezaldisegd), each quoting a different @makefunai post in fresh words, carrying @makefunai and the play code `makefun-gazelle-kite-burrow`, plus a like on each answered post. $100 shared by the top 50.

The posts are listed in [`POSTS.json`](POSTS.json).

## How it works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), validates it — an object with a `posts` array of 1 to 4 URLs of the form `https://x.com/<handle>/status/<digits>` — and copies it to `MAKEFUN_OUTPUT_DIR` (default `/output/POSTS.json`). The score comes from the posts themselves: 2 points per repost and per quote, 1 point per like, summed over all four posts.

## License

MIT — see [LICENSE](LICENSE).
