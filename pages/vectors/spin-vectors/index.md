# Vectors: Spin Vectors

CrysViz can also visualise per-atom magnetic spin/moment data as arrows, when it's available in the loaded file (for example from a spin-polarized VASP `OUTCAR`) — or entered manually. Turning the display on/off lives in the Features panel; everything about *how* the arrows look, and where the data comes from, lives in the dedicated Spins panel.

## Spins panel controls

The Spins panel largely mirrors the [Forces panel](#vectors/force-vectors) — the same **Global Scaling**, **Log length**, **Arrow Size**, **Species Visibility** grid, **Color Map** (None, Direction Map, Plus-Minus Map, or a scientific colormap), **Log Scale**, **Auto Range**, and draggable **Color bar** — with a few differences specific to spin data:

- Unlike forces, **linear-mode** arrow length is directly proportional to raw magnitude (uncompressed) — only switching on **Log length** compresses it into a fixed visible range, since a spin's magnitude is itself a physically meaningful, human-readable quantity.
- A spin small enough to be visually negligible after scaling isn't drawn at all — the opposite of Force Vectors, where even a tiny force always gets a minimum-length arrow.
- **Spin Source** — `From Structure` (default, uses whatever was parsed from the file) or `Manual`.
- **Manual Spin Vectors** — a free-text box, one spin per line as `x y z [scale] [color]` (color as a CSS name or `#rrggbb`); malformed lines are silently skipped.
- **Current Spins/Forces** — a read-only live dump of whichever spin list is currently active.
- **Draw** — renders the Manual textarea's vectors without touching the structure's own spin data (only active when Source is Manual).
- **Overwrite Structure** — replaces the structure's actual spin data with the manual entries (any atom not covered gets a zero-vector default). This is a destructive edit to the in-memory structure.
- **Restore** — replaces the structure's spin data with the as-loaded original, undoing any manual overwrite.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd> — toggle **Show Spins** (the master on/off switch, in the Features panel) without opening any panel.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd> — open the Spins configuration panel described above.
- Spin Source, Color Map, Log Scale, Auto Range, Draw, Overwrite Structure, and Restore have no dedicated shortcut.

## How to use it

1. Load a structure/trajectory that includes spin data, or plan to enter it manually.
2. Enable **Show Spins** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd>), then open the Spins panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd>) to adjust scale, size, color, and per-species visibility.
3. To enter spins by hand, switch **Spin Source** to Manual, type your vectors, and click **Draw** — or **Overwrite Structure** to make them the structure's actual spin data (use **Restore** to undo).
4. Step through or play the trajectory to see the spin configuration evolve.

> **Note:** Forces, spins, and volumetric fields *can* all be shown at once — CrysViz just displays a small warning banner when Forces and Spins are both active as arrows, since it can be hard to tell them apart at a glance. It's a visual heads-up, not an enforced exclusivity.

<img src="spins_panel.png" alt="The Spins panel" width="380">
