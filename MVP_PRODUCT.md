# ff — Focus Forest

> A cozy terminal focus environment. Block distractions, grow your forest, vibe to lo-fi.

## Vision

ff turns your terminal into a beautiful, immersive focus cockpit. It blocks distracting websites, tracks your deep work stats, grows a pixel art forest that reflects your focus history, and fills your headphones with ambient soundscapes. Built for developers who live in the terminal.

The aesthetic is cozy terminal — braille unicode pixel art, smooth animations, interactive dashboards. The kind of tool people screenshot and post on Twitter.

## Core Concepts

### Focus Sessions

A focus session is a timed or open-ended period where distracting websites are blocked via `/etc/hosts` manipulation. Starting a session plants a tree seed. Completing the session grows it into a full tree in your forest. Abandoning it early leaves a burned stump.

### The Forest

Your focus history visualized as a braille pixel art landscape. Each completed session adds a tree. Longer sessions grow bigger/rarer trees. Broken sessions leave charred stumps. The forest accumulates over days, weeks, months — a living record of your discipline.

### The Soundscape

An ambient sound mixer built into the terminal. Layer rain, coffee shop chatter, keyboard clicks, fireplace crackle, and lo-fi beats. Each channel has its own pixel art volume fader. Visualizers and animations play while sounds are active.

## Tech Stack

- **Language:** TypeScript
- **CLI Framework:** Ink (React for the terminal)
- **Audio:** Node.js audio libraries (or macOS `afplay`/`sox` under the hood)
- **Blocking:** `/etc/hosts` file manipulation (requires sudo)
- **Data:** Local JSON/SQLite in `~/.ff/`
- **Art:** Braille unicode characters (U+2800 block) for pixel art rendering

## Commands

### Session Management

```
ff start [duration]     Start a focus session. Optional duration (e.g. 25m, 1h, 90m).
                        No duration = open-ended session (manual stop).
                        A tree seed is planted. Blocking activates.

ff stop                 Stop the current session. Triggers friction prompt:
                        - Shows current session stats
                        - Shows the tree that will be burned
                        - Requires typing a confirmation phrase (e.g. "i want to be distracted")
                        - If session was > 80% complete, tree is saved (partial credit)

ff status               Live focus dashboard (interactive, stays open):
                        - Animated braille art tree growing in real-time
                        - Session timer with pixel art progress bar
                        - Current streak display
                        - Blocked attempt counter
                        - Sound mixer mini-view
                        - Updates every second
```

### Forest

```
ff forest               View your full forest as a wide braille pixel art landscape.
                        Scrollable. Shows all trees planted over time.
                        Burned stumps visible among healthy trees.
                        Daily / weekly / monthly view toggles.
```

Tree types based on session duration:

- < 15m: grass/shrub
- 15-30m: small sapling
- 30-60m: medium tree (pine, birch)
- 60-120m: large tree (oak, maple)
- 120m+: rare tree (cherry blossom, ancient oak, redwood)

Tree states:

- Growing: animated during active session
- Healthy: completed session
- Burned: abandoned session (charred stump with smoke wisps)

### Sounds

```
ff sounds               Open the interactive sound mixer panel.
                        Pixel art UI with volume faders per channel.
                        Animated visualizers (EQ bars, waveforms).
                        Sounds can be mixed and layered.

ff sounds rain          Quick-start a specific sound.
ff sounds lofi          Quick-start lo-fi beats.
ff sounds off           Stop all sounds.
```

Sound channels:

- Rain (light, heavy, thunderstorm)
- Coffee shop ambiance
- Keyboard/mechanical typing
- Fireplace crackle
- White/brown/pink noise
- Lo-fi beats (bundled loops or stream)
- Wind / nature
- Library / quiet room hum

### Stats

```
ff stats                Detailed stats dashboard with pixel art charts:
                        - Time focused: today, this week, this month, all-time
                        - Sessions completed vs abandoned
                        - Current streak (consecutive days with 1+ session)
                        - Longest streak
                        - Total trees planted / burned
                        - Blocked site attempts (with ranking of most-attempted sites)
                        - Average session length
                        - Best focus day
```

