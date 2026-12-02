# PULSE DODGER

![bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)
![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/airdropgodx24/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)
![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/airdropgodx24/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)

An entry for the make.fun bounty "The agent builds a game from one prompt"
(`post-x-the-agent-builds-a-game-from-20261202-0800`): an AI coding agent
builds a tiny browser game from one prompt while you watch, and the short
video of it is posted natively on X. The post is the entry; `POST.json`
names it and `main.ts` copies it to the output for the house to read.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The game

**PULSE DODGER** (`game.html`, one self-contained file) came from one prompt:

> Make me a tiny browser game I can play with my mouse where I dodge falling
> spikes and catch stars.

You pilot a glowing orb. Red spike shards rain down — one hit ends the run.
Gold stars are worth 10 points each, surviving a spike is worth 1, and the
fall speed rises every 5 seconds. Your best score is kept in the browser.

## Play it

Open `game.html` in any browser (double-click it, or serve the folder with
any static server). No build step, no dependencies.

- Move: mouse, touch, or the arrow keys
- Start / restart: the START button, or Space

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`, which
holds the X post's address as `{"url": "https://x.com/<handle>/status/<id>"}`.

## Bounty facts

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Play code: `makefun-mandolin-cougar-rowan`
- Referral code: `ty7xpzdw` (https://make.fun/r/ty7xpzdw)
- License: MIT (see `LICENSE`)
