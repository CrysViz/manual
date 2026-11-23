# Loading, Building & Modifying Structures: Cell, Supercells & Lattice Transforms

The **Cell & Supercell** window gathers everything that reshapes the periodic cell itself, without leaving the browser. Below a **Show Periodic Images** toggle it has five sections: **Supercell**, **Active Cell Boundary**, **Vacuum**, **Order Structure**, and **Lattice Transformation**.

> **Note:** Editing the raw cell *parameters* (a/b/c/α/β/γ or the matrix) lives in the **Modify Structure** editor, not this window — see [Add Atoms & Structures](#loading-structures/add-atoms-structures). This window is about repeating, growing, bounding, ordering, and transforming the cell.

## Show Periodic Images

Draws the periodic copies of atoms that sit on the cell's faces, edges and corners — the conventional "complete-looking" unit cell — and, together with the Active Cell Boundary below, every image inside the chosen bounds. Purely visual; it does not change the underlying structure. While a trajectory of 20,000 atoms or more plays, this switch is greyed out (see [Trajectory Player](#trajectories/trajectory-player)).

## Supercell

Enter *n* × *m* × *l* multipliers and click **Apply** to tile the structure into a supercell — styling already applied (colours, opacity, moved atoms) is preserved across the resize, since CrysViz re-tiles the current live structure rather than reloading the original file. An empty factor box counts as 1, so `2`, empty, empty builds a 2×1×1 cell. **Reset** returns to a 1×1×1 cell. The factors are remembered with the structure in this browser and come back when the same file is loaded again.

The functionality search builds supercells too: press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) and type the three factors — `222`, `232`, or with separators `2x2x1`, `2×3×2`, `2 3 2` (also `supercell 232` or `sc 2x2x1`). The first result, *Build a 2×2×2 supercell*, names the atom count before and after (*Cell & Supercell · 28 atoms → 224 atoms* for C₃N₄); <kbd>Enter</kbd> builds it, a short green note over the 3D view confirms it (*✓ 2×2×2 supercell built (224 atoms)*), and the factor boxes of this window show the new factors. `111` offers *Back to the 1×1×1 cell*. One number alone (`2`) is not a supercell query. See [Functionality Search](#basics/functionality-search).

<img src="search_supercell.png" alt="The functionality search with 222 typed: the first result Build a 2×2×2 supercell, Cell & Supercell · 28 atoms → 224 atoms, and the hint line with 222 build a supercell" width="648">

## Active Cell Boundary

A VESTA-style display boundary: one row per lattice direction with a **min** box, a dual-handle range slider and a **max** box, in fractional units from −2 to 2 (the slider moves in steps of 0.1; typed values keep full precision). Widening the bounds beyond 0–1 draws every periodic image of the atoms inside them — and **bonds, force/spin arrows and the volumetric field repeat with them**, cut off where the boundary stops. Changing the boundary switches **Show Periodic Images** on automatically, and a hint notes when the view extends beyond the unit cell. **Reset** restores the plain 0–1 cell on every axis.

Unlike a supercell this is only a display setting: the structure, its atom count and everything that is exported stay the single cell.

## Vacuum

Add extra length in Å along **X**, **Y**, **Z** and click **Apply Vacuum**: CrysViz keeps every atom's Cartesian position fixed and stretches each lattice vector by the requested amount, growing the cell without moving the atoms — the standard way to turn a bulk cell into a slab-with-vacuum setup. A running total of vacuum applied so far is shown, the camera recentres, and **Reset Vacuum** undoes all of it in one step, restoring the original lattice.

> **Note:** Vacuum growth is cumulative per direction — use **Reset Vacuum** to start over rather than entering negative values.

## Order Structure

A structure with **fractional site occupancies** (a disordered alloy, a partially-occupied site from a CIF) has no single species per site, so it can't be fed to MD/relaxation or drawn with polyhedra, and can't be exported to formats that don't express occupancy. **Order Structure** builds an *ordered approximation* — one definite species per site — as a **new file**, leaving the original untouched. Two methods:

- **Build Random Samples** — sizes a supercell so the occupancies come out as whole numbers of atoms (pick the **Size**; the options show the resulting atom count and whether the occupancies are matched exactly), then decorates it to hit those exact counts, nudged by a first-neighbour-shell swap search toward the statistics of a genuinely random alloy rather than an accidental clustering. **Stoichiometry is preserved**, and each run is seeded (reproducible). Set **Random samples** to build several independent candidates at once. The **Size** starts at the default, the smallest supercell that matches the occupancies exactly (where there is one); a size picked there stays picked and is the one built, until an edit of the composition changes the options, which puts it back to the new default.
- **Use Majority** — gives every site its most-occupied species. Fast and needs no supercell, but it **destroys stoichiometry** (a 50/50 Fe/Ni alloy becomes pure Fe), so it is never the default.

Once one or more samples are built they are listed in the window (clicking one previews it in the 3D view), with these actions:

- **Compare Energy** — computes a single-point energy for every built sample with the potential selected in the [Atomistic window](#backend/backend-modes) (NEP, PET-MAD or a model on an ASE server) and ranks them, lowest first. The line above the buttons names that potential (*Runs with **NEP** — NEP89 … Change it in the Atomistic window.*) and carries the potentials' accuracy warning: energy differences between decorations are small, often within the potential's error, so the low-energy candidates are worth checking against DFT. The samples are checked against the potential's atom limit (NEP 15,000, PET-MAD 1,000) before anything is computed (*Could not compute energies: … each ordered structure has …. Use a smaller supercell size, …*), and **Compare Energy** is greyed out while an MD run, a relaxation or a scan with a potential is going (see [The Atomistic Window](#backend/backend-modes)).
- **Use Shown** — keeps whichever sample is currently previewed as the new structure.
- **Keep All** — turns every built sample into one frame of a new trajectory row (best-first if energies were computed), handy for scanning configurations.
- **Discard** — drops everything built so far without creating a row.

> **Note:** This is a first-neighbour-shell ordering, **not** a special quasirandom structure (SQS): it does not optimise multi-shell cluster correlations the way ATAT `mcsqs`/icet do. It is well suited to a quick ordered cell to relax or visualise; for rigorous alloy thermodynamics, an SQS from a dedicated tool is the better starting point.

## Lattice Transformation

A general 3×4 augmented transformation matrix: the left 3×3 block linearly transforms the lattice vectors, and the rightmost column is a fractional-coordinate shift applied to every atom. **Apply** runs the transformation; **Reset** restores the original lattice and atom positions and resets the matrix back to identity/zero.

<img src="cell_supercell_panel.png" alt="The Cell & Supercell window: Show Periodic Images, Supercell, Active Cell Boundary, Vacuum, Order Structure with the line naming the potential and the accuracy warning above Compare Energy, and Lattice Transformation" width="392">

## How to use it

1. Open the **Cell & Supercell** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> X</kbd>, or from the left dock).
2. Toggle **Show Periodic Images** to complete the cell visually, or widen the **Active Cell Boundary** to look at the structure (and its fields and arrows) across several cells without changing it.
3. Enter supercell multipliers and click **Apply** to tile the structure (or type the factors, e.g. `222`, into the functionality search), or add vacuum along an axis and click **Apply Vacuum**.
4. For a fractionally-occupied structure, use **Order Structure** to build an ordered approximation before running MD/relaxation or drawing polyhedra.
5. Use **Lattice Transformation** for an arbitrary matrix + shift.

> **Note:** Supercell, vacuum and lattice transformations edit the structure in place — a `.vasp`/`.crysviz` download keeps the result (see [Export & Share Links](#sharing-export/export-share)). The Active Cell Boundary is display-only.

## Walkthrough: build a 2 × 2 × 2 supercell

A supercell is a larger unit cell made of several copies of the original one. It is needed, for example, to model a defect or a magnetic order that repeats over more than one cell. Any periodic structure will do; the screenshots use the 28-atom cell of oP28-C₃N₄, the carbon nitride CrysViz opens with.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. Load the file. The formula box at the bottom right of the scene reads *C₁₂N₁₆ (28 Atoms)*: the contents of one unit cell. In the main dock, click the title **Cell & Supercell** ① to unfold the window (or press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> X</kbd>).
2. In the **Supercell** section, type `2` in each of the three boxes ②. They are the number of copies along *a*, *b* and *c*. Then click **Apply** ③.

   <img src="wt_supercell_1.png" alt="The Cell & Supercell window: its title marked 1, the three Supercell boxes set to 2, 2, 2 and marked 2, and Apply marked 3" width="400">

3. The cell is repeated twice along each axis, and the cell outline now surrounds the whole block: the block is the new unit cell. It holds 2 × 2 × 2 = 8 copies of the original cell, so the formula box reads *C₉₆N₁₂₈ (224 Atoms)*, eight times 28 atoms. The atoms drawn on the outer faces of the block are periodic images (**Show Periodic Images** is on); they are not counted.

   <img src="wt_supercell_2.png" alt="The 2 × 2 × 2 C₃N₄ supercell inside one cell outline; the formula box reads C96N128 (224 Atoms)" width="760">

4. To check the new lattice, click **Parameters** ④ in the Files window. Each lattice vector is twice as long as before: *a* = 15.72 Å, *b* = 18.24 Å and *c* = 4.83 Å instead of 7.86, 9.12 and 2.42 Å. The volume *V* = 1385.74 Å³ is eight times the original 173.22 Å³.

   <img src="wt_supercell_3.png" alt="The Parameters box of the Files window, its header marked 4, with the lattice vectors of the supercell: a = 15.7179 Å, b = 18.2442 Å, c = 4.8324 Å, V = 1385.7397 Å³" width="396">

The supercell replaces the structure in the scene. Click **Reset** in the Supercell section to go back to the 28-atom cell, or download the file to keep the supercell (see [Export & Share Links](#sharing-export/export-share)). The same supercell can be built without opening the window: press <kbd>Ctrl <span class="key-sep">+</span> F</kbd>, type `222` and press <kbd>Enter</kbd>; `111` goes back. To look at several cells *without* changing the structure, widen the **Active Cell Boundary** instead: it is a display setting, and the atom count stays the same.
