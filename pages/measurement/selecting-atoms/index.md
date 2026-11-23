# Viewer Tools: Selecting Atoms

Several features start from a **selection** of atoms made in the 3D view: bulk restyling in the Structure window, copying coordinates, the [Selection Inspector](#measurement/selection-inspector), [Focus Regions](#visual/focus-regions), fitting a [crystal plane](#visual/crystal-planes) through atoms, and the **Only selected** filter of the [Modify Structure](#loading-structures/add-atoms-structures) editor. Bonds and polyhedra can be selected as well, for restyling them together. Selection works whenever no measuring, hide or restore mode is active; turning one of those tools on keeps the selection but takes its glow off until the tool is off again (see [Distances & Angles ▸ Mode behaviour](#measurement/distances-angles)).

## Making a selection

- **Double-click** an atom — selects it and opens its row in the Structure window (double-click it again to deselect; double-click empty space to clear the selection).
- <kbd>Shift</kbd> + double-click — adds the atom to the selection.
- <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + double-click — toggles the atom in or out of the selection.
- <kbd>Shift</kbd> + drag a rectangle (mouse only) — a **marquee** that adds every atom whose centre lies inside it, including atoms hidden behind others.

Double-clicking a **bond** selects it and opens its row in the Bonds tab; double-clicking a **polyhedron** selects it and opens its row in the Poly tab. <kbd>Shift</kbd> + double-click adds a bond or polyhedron to the picked set, and <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + double-click toggles one, so a set of bonds or of polyhedra can be built the same way as a set of atoms. While **Link colors of periodic copies** is on, a picked bond or polyhedron stands for all its periodic copies: one double-click on a bond that is drawn twice reads *2 bonds selected*.

### What a double-click picks

A double-click picks what is visible under the cursor:

- An atom at opacity 0, or one cut away by a [crystal plane](#visual/crystal-planes), cannot be picked.
- A bond in front of an atom wins over the atom behind it; whichever of the two is nearer is picked.
- An opaque polyhedron hides the atoms inside it: double-clicking it picks the polyhedron, not its centre atom. A see-through polyhedron hides nothing: its corner and centre atoms can still be picked through its faces, and the polyhedron itself is picked only where no atom or bond lies under the cursor.

The measure tools and Hide mode pick atoms by the same rules (bonds do not get in their way there). The marquee is a screen rectangle and does not follow them: it also takes atoms behind others.

## The selection bar

Whenever atoms, bonds or polyhedra are selected, the Structure window shows a **selection bar** at the top. A plain double-click opens the Structure window at the picked row; <kbd>Shift</kbd>/<kbd>Ctrl</kbd> double-clicks and the marquee never open it, but if it is already showing they fold its per-atom lists once the selection grows to two or more atoms, so the bar is in view (otherwise open it with <kbd>Space</kbd> + <kbd>S</kbd>). The bar holds:

- Three tabs, **Atoms (n)**, **Bonds (n)** and **Polyhedra (n)**, that decide which part of the selection glows and is edited (see below).
- A summary such as `4 selected · C×2, N×2`.
- **Inspect** — opens the [Selection Inspector](#measurement/selection-inspector) on the selected atoms.
- **Coordinates** — expands **Fractional** and **Cartesian (Å)** tables of the selected atoms with all three coordinates, x, y and z (fractional to 5 decimals, Cartesian to 4), each with a **Copy** button. The copied text has 8 decimals and is tab-separated, so it pastes straight into a spreadsheet as columns.
- **Save** — keeps the selection under a name (see **Saved selections** below).
- **Clear** — empties the selection.
- A **Color** pie-dot swatch (bulk colour picker with its own Reset), and **Alpha** (0–1) and **Size** sliders applied to every selected atom at once; **Reset** restores their colour, alpha and size. The bar honours **Link colors of periodic copies**.

<img src="selection_bar.png" alt="The selection bar at the top of the Structure window: the Atoms (4), Bonds (6) and Polyhedra (0) tabs, the summary 4 selected · C×2, N×2 with Inspect, Coordinates and Clear, the Color, Alpha and Size controls, and the Saved selections block with one entry, C3 group (4 atoms)" width="318">

### Atoms, Bonds and Polyhedra tabs

- **Atoms** — the selected atoms glow, and Color, Alpha and Size apply to them.
- **Bonds** — the bonds between the selected atoms (between their periodic copies too) glow instead of the atoms, and **Color**, **Alpha** and **Size** apply to these bonds; **Reset** returns them to the defaults of their element pair.
- **Polyhedra** — the polyhedra centred on the selected atoms, and the cages whose corners are all selected, glow; **Color** and **Alpha** apply to them, and **Reset** returns them to their category style.

The numbers in the tab names count each set. **Atoms** brings the atom selection back. For a set of bonds or polyhedra picked directly in the 3D view, the bar opens on that set (*4 bonds selected*), and its **Atoms** tab selects the atoms of the picked bonds (their ends) or polyhedra (their centres and corners) instead.

<img src="selection_bonds.png" alt="The Bonds (6) tab of the selection bar: the six bonds between the four selected atoms glow pale yellow in the scene, and the bar reads 6 bonds between the selected atoms, with Color, Alpha and Size for these bonds" width="685">

### Saved selections

**Save** keeps the current selection under a name, together with the bonds or polyhedra of the active tab. A name field opens in the bar with a suggested name (*Selection*, then *Selection 2*, …); <kbd>Enter</kbd> or **OK** saves, <kbd>Esc</kbd> or **Cancel** leaves it. Once a structure has a saved selection, the bar has a **Saved selections** block:

- The dropdown lists the saved selections of the structure with their atom count, e.g. *C3 group (4 atoms)*. Choosing one selects the same atoms again and shows the tab it was saved with.
- **Show** — selects the chosen saved selection again (for example after **Clear**).
- **Save** — saves the current selection as a new entry.
- **Update** — replaces the chosen entry with the current selection, keeping its name.
- **Add** — adds the atoms of the chosen entry to the current selection.
- **Rename** and **Delete** — rename or remove the chosen entry.

Save moves from the bar's header into this block once the first selection is saved. With nothing selected, the bar shows only the Saved selections block, so a saved selection can be brought back at any time. Saved selections belong to their structure: each structure in the [Files window](#loading-structures/files-window) has its own list. They are remembered in this browser with the structure and saved in `.crysviz` sessions and share links (see [Export & Share Links](#sharing-export/export-share)).

## Where selections are used

- **Inspect** — the [Selection Inspector](#measurement/selection-inspector) shows the selected atoms in their own 3D view with every bond length and angle between them.
- **Focus Regions ▸ + Add from selection** — builds a focus sphere around the selected atoms (see [Focus Regions](#visual/focus-regions)).
- **Crystal Planes ▸ Create from selection / Calculate from selection** — fits a plane through three or more selected atoms (see [Crystal Planes](#visual/crystal-planes)).
- **Modify Structure ▸ ◎ Only selected** — shows only the selected atoms in the editor table.

## Shortcuts

Selection has no keyboard shortcut of its own beyond the modifier keys above; <kbd>Space <span class="key-sep">+</span> S</kbd> opens the Structure window where the selection bar lives.

## How to use it

1. Make sure no measuring or hide/restore mode is active in the Measure toolbar.
2. Double-click an atom, then <kbd>Shift</kbd>+double-click others or <kbd>Shift</kbd>+drag a rectangle.
3. Use the selection bar to recolour or resize the atoms together (or, in the **Bonds** and **Polyhedra** tabs, their bonds and polyhedra), or **Coordinates ▸ Copy** to take their positions elsewhere.
4. Click **Save** to keep the selection under a name, and **Show** to select it again later.
5. Hand the selection to Focus Regions or Crystal Planes with their **…from selection** buttons.

## Walkthrough: select a group of atoms, restyle it and save it

A selection is a set of atoms that later actions apply to, for example a colour or size change, a coordinate table, or the [Selection Inspector](#measurement/selection-inspector). This walkthrough selects a C atom and its surroundings in oP28-C₃N₄ (C₁₂N₁₆, the carbon nitride CrysViz opens with; C brown, N pale grey), copies their coordinates, draws them larger, and saves the selection so that it can be selected again with one click.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. Make sure no tool in the Measure toolbar is on: while the distance, angle, hide or restore tool is active, clicks measure or hide atoms instead of selecting them. Then double-click a C atom ①, here the C at (0.323, 0.618, 1) on the front face of the cell. It turns pale yellow, the selection colour, and so does its periodic copy, the same atom drawn again on the back face at *z* = 0 (**Link colors of periodic copies** is on). The Structure window opens at that atom's row, here *C3 (0.323, 0.618, 0.000)*, the position stored in the file. The selection bar at its top reads *1 selected · C*, under the tabs **Atoms (1)**, **Bonds (0)** and **Polyhedra (0)**.

   <img src="wt_select_1.png" alt="A double-clicked C atom (marked 1) and its periodic copy in pale yellow, with the Structure window open at the C3 row and the selection bar showing the tabs Atoms (1), Bonds (0), Polyhedra (0) and 1 selected · C" width="785">

2. Hold <kbd>Shift</kbd> and drag a rectangle ② over the atoms around it. A shaded marquee is drawn during the drag, and on release every atom whose centre lies inside it on screen is added to the selection. This includes atoms behind the visible ones, so to take only the front layer, turn the structure first.

   <img src="wt_select_2.png" alt="A Shift-drag marquee rectangle, marked 2, drawn over the selected C atom and the N and C atoms around it" width="500">

3. The selection bar now reads *4 selected · C×2, N×2*: the C from step 1, the N at (0.430, 0.633, 0.5) next to it, the N at (0.251, 0.474, 1) and a C half a cell further back, at (0.215, 0.390, 0.5). The summary counts atoms of the unit cell, so an atom whose periodic copies were caught twice counts once: the marquee also caught the copy of the N at (0.251, 0.474) on the back face, *z* = 0, hidden behind the N at (0.430, 0.633, 0.5). The **Bonds (6)** tab counts the six bonds drawn between these atoms and their periodic copies. Click **Coordinates** ③ to list the selected atoms.

   <img src="wt_select_3.png" alt="The four selected atoms and their periodic copies highlighted in the scene and the selection bar reading Atoms (4), Bonds (6), Polyhedra (0) and 4 selected · C×2, N×2, with Coordinates marked 3" width="785">

4. The **Fractional** table gives the positions as fractions of the lattice vectors *a*, *b*, *c*, and the **Cartesian (Å)** table gives them in ångström, with the columns x, y and z. Each row names the element and the atom's number in the file (*N 20* is the twentieth atom) and gives the position of the copy that was selected: *C 3* reads 0.32308, 0.61845, 1.00000, the copy on the front face. Click **Copy** ④ to copy a table: the text is tab-separated, with 8 decimals, so it pastes into a spreadsheet as columns. Click **Coordinates** again to hide the tables.

   <img src="wt_select_4.png" alt="The selection bar with the Fractional and Cartesian (Å) tables of the four atoms, each with x, y and z columns, and the Fractional Copy button marked 4" width="286">

5. Drag the **Size** slider ⑤, or type in the box next to it, here 1.60. Size multiplies the drawn radius of every selected atom and its periodic copies, so they are now 1.6 times their default size; **Alpha** (opacity) and the **Color** swatch work the same way. This changes only how the atoms are drawn, not the structure. **Reset** returns the selected atoms to their default colour, alpha and size.

   <img src="wt_select_5.png" alt="The selected atoms drawn larger after setting Size to 1.60 (slider marked 5), with Save marked 6 in the selection bar" width="785">

6. Click **Save** ⑥. A name field opens in the bar with the name *Selection*; type `C3 group` and press <kbd>Enter</kbd>. The bar now ends in a **Saved selections** block: the dropdown shows *C3 group (4 atoms)*, next to **Show**, **Save**, **Update**, **Add**, **Rename** and **Delete**.

   <img src="wt_select_6.png" alt="The selection bar with the new Saved selections block: the dropdown showing C3 group (4 atoms) and the buttons Show, Save, Update, Add, Rename and Delete; Clear is marked 7" width="286">

7. Click **Clear** ⑦ to end the selection. The highlight disappears and the atoms keep their new size. The bar does not disappear: it shrinks to the **Saved selections** block, with *C3 group (4 atoms)* still chosen.

   <img src="wt_select_7.png" alt="The enlarged atoms no longer highlighted, and the Structure window with only the Saved selections block left in the selection bar; Show is marked 8" width="785">

8. Click **Show** ⑧. The four atoms and their periodic copies are selected again, and the bar reads *4 selected · C×2, N×2*, as in step 3. The saved selection belongs to C₃N₄: another structure in the Files window has its own list, and loading the same file again after a browser reload brings it back.

Try next: click **Inspect** in the selection bar to see the selected atoms in their own view with all their bond lengths and angles ([Selection Inspector](#measurement/selection-inspector)), or the **Bonds (6)** tab to recolour the bonds between them.
