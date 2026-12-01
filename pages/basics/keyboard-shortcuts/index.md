# Basics: Keyboard Shortcuts

Almost everything in CrysViz can be driven from the keyboard, without ever touching the windows. Shortcuts are organised into four tiers by modifier combo — the more frequently an action is used, the fewer modifiers it needs. Space isn't a real browser modifier, so it only counts while held down together with another key — it does nothing by itself outside a text field. Ctrl/Cmd are never used as shortcut modifiers, since those combinations are already claimed by the browser or OS on both Windows/Linux and macOS — with one exception: <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd> on a Mac) opens CrysViz's [functionality search](#basics/functionality-search), which finds any window, button or setting; press it again while the search is open for the browser's own find-in-page.

The tables below list every shortcut exactly as it appears in the app's own Keyboard Shortcuts help modal (grouped by function, in the app's own order — not alphabetised). One group takes no modifier at all: the **Camera · mouse over structure** keys, listed in the Shift column, work only while the mouse pointer is over the 3D view, where <kbd>X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> or <kbd>A</kbd> / <kbd>B</kbd> / <kbd>C</kbd> hold the mouse rotation to that Cartesian or lattice axis, <kbd>Space <span class="key-sep">+</span> X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> to the screen axis as it is when pressed (x to the right, y up, z out of the screen), and <kbd>R</kbd> frees it again (see [Camera & Navigation](#visual/camera-navigation)); elsewhere a plain letter does nothing.

<div class="shortcut-tiers">

<div class="shortcut-tier-card">

### Shift + key
<span style="color:var(--text-muted); font-size:0.85rem;">Camera alignment, rotation about one axis, navigation, and this help modal itself.</span>

<table class="shortcut-table">
<tr class="shortcut-group-row"><td colspan="2">Camera</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> X</kbd></td><td>View X axis</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Y</kbd></td><td>View Y axis</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Z</kbd></td><td>View Z axis</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> A</kbd></td><td>View lattice a</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> B</kbd></td><td>View lattice b</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> C</kbd></td><td>View lattice c</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> R</kbd></td><td>Reset camera view</td></tr>
<tr class="shortcut-group-row"><td colspan="2">Camera · mouse over structure</td></tr>
<tr><td><kbd>X</kbd></td><td>Rotate about X only</td></tr>
<tr><td><kbd>Y</kbd></td><td>Rotate about Y only</td></tr>
<tr><td><kbd>Z</kbd></td><td>Rotate about Z only</td></tr>
<tr><td><kbd>A</kbd></td><td>Rotate about a only</td></tr>
<tr><td><kbd>B</kbd></td><td>Rotate about b only</td></tr>
<tr><td><kbd>C</kbd></td><td>Rotate about c only</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> X</kbd></td><td>Rotate about screen x</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> Y</kbd></td><td>Rotate about screen y</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> Z</kbd></td><td>Rotate about screen z</td></tr>
<tr><td><kbd>R</kbd></td><td>Free rotation</td></tr>
<tr class="shortcut-group-row"><td colspan="2">Navigation</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> ↑</kbd></td><td>Next structure</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> ↓</kbd></td><td>Previous structure</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> →</kbd></td><td>Next step</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> ←</kbd></td><td>Previous step</td></tr>
<tr class="shortcut-group-row"><td colspan="2">Other</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> "+"</kbd></td><td>Add Structure</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> H</kbd></td><td>Show this help</td></tr>
</table>

</div>

<div class="shortcut-tier-card">

### Space + key
<span style="color:var(--text-muted); font-size:0.85rem;">The Structure window's formula box and tabs, plus measuring mode.</span>

<table class="shortcut-table">
<tr class="shortcut-group-row"><td colspan="2">Structure</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> S</kbd></td><td>Structure: toggle formula box</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> A</kbd></td><td>Structure: Atoms</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> B</kbd></td><td>Structure: Bonds</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> P</kbd></td><td>Structure: Polyhedra</td></tr>
<tr class="shortcut-group-row"><td colspan="2">Measuring</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> D</kbd></td><td>Distance mode</td></tr>
<tr><td><kbd>Space <span class="key-sep">+</span> G</kbd></td><td>Angle mode</td></tr>
</table>

</div>

<div class="shortcut-tier-card">

### Shift+Space + key
<span style="color:var(--text-muted); font-size:0.85rem;">Feature toggles — flip a switch without opening any window.</span>

<table class="shortcut-table">
<tr class="shortcut-group-row"><td colspan="2">Toggles</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> A</kbd></td><td>Show Atoms</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> B</kbd></td><td>Show Bonds</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> N</kbd></td><td>Neighbour Bonds</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> R</kbd></td><td>Complete Rings &amp; Fragments</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd></td><td>Show Forces</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd></td><td>Show Spins</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd></td><td>Show Polyhedra</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> C</kbd></td><td>Complete Polyhedra</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd></td><td>Show Volumetric Field</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> L</kbd></td><td>Show Planes</td></tr>
<tr class="shortcut-group-row"><td colspan="2">Other</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> "+"</kbd></td><td>Modify Structure</td></tr>
</table>

</div>

<div class="shortcut-tier-card">

### Shift+Alt + key
<span style="color:var(--text-muted); font-size:0.85rem;">Open a specific window directly — the longest combo, for the least frequent action.</span>

<table class="shortcut-table">
<tr class="shortcut-group-row"><td colspan="2">Windows</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd></td><td>Files</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> U</kbd></td><td>Features</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd></td><td>Atomistic</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd></td><td>Trajectory</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> C</kbd></td><td>Comparison</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd></td><td>Forces</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd></td><td>Spins</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd></td><td>Volumetric Field</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd></td><td>Crystal Planes</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> X</kbd></td><td>Cell & Supercell</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd></td><td>Symmetry</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd></td><td>Visual</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> E</kbd></td><td>EOS Fitting</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> Q</kbd></td><td>Energy Landscape</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> J</kbd></td><td>Custom User Settings</td></tr>
<tr><td><kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd></td><td>Settings</td></tr>
</table>

</div>

</div>

## Good to know

- **Every binding is customizable.** Click any shortcut in the in-app help table to rebind it: press the new key combo, or Escape to cancel. A combo that's already used elsewhere is rejected with an "Already used" flash (not silently reassigned) — to reuse its keys, first clear the conflicting shortcut with its **×**. Unbound rows show "None".
- **Physical key position, not layout glyph.** Shortcuts match the physical key (US, German QWERTZ, and Swedish keyboards all land on the same finger position), with two exceptions: <kbd>Y</kbd>/<kbd>Z</kbd> are matched by character (German swaps their physical position), and <kbd>"+"</kbd> matches both the US/UK Equal key and the dedicated German/Nordic + key.
- A keyboard-triggered action briefly flashes the button or window it acted on, to show what happened.
- Customised bindings are saved automatically (in the browser's local storage) and are included in the combined settings JSON exported by the [Custom User Settings](#colors-colormaps/custom-defaults) window, which also has its own **Reset to Defaults** button for shortcuts.
- On macOS, the help modal shows modifier glyphs (⇧⌥) instead of spelled-out names, matching the platform convention; the tables above use the spelled-out Windows/Linux form.
- Not everything has a shortcut — the Bonds, Polyhedra, Focus Regions, Lattice Analysis and Phonons windows and the Selection Inspector, Download / Share / image export, the theme switch, and the Hide/Restore toolbar buttons are mouse/touch only. Individual pages call this out where relevant.

## How to use it

1. Click the **⌨** button next to the theme switch (or press <kbd>Shift <span class="key-sep">+</span> H</kbd>) to open the **Keyboard Shortcuts** help modal; its **i** button reveals a short explanation of the tiers.
2. Browse the four columns — Shift, Space, Shift+Space, Shift+Alt — grouped by function, matching the tables above.
3. Click any key combo to rebind it, or the **×** next to it to clear it entirely.
4. Use **Reset to Defaults** at the bottom to restore every shortcut at once if the customisations get out of hand.

<img src="shortcuts_modal.png" alt="The Keyboard Shortcuts help modal with its four columns Shift, Space, Shift+Space and Shift+Alt; the Shift column holds the Camera group, the Camera · mouse over structure group with X, Y, Z, A, B, C, Space + X, Space + Y, Space + Z and R, then Navigation and Other" width="1018">

> **Note:** Shortcuts are suppressed while typing in any text field, dropdown, or textarea, so they never interfere with entering values.
