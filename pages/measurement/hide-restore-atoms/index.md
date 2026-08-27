# Viewer Tools: Hide & Restore Atoms

Sometimes the fastest way to see what you need is to temporarily remove atoms that are in the way — without deleting anything from the structure. The **Hide** and **Restore** buttons, right next to Distance/Angle/Clear in the Measure toolbar, do exactly that.

- **Hide mode** — click an atom in the 3D view to hide it. Hidden atoms are rendered as translucent, colored "ghosts" at their true position for as long as Hide or Restore mode is active, so you always have visual context for what's missing.
- **Restore mode** — click a ghost to bring that atom back.
- <kbd>Shift</kbd>+drag a rectangle in either mode to hide or restore several atoms at once.
- **Long-press** (or touch-and-hold) the **Restore** button to open a **Restore All / Cancel** popover — the bulk "start over" path, separate from restoring atoms one at a time.

Hide and Restore are deliberately kept as two separate modes rather than one merged toggle, specifically so that a Restore-mode drag can never accidentally hide a real atom sitting in the same rectangle, and vice versa.

<img src="hide_mode_scene.png" alt="Hide mode active, showing hidden atoms as translucent ghosts in the 3D view" width="700">

## Good to know

- Hiding is purely visual — it never changes the underlying structure data, and hidden atoms are still included when you export or share the structure.
- Hidden state follows the atom through everything else: colors, forces/spins, cut-plane immunity, and trajectory playback all stay in sync.
- Leaving both Hide and Restore mode (switching to Distance, Angle, or closing the toolbar) hides the ghost rendering again — your hidden atoms stay hidden, they just stop showing as translucent ghosts.

## How to use it

1. Open the **Measure** panel and click **Hide**.
2. Click an atom (or <kbd>Shift</kbd>+drag a rectangle) to hide it — it turns into a translucent ghost.
3. Click **Restore** to switch modes, then click a ghost (or <kbd>Shift</kbd>+drag) to bring individual atoms back.
4. Long-press **Restore** for the **Restore All** popover if you want to bring everything back at once.

<img src="restore_all_popover.png" alt="Restore mode with the Restore All / Cancel popover open" width="700">

> **Note:** Hide/Restore uses the same click-to-select interaction as Distance/Angle measuring, so switching between them always clears whatever measurement was in progress.

> **Shortcuts:** Unlike Distance mode (<kbd>Space <span class="key-sep">+</span> D</kbd>) and Angle mode (<kbd>Space <span class="key-sep">+</span> G</kbd>), Hide and Restore currently have no dedicated keyboard shortcut — use the toolbar buttons. See [Keyboard Shortcuts](#basics/keyboard-shortcuts) for everything that does have one.
