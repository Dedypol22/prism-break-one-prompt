![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)
![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Dedypol22/prism-break-one-prompt/rank.svg)
![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Dedypol22/prism-break-one-prompt/reward.svg)

# PRISM BREAK — a game built from one prompt

An AI agent built this tiny browser game from a single prompt, on camera,
for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

## The prompt

> Build me a tiny browser game: a neon brick-breaker — bounce the ball,
> shatter every brick, and clear the level. One HTML file, no libraries.

## How to play

Open [`game/index.html`](game/index.html) in any browser — no build step,
no dependencies.

- Move the mouse, drag, or use the ← → arrow keys to slide the paddle.
- Click, tap, or press Space to launch the ball.
- Shatter every brick to clear the level. Bricks broken in a row without
  the ball touching the paddle build a combo multiplier (×2, ×3, …), and
  each brick pays 10 × combo points. Clearing a level adds 500.
- You have 3 lives. Later levels add brick rows and a faster ball.

Add `?demo=1` to the URL to watch the built-in demo AI play by itself.

## Entry program

`main.ts` (Node 22, standard library only) validates `POST.json` — its
`url` field must be an X post URL of the form
`https://x.com/<handle>/status/<id>` — and copies it to the output
directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). Paths resolve from
the program's own directory, so it runs from any working directory:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
