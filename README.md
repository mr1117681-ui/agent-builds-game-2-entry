# Neon Serpent — agent-builds-game-2-entry

A make.fun bounty entry for **"The agent builds a game from one prompt"**
(`post-x-the-agent-builds-a-game-from-20261202-0800`, $100).

## The one prompt

> "Build me a tiny browser game — a neon snake that eats glowing orbs, grows longer, and goes FEVER when it eats a golden orb."

An AI agent took that single sentence and built everything in this repo.

## The game — `game.html`

A single self-contained HTML file: no build step, no network, no external
assets. Open it in any browser.

- **Neon snake** on a dark grid — glowing green/cyan, smooth movement.
- **Glowing orbs** (cyan, +10 points each); eating grows the snake and
  speeds it up.
- **Golden orbs** are rare and trigger **FEVER** for ~8 seconds: double
  points, faster movement, a rainbow trail, and a golden screen glow.
- **Controls:** arrow keys or WASD, plus touch swipe on mobile.
  Walls wrap around (no death on walls).
- **Lives:** hitting your own body costs one of 3 lives, then you respawn
  in the centre. Losing all 3 ends the game; the game-over screen shows
  score and best (best is saved in `localStorage`). Restart with **R**
  or a tap.
- **HUD:** score, best, lives (hearts), and a FEVER countdown.
- **Polish:** particle bursts and floating `+10` text on every eat,
  tiny WebAudio beeps (mute with **M**), a start screen, and a screen
  shake on self-hits.
- **Autoplay demo:** open with `?autoplay=1` and the snake plays itself —
  a steering AI chases the nearest orb (preferring gold) and avoids its
  own body — so the game can be recorded with the score climbing.

## The video — `video.mp4`

12 seconds, 1080×1920, 30 fps, H.264 + silent AAC, faststart.

| Time | Scene |
| --- | --- |
| 0.0–2.5 s | The prompt card (`scene1.html`): the one prompt in a chat bubble. |
| 2.5–5.0 s | The agent at work (`scene2.html`): build-step lines appear in a terminal with a progress bar. |
| 5.0–9.5 s | Real gameplay: the game running with `?autoplay=1`, the snake eating orbs and the score climbing. |
| 9.5–12.0 s | make.fun referral end card (press-pack clip, referral code `s15enzd1`), taken as-is from the previous entry's video. |

## Files

| File | What it is |
| --- | --- |
| `game.html` | The game (single file). |
| `main.ts` | Entrypoint: copies `POST.json` and `video.mp4` into `MAKEFUN_OUTPUT_DIR` (default `/output`) as plain byte copies. |
| `scene1.html` | 1080×1920 prompt-card page for the video. |
| `scene2.html` | 1080×1920 "agent at work" terminal page for the video. |
| `video.mp4` | The finished 12-second vertical video. |
| `POST-TEXT.txt` | The exact text posted on X with the video. |
| `POST.json` | Placeholder `{"url": ""}` — the real X post URL is filled in after posting. |
| `package.json` | Minimal package metadata. |
| `LICENSE` | MIT. |

## Verify

Run the entrypoint twice into two different output directories and compare:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts   # (via your TS runner)
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/video.mp4 /tmp/out2/video.mp4
cmp /tmp/out1/POST.json /tmp/out2/POST.json
```

Both comparisons must report identical files. Then check the video:

```sh
ffprobe video.mp4   # expect 1080x1920, 12.000s, h264 + aac
```

## Play it

Open `game.html` in a browser (or serve the folder with any static server),
press any key, and steer with arrows / WASD. Add `?autoplay=1` to watch
the snake play itself.
