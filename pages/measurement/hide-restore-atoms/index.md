# Viewer Tools: Hide & Restore Atoms

Sometimes the fastest way to see a feature of a structure is to remove the atoms in front of it for a while — without deleting anything from the structure. The **Hide** and **Restore** buttons, right next to Distance/Angle/Clear in the Measure toolbar, do exactly that.

- **Hide mode** — click an atom in the 3D view to hide it. Hidden atoms are rendered as translucent, coloured "ghosts" at their true position for as long as Hide or Restore mode is active, so the context of what is missing stays visible. A click hides the visible atom under the cursor: an atom at opacity 0, one cut away by a crystal plane, or one inside an opaque polyhedron cannot be hidden by a click (see [Selecting Atoms ▸ What a double-click picks](#measurement/selecting-atoms)).
- **Restore mode** — click a ghost to bring that atom back.
- <kbd>Shift</kbd>+drag a rectangle in either mode to hide or restore several atoms at once (a Hide-mode rectangle only affects real atoms, a Restore-mode rectangle only ghosts).
- **Long-press** (or touch-and-hold) the **Restore** button to switch to Restore mode and open a **Restore All / Cancel** popover — the bulk "start over" path, separate from restoring atoms one at a time.

Hide and Restore are deliberately kept as two separate modes rather than one merged toggle, specifically so that a Restore-mode drag can never accidentally hide a real atom sitting in the same rectangle, and vice versa.

<img src="hide_mode_scene.png" alt="Hide mode active in C₃N₄ with six C atoms hidden: the hidden atoms are drawn as translucent ghosts, and the formula reads C6N16 (22 Atoms)" width="978">

## Good to know

- Hiding is purely visual — it never changes the underlying structure data, and hidden atoms are still included when the structure is exported or shared.
- Hidden state follows the atom through everything else: colours, forces/spins, bonds, polyhedra, cut-plane immunity, and trajectory playback all stay in sync. Hidden atoms are also left out of symmetry analysis.
- Leaving both Hide and Restore mode (switching to Distance, Angle, or turning the mode off) hides the ghost rendering again — the hidden atoms stay hidden, they just stop showing as translucent ghosts.

## How to use it

1. Open the **Measure** toolbar and click **Hide** (the crossed-eye icon).
2. Click an atom (or <kbd>Shift</kbd>+drag a rectangle) to hide it — it turns into a translucent ghost.
3. Click **Restore** to switch modes, then click a ghost (or <kbd>Shift</kbd>+drag) to bring individual atoms back.
4. Long-press **Restore** for the **Restore All** popover to bring everything back at once.

<img src="restore_all_popover.png" alt="After a long press on Restore: Restore mode active (the Restore button outlined) and the Restore All / Cancel popover open under it" width="978">

> **Note:** Hide/Restore uses the same click-to-select interaction as Distance/Angle measuring, so switching between them always clears whatever measurement was in progress.

> **Shortcuts:** Unlike Distance mode (<kbd>Space <span class="key-sep">+</span> D</kbd>) and Angle mode (<kbd>Space <span class="key-sep">+</span> G</kbd>), Hide and Restore currently have no dedicated keyboard shortcut — use the toolbar buttons. See [Keyboard Shortcuts](#basics/keyboard-shortcuts) for everything that does have one.
