# Cell, Supercells & Lattice Transforms

The **Cell & Supercell** panel gathers everything that reshapes the periodic cell itself, without leaving the browser. Below a **Show Periodic Images** toggle it has four sections: **Supercell**, **Vacuum**, **Order Structure**, and **Lattice Transformation**.

> **Note:** Editing the raw cell *parameters* (a/b/c/α/β/γ or the matrix) now lives in the **Modify Structure** editor, not this panel — see [Add Atoms & Structures](#loading-structures/add-atoms-structures). This panel is about repeating, growing, ordering, and transforming the cell.

## Show Periodic Images

Draws the atoms sitting on the cell's faces, edges, and corners as their full set of periodic copies — the conventional "complete-looking" unit cell. Purely visual; it doesn't change the underlying structure.

## Supercell

Enter *n* × *m* × *l* multipliers and click **Apply** to tile the structure into a supercell — any styling you've already applied (colours, opacity, moved atoms) is preserved across the resize, since CrysViz re-tiles the current live structure rather than reloading the original file. **Reset** returns to a 1×1×1 cell.

## Vacuum

Add extra length in Å along **X**, **Y**, **Z** and click **Apply Vacuum**: CrysViz keeps every atom's Cartesian position fixed and stretches each lattice vector by the requested amount, growing the cell without moving the atoms — the standard way to turn a bulk cell into a slab-with-vacuum setup. A running total of vacuum applied so far is shown, and **Reset Vacuum** undoes all of it in one step, restoring the original lattice.

> **Note:** Vacuum growth is cumulative per direction — use **Reset Vacuum** to start over rather than entering negative values.

## Order Structure

A structure with **fractional site occupancies** (a disordered alloy, a partially-occupied site from a CIF) has no single species per site, so it can't be fed to MD/relaxation or drawn with polyhedra, and can't be exported to formats that don't express occupancy. **Order Structure** builds an *ordered approximation* — one definite species per site — as a **new file**, leaving the original untouched. Two methods:

- **Build Random Samples** — sizes a supercell so the occupancies come out as whole numbers of atoms (pick the **Size**), then decorates it to hit those exact counts, nudged by a first-neighbour-shell swap search toward the statistics of a genuinely random alloy rather than an accidental clustering. **Stoichiometry is preserved**, and each run is seeded (reproducible). Set **Random samples** to build several independent candidates at once.
- **Use Majority** — gives every site its most-occupied species. Fast and needs no supercell, but it **destroys stoichiometry** (a 50/50 Fe/Ni alloy becomes pure Fe), so it is never the default.

Once one or more samples are built, act on them with:

- **Compare Energy** — computes a single-point energy for every built sample, so you can pick the lowest.
- **Use Shown** — keeps whichever sample is currently previewed as the new structure.
- **Keep All** — turns every built sample into one frame of a new trajectory row (handy for scanning configurations).
- **Discard** — drops everything built so far without creating a row.

> **Note:** This is a first-neighbour-shell ordering, **not** a special quasirandom structure (SQS): it doesn't optimise multi-shell cluster correlations the way ATAT `mcsqs`/icet do. For a quick ordered cell to relax or visualise it's ideal; for rigorous alloy thermodynamics, generate an SQS with a dedicated tool and load that.

## Lattice Transformation

A general 3×4 augmented transformation matrix: the left 3×3 block linearly transforms the lattice vectors, and the rightmost column is a fractional-coordinate shift applied to every atom. **Apply** runs the transformation; **Reset** restores the original lattice and atom positions and resets the matrix back to identity/zero.

<img src="cell_supercell_panel.png" alt="The Cell & Supercell panel: Show Periodic Images, Supercell, Vacuum, Order Structure, and Lattice Transformation" width="420">

## How to use it

1. Open the **Cell & Supercell** panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> X</kbd>, or from the left dock).
2. Toggle **Show Periodic Images** to complete the cell visually.
3. Enter supercell multipliers and click **Apply** to tile the structure, or add vacuum along an axis and click **Apply Vacuum**.
4. For a fractionally-occupied structure, use **Order Structure** to build an ordered approximation before running MD/relaxation or drawing polyhedra.
5. Use **Lattice Transformation** for an arbitrary matrix + shift.

> **Note:** These transformations edit the structure in place — download a `.vasp`/`.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) if you want to keep the result.
