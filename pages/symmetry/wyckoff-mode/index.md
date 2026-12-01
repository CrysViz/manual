# Symmetry Analysis: Wyckoff Mode

Wyckoff mode keeps structure edits consistent with the structure's symmetry: instead of individual atoms, whole **Wyckoff orbits** are edited — the sets of atoms the space group relates to each other by symmetry — and every symmetry-equivalent copy updates together. The cell, too, can only be strained in the ways the space group allows.

## Background: orbits, multiplicity, site symmetry and degrees of freedom

Seen as a plain list of atoms, a crystal hides much of its structure; Wyckoff mode works with a more compact, symmetry-aware picture. A few terms make the rest of this page (and the labels in the app) readable:

- **Wyckoff orbit** — take one atom and apply *every* symmetry operation of the space group to it. The complete set of positions generated is that atom's orbit. All the atoms in one orbit are, by definition, crystallographically identical: same element, same local environment. In the conventional cell of rock salt the four Na atoms are one orbit and the four Cl atoms another.
- **Multiplicity and Wyckoff letter** — the number of atoms in the orbit (its multiplicity) and a letter naming the position, written together as e.g. `4a`, `8c`, `2b`. The letter is assigned by convention (`a` is the highest-symmetry site) and the number says how many equivalent atoms sit there.
- **Site symmetry** — the subgroup of operations that leave *that one atom* exactly where it is (its point group in Hermann–Mauguin notation, e.g. `m-3m`, `.2.`, `1`). High site symmetry means the atom sits on a special point — an inversion centre, a rotation axis, a mirror plane.
- **Degrees of freedom (DOF)** — how many coordinates of the representative atom can actually change without lowering the symmetry: `0`, `1`, `2` or `3`. CrysViz computes this from the site symmetry (a position pinned by many operations has few or no free directions) and shows it on each orbit row (e.g. `2 DOF`, or `fixed` for `0`).

CrysViz works out the orbits by running a symmetry analysis, grouping atoms that map onto each other, and picking one **representative atom** per orbit — the one that is edited. It also records, per orbit, exactly which directions in fractional space are free, so edits stay on them (see below).

## Turning it on

Click **Enable Wyckoff Editor** in the Symmetry window's **Wyckoff positions** card (the button becomes **Disable Wyckoff Editor** while active). This runs a symmetry analysis at the window's tolerance — **Get Symmetry Info** is not needed first — and groups every atom into Wyckoff orbits — the sets of atoms the space group's operations map onto each other (see the background above). While the lock is active the interface takes a blue tint as a reminder, and the Structure window opens at its **Wyckoff** tab.