### Blocklist Management

```
ff block <domain>       Add a domain to the blocklist.
ff allow <domain>       Remove a domain from the blocklist (only works outside sessions).
ff list                 Show current blocklist.
```

Default blocklist (ships with ff):

- twitter.com / x.com
- reddit.com
- youtube.com
- instagram.com
- facebook.com
- tiktok.com
- news.ycombinator.com
- netflix.com
- twitch.tv
- threads.net
- linkedin.com (feed is distracting)
- discord.com

Domains are blocked with their `www.` variants automatically.

### Autopilot

```
ff autopilot            Start the autopilot daemon.
                        Watches for Claude Code sessions (detects active claude processes).
                        Automatically starts a focus session when Claude Code is detected.
                        Automatically stops when Claude Code exits (with grace period).
                        Runs in the background.

ff autopilot stop       Stop the autopilot daemon.
ff autopilot status     Check if autopilot is running and what it's watching.
```

Detection method for MVP:

- Poll for running `claude` processes
- When detected: auto-start a focus session (no duration limit)
- When process exits: wait 5 minutes, then end session if no new claude process appears
- Log autopilot events to `~/.ff/autopilot.log`

## Data Storage

All data stored locally in `~/.ff/`:

```
~/.ff/
  config.json           User preferences (default session duration, friction level, etc.)
  blocklist.txt         One domain per line
  sessions.json         Session history (start, end, duration, completed, tree type)
  forest.json           Forest state (tree positions, types, states)
  sounds/               Bundled sound files (loops)
  autopilot.log         Autopilot daemon logs
```

## Pixel Art & Animation System

All visual rendering uses braille unicode characters (U+2800-U+28FF). Each character cell encodes a 2x4 dot grid, giving pseudo-pixel resolution.

Art assets needed for MVP:

- 5+ tree types at 3 growth stages each (seed, growing, full)
- 1 burned stump with smoke animation
- Sound mixer faders and EQ visualizer
- Progress bars and stat charts
- Forest landscape elements (ground, hills, sky)
- Lo-fi player scene (animated)

Animation approach:

- Ink's React-style re-rendering handles frame updates
- Tree growth: interpolate between growth stages over session duration
- Smoke wisps: 2-3 frame loop on burned stumps
- EQ visualizer: reactive to audio levels or simulated
- Falling leaves / ambient particles for forest view

## Friction System

When user runs `ff stop` during an active session:

1. Show session stats (time focused, how close to completion)
2. Show the current tree and what it will become (healthy vs burned)
3. Display a random phrase the user must type exactly to confirm:
   - "i want to be distracted"
   - "my focus can wait"
   - "i choose to stop"
   - "burn this tree"
4. If session was > 80% complete, offer to "save the tree" and end gracefully

## Non-Goals for MVP

These are explicitly out of scope but noted for future versions:

- App blocking (only websites via /etc/hosts)
- Git branch-based auto sessions
- Location-based triggers
- Scheduled / recurring sessions
- Keystroke tracking
- Claude API token consumption tracking
- Context switch detection
- Seasonal forest themes
- Multiplayer / shared forests
- Mobile companion app
- Browser extension integration
- Pomodoro mode (built-in work/break cycles)

## Future Vision (Post-MVP)

- **Git awareness:** auto-start sessions when on feature branches, pause on main
- **Location triggers:** focus mode when at office/desk (via network SSID or IP)
- **Keystroke heatmaps:** beautiful pixel art visualization of typing activity
- **Claude integration:** track prompts, tokens, cost — correlate with focus time
- **Context switch penalty:** detect cmd+tab frequency, affect tree health
- **Seasonal themes:** winter forest, autumn leaves, spring blossoms, summer sun
- **Achievements:** unlock tree types, forest decorations, sound packs
- **Export:** render forest as PNG/SVG for sharing
- **Pomodoro mode:** built-in 25/5 cycles with auto break sounds
