# Loading, Building & Modifying Structures: Add Atoms & Structures

Beyond loading a file, CrysViz can build a structure from nothing and edit the one already loaded — all in the browser. There are three entry points: **Add Structure** (a new structure from a blank cell), the **Symmetry (Wyckoff)** generator (a new structure from a space group), and **Modify Structure** (a live editor for the loaded structure).

## Add Structure — start from scratch

The **+** button in the header of the Files window's structure table opens **Add Structure**, a floating window for building an entirely new structure — it doesn't touch whatever's currently loaded. It has two tabs:

- **Atoms** — a **Lattice** section for the new cell (enter *a/b/c/α/β/γ* or the raw 3×3 matrix; the two stay in sync) plus the shared atom editor described below.
- **Symmetry (Wyckoff)** — the space-group generator (next section).

Click **Create Structure** to add it as a new entry in the Files window, selected and camera-framed automatically.

<img src="add_structure_panel.png" alt="The Add Structure window: Lattice inputs and the atom table with Element/X/Y/Z/Occ./Charge/Color columns" width="700">

## Symmetry (Wyckoff) — build from a space group

Instead of typing out every atom, the **Symmetry (Wyckoff)** tab builds a structure from its symmetry:

1. **Pick a space group** — the search box accepts an ITA number (`225`), a Hermann–Mauguin symbol (`Fm-3m`), a Schoenflies symbol, a point group or a crystal system, over all 230 groups. The space-group tables (about 9 MB) are downloaded once, the first time the tab is opened.
2. **Add Wyckoff sites** — each row is an *element* + a *Wyckoff letter* + a *representative position*. CrysViz expands each site into its full orbit of symmetry-equivalent atoms automatically.

The chosen space group **constrains everything below it**: the crystal system locks the lattice (a cubic group fixes *a = b = c* and *α = β = γ = 90°*, stated as a note under the picker), and each Wyckoff position fixes or ties together some of *x/y/z* — frozen coordinates are disabled and show the value the symmetry gives them. Click **Create Structure** to build the fully-decorated cell.

<img src="wyckoff_generator.png" alt="The Symmetry (Wyckoff) generator: space group 225 (Fm-3m), the cubic lattice constraint, and a Wyckoff site table" width="700">

> This is the natural way to enter an idealised crystal structure — one line per crystallographically-distinct site instead of every atom in the cell.

## Modify Structure — edit the loaded structure

The **✎** button in the Structure window (and in the Files window's Parameters section) opens **Modify Structure**, a *live* editor acting on the currently selected structure. Every change applies immediately:

- **Lattice** — edit *a/b/c/α/β/γ* or the matrix (both in sync); **Reset Lattice** restores the loaded cell.
- **Atoms** — change any atom's element, fractional position, occupancy, charge or colour; add rows with **+ Add New Atom**; delete a row with **✕**. The **◎ Only selected** filter shows just the atoms selected in the 3D view (double-click atoms, Shift+double-click to add — see [Selecting Atoms](#measurement/selecting-atoms)), and the ◎ button on a row highlights that atom in the scene.
- **Revert Changes** — discards every edit and restores the structure exactly as it was loaded.

While a structure is **symmetry-locked** (see [Wyckoff Mode](#symmetry/wyckoff-mode)) the same button opens a symmetry-aware version of the editor: the heading shows the space group and tolerance, lattice parameters that the symmetry ties together are driven from the free one (a cubic cell shows *b = a, c = a, α = β = γ = 90°*), the atom table becomes a **Wyckoff Sites** table with one row per orbit, and an **Add Site** row (element, **Site** letter or *free*, coordinates, **+ Add**) adds a site together with every symmetry image of it.

<img src="modify_structure_panel.png" alt="The Modify Structure editor for the C₃N₄ sample: live Lattice and Atoms editors with Reset Lattice and Revert Changes" width="700">

> **Note:** To grow the cell with vacuum (a slab setup) or build a supercell, use the **Cell & Supercell** window instead — see [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell). Direct cell-parameter editing lives here in Modify Structure, not in that window.

## The atom editor

Add Structure and Modify Structure share the same atom-entry editor. Each row has:

- **Element** — type a symbol, or use the **⚛** button to pick from a periodic table.
- **X / Y / Z** — fractional coordinates (0–1 spans the cell).
- **Occ.** — site occupancy (1 = fully occupied; see below).
- **Charge** — optional formal charge / oxidation state (`3`, `-2`, `3+`, `2-`); blank = unspecified, and a typed `0` is a deliberate "neutral", not the same as blank.
- **Color** — an optional per-atom colour.

Build the list row by row with **+ Add New Atom**, or paste a bulk list (`Element x y z [occ] [color]`, one atom per line — a bare number is the occupancy, a `#RRGGBB` token the colour) and click **Apply Bulk**.

Before committing, CrysViz checks new atoms against each other and against existing atoms for close contacts (closer than 0.5 Å, checked across periodic images). If a collision is found the commit button becomes **Add Anyway** / **Create Anyway** — a second click confirms it, and the offending rows are highlighted so they can be fixed instead.

## Fractional occupancy & disordered sites

CrysViz represents **partially occupied sites** directly — the same disorder a CIF can carry:

- An **occupancy below 1** means the site is only partly filled; the missing fraction is drawn as a hatched **vacancy** marker.
- **Two or more rows at the same position**, with occupancies summing to ≤ 1, form **one disordered site** (a half-Na / half-K site is two rows sharing a position), exactly as it would be written in a CIF.

A disordered structure can be viewed and styled freely, but features that need one definite species per site are **disabled** while disorder is present — **molecular dynamics, relaxation, and polyhedra**: the Atomistic window is greyed out, and a banner over the 3D view ("Polyhedra unavailable for fractionally occupied sites") offers an **Order structure…** button that jumps to the fix. The **Order Structure** tool builds an ordered, one-species-per-site approximation that can then be relaxed or analysed — see [Order Structure](#loading-structures/cell-supercell).

## How to use it

1. **New structure from scratch:** click **+** in the Files window's table header (or press <kbd>Shift <span class="key-sep">+</span> "+"</kbd>), set the lattice, add atoms on the **Atoms** tab, and click **Create Structure**.
2. **New structure from a space group:** on the **Symmetry (Wyckoff)** tab, pick a space group, add Wyckoff sites, and click **Create Structure**.
3. **Edit the loaded structure:** click **✎** in the Structure window (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> "+"</kbd>, listed as **Modify Structure** in the shortcuts), change the lattice or atoms, and use **Revert Changes** to undo everything.
4. If a collision warning appears, adjust the flagged atoms or confirm with **Add/Create Anyway**.

> **Note:** To add vacuum or build a supercell, use the [Cell & Supercell](#loading-structures/cell-supercell) window; to order a disordered structure before MD/relaxation, use its **Order Structure** section. A third way to arrive at a symmetry-locked structure is to keep a CIF's declared symmetry when loading it — see [File Formats](#loading-structures/file-formats).
