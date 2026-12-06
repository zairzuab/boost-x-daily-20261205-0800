# Four make.fun stories on X

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Entry rank](https://make.fun/badge/boost-x-daily-20261205-0800/zairzuab/boost-x-daily-20261205-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Entry reward](https://make.fun/badge/boost-x-daily-20261205-0800/zairzuab/boost-x-daily-20261205-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

This entry brings together four quote posts by @gndrngaz17 boosting make.fun's newest posts on X: Arnold Huamanchauca's trading dashboard, Jacky Chou's LocalRank, Nick Baumeyer's NFL draft game, and Jonny Miller's Stateshift.

The root `POSTS.json` is the entry manifest, listing the four published quote-post URLs in the story order above. The program copies its bytes unchanged to the output directory without network access or dependencies.

## Run it

Use Node.js 22.18 or later:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

A successful run exits 0 and writes `out/POSTS.json`. Without environment overrides, the source directory is `/bot` and the output directory is `/output`.

Built for [make.fun](https://make.fun/?ref=3jbcqfgw).