A CIF loaded with its declared symmetry kept also starts in this mode (see [File Formats](#loading-structures/file-formats)). A structure built from a space group in [Add Structure](#loading-structures/add-atoms-structures) loads unlocked; click **Enable Wyckoff Editor** to lock it.

**Symmetrised copies stay locked.** With the editor on, a symmetrised copy made in the Symmetry window — **Conv. Cell**, **Prim. Cell**, or **Make the conventional cell** for the symmetry elements or the asymmetric unit (see [Symmetry Elements](#symmetry/symmetry-elements) and [Asymmetric Unit](#symmetry/asymmetric-unit)) — is locked too, at the same tolerance, so selecting the new row does not drop out of Wyckoff mode. If the new cell cannot be locked, the status line says *The new cell could not be locked: …* with the reason.

## What changes once it's active

- The **Structure** window's Atoms tab is replaced by a **Wyckoff** tab. Instead of one row per atom, it has one row per element showing its number of orbits; expand it for one row per orbit, labelled with the element, an index, and the Wyckoff multiplicity/letter (e.g. `Na1 4a`), plus meta text showing the site symmetry, the orbit size and how many degrees of freedom that position has (e.g. `2 DOF`, or `fixed` for a position pinned by symmetry, like an inversion centre).
- Clicking an orbit row (anywhere that is not a button) selects all the atoms of that orbit in the 3D view, with the usual modifiers: <kbd>Shift</kbd> + click adds the orbit to the selection, <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + click toggles it, and a plain click on the only selected orbit deselects it. The selection bar then reads, for example, *4 selected · C×4* (see [Selecting Atoms](#measurement/selecting-atoms)).
- The Structure window shows a **Symmetry Locked | Wyckoff Mode Active** badge below the **Link colors of periodic copies** switch, and the section title reads **Modify Wyckoff Orbits/Bonds**.
- The **✎** button stays, but opens a symmetry-locked version of the **Modify Structure** editor (below).
- With **Aₓ** (atom labels) on, every atom of an orbit carries the orbit's name from the Wyckoff tab, e.g. `N2 4g` on all four atoms of that orbit, in the 3D view and the inspectors; switching the lock off gives them back their own names (`N16`) at once. See [Atom labels and charges](#colors-colormaps/atom-bond-styling).

<img src="wyckoff_tab.png" alt="The Structure window in Wyckoff mode for C₃N₄: the header buttons ✎, ❖, Aₓ and Aˣ⁺, the Symmetry Locked | Wyckoff Mode Active badge, and the Wyckoff tab with one row per element and its number of orbits, C 3 and N 4; expanding a row lists its orbits" width="318">

## Editing under symmetry constraints

Each orbit's representative atom has a position editor, same as a normal atom row — except:

- If the site is **fixed** (zero degrees of freedom, e.g. sitting exactly on an inversion centre), the position editor is disabled entirely; that atom simply can't move without breaking the symmetry.
- Otherwise, the coordinate fields the site symmetry freezes are greyed out individually, and any position entered is constrained to the directions the site symmetry actually allows — a constrained atom cannot be dragged off its symmetry-allowed line or plane by accident.
- Applying an edit to the representative atom propagates it to every other atom in the same orbit, using the space group's symmetry operations, so the whole crystal stays symmetric after the edit.

**A worked example.** In a cubic perovskite `ABX₃` (space group `Pm-3m`, `A` at the origin), the `B` cation sits at `1b` with site symmetry `m-3m` — **0 DOF**, so its editor is disabled: symmetry locks it to the cell centre. The `X` anions sit at `3c` with site symmetry `4/mm.m`, also **0 DOF**. In a lower-symmetry variant such as tetragonal `P4mm` (the room-temperature phase of BaTiO₃), the `B` cation and the apical anion sit at `1b` (½, ½, *z*) and the two equatorial anions at `2c` (½, 0, *z*): each now has **1 DOF**, and can move along *c* only. This is the whole point of the mode: the number and direction of the freedoms are dictated by the detected space group, not chosen by hand.

## The locked Modify Structure editor

With the lock active, **✎** opens an editor whose heading shows the space group and tolerance:

- **Lattice** — parameters the symmetry ties together are driven from the free one (a cubic cell shows the hint `b = a, c = a, α = 90, β = 90, γ = 90`), so the cell can be strained without breaking the symmetry; **Reset Lattice** restores the loaded cell.
- **Wyckoff Sites** — one row per orbit with the element (and a ⚛ periodic-table picker), a **Site** dropdown listing the Wyckoff letters valid for this cell (shown as multiplicity, letter and site symmetry, or **free**), the free coordinates (fixed ones are disabled and filled in), a colour, and **✕** to remove the orbit. Every edit moves the whole orbit.
- **Add Site** — enter an element, pick a **Site** (or *free*), type the coordinates and click **+ Add** to add the site together with every symmetry image of it; a preview says how many atoms that is, or warns if it would overlap an existing atom. Removed orbits are listed with a ↺ to restore them.
- **Revert Changes** — undoes every change and restores the structure as it was loaded, keeping the symmetry locked.

The Wyckoff letters come from the same ~9 MB space-group tables that the Add Structure generator uses (downloaded once). In a non-conventional cell some letters cannot be expressed and are left out — convert to the conventional cell with **Conv. Cell** to get all of them (the new cell is locked as well); *free* always works.

## Relaxation and MD under the lock

The lock is respected by the [Atomistic window](#backend/backend-modes): relaxations, MD runs and the **Rattle** tool symmetrise positions, forces and strain, so a locked structure stays in its space group while it relaxes. An NPT run changes only the volume of the cell, not its shape, so the cell keeps its crystal system. MD draws the starting velocities per orbit of equivalent atoms, which moves as one particle, and counts the temperature over the orbits' free coordinates less the translations the space group allows, so a structure in P1 gives the same temperature with and without the lock. A structure with vacancies (`Va`) is refused by MD and relaxations while the lock is on: the vacancies are resolved in a supercell first (**Order Structure**), or the lock is turned off. See [Relaxation & Molecular Dynamics](#backend/relaxation-md).

## How to use it

1. Open the Symmetry window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>) and click **Enable Wyckoff Editor**.
2. Open the Structure window's **Wyckoff** tab (<kbd>Space <span class="key-sep">+</span> A</kbd>) and expand an element to edit an orbit's representative atom position — changes apply to the whole symmetry-equivalent set automatically.
3. Click **✎** for the locked editor to strain the cell, change an orbit's site, or add a site with all its images.
4. Click **Disable Wyckoff Editor** to return to normal per-atom editing.

> **Shortcuts:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> opens the Symmetry window; once Wyckoff mode is active, <kbd>Space <span class="key-sep">+</span> A</kbd> (normally "Structure: Atoms") opens the same tab slot, now relabelled **Wyckoff**.

## Walkthrough: move a C orbit of C₃N₄ without breaking the symmetry

This uses C₃N₄ (`Pnnm`, number 58); any structure with a free coordinate works. In C₃N₄ every atom sits on a mirror plane perpendicular to *c* (at *z* = 0 or ½), on Wyckoff site `4g`: each orbit has four atoms, its *z* is fixed and its *x* and *y* are free.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. Load the structure, open the **Symmetry** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>) and click **Enable Wyckoff Editor** ① in its **Wyckoff positions** card. CrysViz runs a symmetry analysis at the window's tolerance and groups the atoms into Wyckoff orbits, the sets of atoms that the space group's operations map onto each other. The button takes the Wyckoff mode's accent colour (blue in the default palette) and reads **Disable Wyckoff Editor**, the status line reads "Wyckoff editor active", and the interface takes a blue tint.

   <img src="wt_wyckoff_1.png" alt="The Wyckoff positions card with the blue Disable Wyckoff Editor button marked 1 and the status Wyckoff editor active" width="380">

2. The Structure window opens by itself (if it stays folded, click the formula box at the bottom right of the scene). It shows the **Symmetry Locked | Wyckoff Mode Active** badge and the **Wyckoff** tab, which replaces the Atoms tab while the lock is on: one row per element with its number of orbits — C 3, N 4, so the 28 atoms of the cell form 7 orbits of four atoms each. Expand **C** ② and click the first orbit row, *C1 4g* ③, with the meta text `..m | orbit 4 | 2 DOF` and the representative's position (0.177, 0.118, 0.500): all four atoms of the orbit, with their periodic copies, are selected in the scene, and the selection bar at the top of the window reads *4 selected · C×4*. Click **✎** ④ to open the locked **Modify Structure** editor.

   <img src="wt_wyckoff_2.png" alt="The Structure window in Wyckoff mode next to the scene: the C row expanded (marked 2), the orbit row C1 4g clicked (marked 3) and its four atoms highlighted in the scene, the selection bar reading 4 selected · C×4, and the pencil button marked 4" width="645">

3. The editor's heading confirms the lock: *Symmetry locked · P n n m (No. 58) · tolerance 0.01 Å*. In **Wyckoff Sites**, all seven rows are site `4g` with site symmetry `..m`: a mirror plane perpendicular to *c* (the two dots say there is no symmetry element along *a* or *b*). An atom on the mirror cannot leave it without breaking the symmetry, so **Z** is greyed out (0.5 in the first C row) and **X** and **Y** are free: two degrees of freedom per orbit. Type `0.22` into the **X** field ⑤ of the first C row, the orbit the Wyckoff tab calls C1 (it held 0.1769), press <kbd>Enter</kbd>, then click the same row on its site symmetry `..m` ⑥ — anywhere that is not a field or a button — to highlight the four atoms of this orbit in the scene (they are still selected from step 2). The lattice is constrained the same way: *a*, *b* and *c* can be changed independently, but α, β and γ stay at 90° in this orthorhombic group.

   <img src="wt_wyckoff_3.png" alt="The locked Modify Structure editor for P n n m (No. 58): lattice a = 7.8589, b = 9.1221, c = 2.4162 Å editable and α, β, γ fixed at 90; in Wyckoff Sites every row is 4g (..m) with Z greyed out; the first C row's X field, set to 0.22, is marked 5 and its site symmetry ..m is marked 6" width="578">

4. Press <kbd>Shift <span class="key-sep">+</span> C</kbd> to look along *c* (drag the editor and the Structure window aside if they cover the cell). All four highlighted C atoms have moved along *a*, but not all the same way: the representative at (0.177, 0.118, ½) to *x* = 0.22, its partner at (−*x*, −*y*, ½) = (0.823, 0.882, ½) to 0.78, and the two in the plane *z* = 0, at (½ − *x*, ½ + *y*, 0) and (½ + *x*, ½ − *y*, 0), from 0.323 to 0.28 and from 0.677 to 0.72. Each copy is the representative carried over by one operation of `Pnnm` — the twofold axis along *c*, the *n*-glide plane perpendicular to *a* or the one perpendicular to *b* — so it receives the change of *x* with the sign that operation gives *x*: two atoms move 0.043 (0.34 Å) along +*a* and two along −*a*, while *y* and *z* stay put. The structure is still `Pnnm`: clicking **Get Symmetry Info** again gives number 58 and the same protostructure, `A3B4_oP28_58_3g_4g:C-N`, since only a free parameter changed. **Revert Changes** at the bottom of the editor restores the loaded structure.

   <img src="wt_wyckoff_4.png" alt="C₃N₄ viewed along c before (C1 x = 0.177) and after (C1 x = 0.22) the edit, the four atoms of the C1 orbit highlighted in yellow: two move along +a and two along −a" width="760">

In short: in Wyckoff mode the free parameters of each orbit are edited rather than single atoms, so every change keeps the space group.
