# Viewer Tools: Distances & Angles

The Measure toolbar lets you click atoms directly in the 3D view to measure geometry, without leaving the viewer. It has two measuring modes:

- **Distance** — click two atoms in sequence. On the second click, CrysViz draws a dashed line between them with a floating label showing the distance (in Å, 3 decimal places).
- **Angle** — click three atoms in sequence: first endpoint, then the **vertex**, then the second endpoint. On the third click, CrysViz draws two dashed lines from the vertex and a label at the vertex showing the angle (in degrees).

Each mode always collects exactly that many atoms before completing — there's no partial state to lose track of. Clicking on empty space (missing every atom) clears whatever selection was in progress. You can pick the *same* source atom twice via two different periodic images, which is how you measure across a cell boundary.

## Removing measurements

There's no separate "delete" mode — hover over any measurement's own label and a small **×** button appears; click it to remove just that one. **Clear All** (an immediate action, not a mode) removes every measurement in the scene at once.

## Mode behavior

Clicking a mode button toggles it — click the same button again to turn measuring off. Switching between Distance, Angle, or [Hide/Restore](#measurement/hide-restore-atoms) always clears whatever atom selection you had in progress, so a half-finished measurement never carries over into a different mode. While Distance or Angle mode is active, double-clicking an atom to open its row in the Structure panel is suppressed — two measurement clicks close together would otherwise be indistinguishable from a double-click.

## Shortcuts

- <kbd>Space <span class="key-sep">+</span> D</kbd> — toggle Distance mode.
- <kbd>Space <span class="key-sep">+</span> G</kbd> — toggle Angle mode.
- Hide/Restore, Clear All, and the individual measurement **×** button have no dedicated shortcut — use the toolbar directly.

## How to use it

1. Open the Measure toolbar and choose **Distance** (<kbd>Space <span class="key-sep">+</span> D</kbd>) or **Angle** (<kbd>Space <span class="key-sep">+</span> G</kbd>).
2. Click the relevant atoms in the 3D view in order (two for a distance, three for an angle — vertex second).
3. The measured value appears as a label in the scene; hover it and click **×** to remove just that measurement.
4. Use **Clear All** to remove every measurement at once.

> **Note:** Measurements track their source atoms, not a frozen position — they stay correct automatically as a trajectory plays or a supercell rewraps. They're saved identically in a `.crysviz` file and a share link — see [Export & Share Links](#sharing-export/export-share).

<img src="measure_toolbar.png" alt="The measurement toolbar: Distance, Angle, Clear, Hide, Restore" width="480">
