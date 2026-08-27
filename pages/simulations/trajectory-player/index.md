# Simulations: Trajectory Player

Load a VASP `OUTCAR` or a Quantum Espresso `vc-relax` output and CrysViz will treat it as a trajectory — a sequence of frames from a molecular dynamics run or a structural relaxation. The Trajectory panel only appears for a structure with more than one frame; single-frame structures don't show it at all.

## Controls

- **⏮ / ⏭ Step Back / Step Forward** — move by the current **Frame Step** (default 1), clamped at the first/last frame — stepping never wraps around.
- **▶ / ⏸ Play / Pause** — auto-advances at the selected speed; disabled entirely for a single-frame structure. Unlike stepping, **playback always loops** — advancing past the last frame wraps back to frame 0.
- **Speed** — 0.5s / 0.2s (default) / 0.1s / 0.05s per frame. Changing it while playing restarts the timer immediately at the new speed.
- **Frame Step** — how many frames each Step-Back/Step-Forward/auto-play tick advances, not just ±1.
- **Frame slider** — scrub directly to any frame; grabbing it pauses playback first.
- **Frame indicator** — a plain "Frame: *n*/*total*" readout.

Forces, spin, and stress (where available) update per frame alongside the structure — and are cleanly removed if a given frame's data doesn't include them, even if the previous frame's did.

> **Gotcha:** The player's current frame index isn't reset when you switch to a *different* multi-frame file in the File Browser — if the new trajectory happens to be shorter, the slider range adjusts, but you may land on the same frame *number* rather than restarting at frame 0. Use Step Back or the slider to jump to the start if that matters.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> →</kbd> / <kbd>Shift <span class="key-sep">+</span> ←</kbd> — step to the next/previous frame (works from anywhere, not just while the Trajectory panel is focused).
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> — open the Trajectory panel.
- Play/Pause, Step Back/Forward, Speed, and Frame Step have no dedicated shortcut of their own — only the frame-stepping shortcuts above and the panel-open shortcut do.

## How to use it

1. Load an `OUTCAR` or QE `vc-relax` output file.
2. Open the Trajectory panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>) — it appears automatically once it detects multiple frames.
3. Use the playback controls to step (<kbd>Shift <span class="key-sep">+</span> →</kbd>/<kbd>Shift <span class="key-sep">+</span> ←</kbd>) or animate through the trajectory, adjusting **Speed** and **Frame Step** to taste.

> **Note:** Very long MD trajectories can exceed your browser's memory limits. An updated trajectory player for larger/longer runs is planned. There's no image/video export built into this panel specifically — for saving a frame as an image, see [Export & Share Links](#sharing-export/export-share).

<img src="trajectory_player.png" alt="The Trajectory player: transport controls, frame counter, speed and step" width="420">
