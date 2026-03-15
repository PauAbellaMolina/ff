# ff — Focus Forest

> A cozy terminal focus environment. Block distractions, grow your forest, vibe to lo-fi.

ff turns your terminal into an immersive focus cockpit. It blocks distracting websites, tracks deep work stats, grows a braille pixel art forest that reflects your focus history, and fills your headphones with ambient soundscapes.

## Install

```bash
npm install --global ff-focus
```

Requires Node.js 18+.

## Quick Start

```bash
ff start 25m      # Start a 25-minute focus session
ff start           # Start an open-ended session
ff stop            # End the current session (with friction prompt)
ff status          # Live focus dashboard
```

## Commands

### Sessions

| Command | Description |
|---------|-------------|
| `ff start [duration]` | Start a focus session (e.g. `25m`, `1h`, `90m`) |
| `ff stop` | End current session — shows stats and requires confirmation |
| `ff status` | Live dashboard with tree growth, timer, streak, and blocked attempts |

### Forest

| Command | Description |
|---------|-------------|
| `ff forest` | View your braille pixel art forest landscape |

Trees grow based on session length:
- **< 15m** — grass/shrub
- **15–30m** — sapling
- **30–60m** — pine, birch
- **60–120m** — oak, maple
- **120m+** — cherry blossom, redwood

Abandoned sessions leave burned stumps.

### Sounds

| Command | Description |
|---------|-------------|
| `ff sounds` | Interactive sound mixer with volume faders |
| `ff sounds rain` | Quick-start a specific channel |
| `ff sounds off` | Stop all sounds |

Channels: rain, coffee shop, keyboard clicks, fireplace, white/brown/pink noise, lo-fi beats, wind, library hum.

### Blocklist

| Command | Description |
|---------|-------------|
| `ff block <domain>` | Add a domain to the blocklist |
| `ff allow <domain>` | Remove a domain (only outside sessions) |
| `ff list` | Show current blocklist |

Ships with a default blocklist (twitter, reddit, youtube, instagram, etc). Blocking works via `/etc/hosts` (requires sudo).

### Stats

| Command | Description |
|---------|-------------|
| `ff stats` | Dashboard with focus time, streaks, completion rate, and more |

### Autopilot

| Command | Description |
|---------|-------------|
| `ff autopilot` | Auto-start focus sessions when Claude Code is detected |
| `ff autopilot stop` | Stop the autopilot daemon |
| `ff autopilot status` | Check autopilot state |

## How It Works

- **Blocking** — manipulates `/etc/hosts` to block distracting domains during sessions
- **Visuals** — braille unicode characters (U+2800 block) render pixel art trees, forests, and animations
- **Audio** — layered ambient soundscapes via system audio
- **Data** — everything stored locally in `~/.ff/`
- **Friction** — stopping a session early requires typing a confirmation phrase ("burn this tree")

## Tech Stack

TypeScript, [Ink](https://github.com/vadimdemedes/ink) (React for the terminal), [Pastel](https://github.com/vadimdemedes/pastel), [Zustand](https://github.com/pmndrs/zustand)

## License

MIT
