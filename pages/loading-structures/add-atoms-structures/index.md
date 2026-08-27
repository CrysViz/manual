# Add Atoms & Structures

Beyond loading a file, CrysViz can build a structure from nothing and edit the one you already have — all in the browser. There are three entry points: **Add Structure** (a new structure from a blank cell), the **Symmetry (Wyckoff)** generator (a new structure from a space group), and **Modify Structure** (a live editor for the loaded structure).

## Add Structure — Starting from scratch

The <kbd>+</kbd> button in the Files Browser  opens the **Add Structure** panel. It is by default a  a floating panel for building an entirely new structure — it does **not** modify the current structure. There are two tabs:

- **Atoms** — a **Lattice** section for the new cell (enter *a/b/c/α/β/γ* or the raw 3×3 matrix; both stay in sync) plus the  atom editor described below.
- **Symmetry (Wyckoff)** — a symmetry-based structure generator (next section).

Click <kbd>Create Structure</kbd>  to add the  new entry to the file browser, selected and camera-framed automatically.

<img src="add_structure_panel.png" alt="The Add Structure panel: Lattice inputs and the atom table with Element/X/Y/Z/Occ./Charge/Color columns" width="700">

## Symmetry (Wyckoff) — Starting from symmetry

Instead of typing out every atom, the **Symmetry (Wyckoff)** tab allows building  a structure by chosen a spacegroup and occupying Wyckoff positions:

1. **Pick a space group** — the search box accepts an ITA number (`225`), a Hermann–Mauguin symbol (`Fm-3m`), a Schoenflies symbol, or a point group, over all 230 groups. The chosen space group **constrains** the input: the crystal system locks the lattice (a cubic group fixes *a = b = c* and *α = β = γ = 90°*, stated as a note under the picker), 
2. **Add Wyckoff sites** — each row is an *element* + a *Wyckoff letter* . CrysViz expands each site into its full orbit of symmetry-equivalent atoms automatically. If the Wyckoff orbut has one to three degrees of freedom must be user supplied. If any coordinte is fixed by symmetry, the input field is greyed out.
3. Click <kbd>Create Structure</kbd>  to build the fully-decorated structure.

<img src="wyckoff_generator.png" alt="The Symmetry (Wyckoff) generator: space group 225 (Fm-3m), the cubic lattice constraint, and a Wyckoff site table" width="700">



## Modifying a structure 

The **✎** button in the Structure panel opens the **Modify Structure **panel, a *live* editor acting on the currently selected structure. Every change applies immediately:

- **Lattice** — edit *a/b/c/α/β/γ* or the matrix (both in sync); **Reset Lattice** restores the loaded cell.
- **Atoms** — change any atom's element, fractional position, occupancy, charge or colour; add rows with **+ Add New Atom**; delete a row with **✕**. If the Wyckoff editor is enbaled each row represents a Wyckoff orbit. 
- **Revert Changes** — discards every edit and restores the structure exactly as it was loaded.

<img src="modify_structure_panel.png" alt="The Modify Structure editor: live Lattice and Atoms editors with Reset Lattice and Revert Changes" width="700">

> **Note:** To grow the cell with vacuum (a slab setup) or build a supercell, use the **Cell & Supercell** panel instead — see [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell). Direct cell-parameter editing lives here in Modify Structure, not in that panel.

## The Atom Editor

Add Structure and Modify Structure share the same atom-entry editor. Each row has:

- **Element** — type a symbol, or use the **⚛** button to pick from a periodic table.
- **X / Y / Z** — fractional coordinates (0–1 spans the cell).
- **Occ.** — site occupancy (1 = fully occupied; see below). If an occupancy below 1 is enterd the occupation is shown in a pie chart like coloring. If a second attom is create under the same coordinate, the visualisation is combined. Occupation adding up to larger 1 on the same position is flagged as overlapping atoms (see below). 
- **Charge** — optional formal charge / oxidation state (`3`, `-2`, `3+`, `2-`); blank = unspecified, and a typed `0` is a deliberate "neutral", not the same as blank.
- **Color** — an optional per-atom colour. If no color is selected, the element default is used which can be globally user defined.

Build the list row by row with <kbd>+ Add New Atom</kbd>  or paste a bulk list (`Element x y z [occ] [color]`, one atom per line — a bare number is the occupancy, a `#RRGGBB` token the colour) and click <kbd>Apply Bulk</kbd> .

Before committing, CrysViz checks new atoms against each other and against existing atoms for close contacts on the fly (closer than 0.5 Å, checked across periodic images). If a collision is found the commit button becomes <kbd>**Add Anyway** / **Create Anyway**</kbd>  — a second click confirms it, and the offending rows are highlighted so you can fix them instead.

## Fractional Occupancy & Disordered Sites

CrysViz represents **partially occupied sites** directly — the same disorder a CIF can carry:

- An **occupancy below 1** means the site is only partly filled; the missing fraction is drawn as a hatched **vacancy** marker.
- **Two or more rows at the same position**, with occupancies summing to ≤ 1, form **one disordered site** (a half-Na / half-K site is two rows sharing a position), exactly as it would be written in a CIF.

A disordered structure can be viewed and styled freely, but features that need one definite species per site are **disabled** while disorder is present. There are **molecular dynamics, relaxation, and polyhedra**. A banner over the 3D view explains this and points to the **Order Structure** tool, which can be used to build an ordered, one-species-per-site approximation ( see [Order Structure](#loading-structures/cell-supercell)).

## In short: How to use it

1. **New structure from scratch:** click <kbd>+</kbd> in the Files panel toolbar (or press <kbd>Shift <span class="key-sep">+</span> +</kbd>), set the lattice, add atoms on the **Atoms** tab, and click  <kbd>Create Structure</kbd>.
2. **New structure from a space group:** on the **Symmetry (Wyckoff)** tab, pick a space group, add Wyckoff sites, and click  <kbd>Create Structure</kbd>.
3. **Edit the loaded structure:** click **✎** in the Structure panel (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> +</kbd>), change the lattice or atoms, and use  <kbd>Revert Changes</kbd> to reset the structure to the created or loaded version.
4. If a collision warning appears, adjust the flagged atoms or confirm with <kbd>**Add Anyway** / **Create Anyway**</kbd>.

> **Note:** To add vacuum or build a supercell, use the [Cell & Supercell](#loading-structures/cell-supercell) panel; to order a disordered structure before MD/relaxation, use  [Order Structure](#loading-structures/cell-supercell).
