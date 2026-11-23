# Colours & Colour Maps: Colours, Bonds & Atom Styling

Every site, atom, bond and polyhedron can be restyled independently — CrysViz's **Structure** window is a full editor, not just a colour swatch. Click the formula box at the bottom-right of the scene (or press <kbd>Space <span class="key-sep">+</span> S</kbd>) to expand it into the composition list with its **Atoms**, **Bonds** and **Poly** tabs (the Atoms tab becomes **Wyckoff** while a structure is symmetry-locked — see [Wyckoff Mode](#symmetry/wyckoff-mode)). The header also shows the cell volume, a **Link colors of periodic copies** toggle, the **✎** button that opens the [Modify Structure](#loading-structures/add-atoms-structures) editor, the **❖** composition-legend button, and the **Aₓ** (atom labels) and **Aˣ⁺** (charges) switches described below.

## Per-element styling

The composition list has one row per **site composition**: a plain element, but also a disordered site such as a half-Na/half-K position or a partially occupied site, which gets its own row with a **pie-dot** swatch showing the species' colours as wedges. Each row has a visibility checkbox, the swatch (opens a colour editor with **Alpha** and **Size** sliders), the count and percentage, a **Spin/Force** button (category-level arrow styling, see [Force Vectors](#vectors/force-vectors)), an expand caret, and a tiny **Keep visible across cut planes** toggle that exempts that element from any active [atom filter](#visual/crystal-planes).

The colour editor's two buttons have a press-and-hold meaning that is used throughout the Structure window:

- **Apply** — a click closes the editor; **press and hold** (about half a second) opens an **Apply to Trajectory** popup that copies the colour/alpha/size to every frame of the current trajectory.
- **Reset** — a click resets this frame; **press and hold** opens **Reset Trajectory**, resetting every frame.

## Per-atom styling

Expand an element row to get one row per atom — or, if **Link colors of periodic copies** is off, one row per displayed periodic image (prefixed ↳), useful for colouring just a boundary copy differently. Each atom row shows its fractional coordinates, charge badge and, for disordered sites, each species with its occupancy, and has:

- a colour swatch — its own colour, alpha, and size, independent of the element default;
- **Position** — a fractional-coordinate editor with sliders (disabled, with a tooltip, if the atom's position is fixed by an active [Wyckoff orbit](#symmetry/wyckoff-mode)); it warns if the new position would overlap another atom;
- **Spin/Force** — a per-atom arrow editor (edit the vector, hide just this arrow, give it its own colour);
- the cut-plane immunity toggle, scoped to just this atom.

While an atom's colour editor is open, the orange glow of the [selection](#measurement/selecting-atoms) is taken off, so the colour being chosen is seen as it is; it comes back when the editor closes (**Apply**). Clicking a row (outside its buttons) highlights that atom in the 3D view — and the reverse works too: double-clicking an atom in the scene scrolls to and highlights its row. Hovering an atom shows a tooltip with its element and index. Whenever atoms are selected, a selection bar for bulk styling appears at the top of the window — see [Selecting Atoms](#measurement/selecting-atoms).

**Long lists.** An element (or site composition), a bond pair or a polyhedron category with more than 1,000 entries lists them 100 at a time, under a pager: ◀ and ▶ step to the previous or next 100, the label between them says which rows are shown (*1–100 of 1,024 atoms*), and a number typed into the **#** box (1 up to the number of entries) brings up the page that holds that entry. Shorter lists are built whole, as before. Picking an atom, bond or polyhedron in the 3D view opens its list on the page that holds its row, and a list remembers the page it showed last while the structure is open.

<img src="structure_paged_list.png" alt="The Atoms tab for a 4 × 4 × 4 supercell of C₃N₄ (C768N1024): the N row (1024 atoms) expanded, with the pager ◀, 1–100 of 1,024 atoms, ▶ and the # box above the first row, N1" width="318">

## Atom labels and charges

Two switches at the right of the header write annotations on the atoms. Each looks pressed while it is on, and each is one setting: the same two buttons sit in the top-right corner of the [Selection Inspector](#measurement/selection-inspector) and the [Polyhedron Inspector](#analysis/polyhedra-analysis), and pressing any of them switches it everywhere.

- **Aₓ — atom labels.** Writes each atom's name on it, in the 3D view and in the inspectors. An atom is named as its row in the **Atoms** tab names it: the element and its number among the atoms of the same site composition, in file order (`C1`, `N16`; a mixed site `(Fe,Ni)2`). Every periodic copy carries its atom's name. While a structure is [Wyckoff-locked](#symmetry/wyckoff-mode), every atom of an orbit carries the orbit's name from the **Wyckoff** tab instead, multiplicity and letter included (`N2 4g`); switching the lock off or on renames them at once.
- **Aˣ⁺ — charges.** Draws the formal charge (`3+`, `2−`) the file gives for an atom (from oxidation-state notation such as `Ti4+` in a CIF) in a small dark badge up and to the right of it, in the 3D view and in the inspectors. It is the same setting as **Show Charges** in the Features window: switching either one moves the other. For a structure without charges the button is dimmed, and its tooltip says so.

In the 3D view a name sits on its atom, in front of it, in white with a dark outline that reads on any atom colour. A name or badge whose atom is hidden behind another atom, or that would overlap a nearer one, is left out until the view turns; a hidden element, an atom cut away by a [crystal plane](#visual/crystal-planes) and a faded [focus region](#visual/focus-regions) take their names with them. The names keep one size on screen at any zoom, like text; the badges grow and shrink with the atoms. Above 1000 atoms no names are drawn in the 3D view (the inspectors still show them).

**Sizes.** The Settings window's **Atom labels** section (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd>) has two sliders for the 3D view, **Names** and **Charges**, each a multiple of the default (0.5–3 ×). The inspectors have their own **Size** sliders, so a figure made in an inspector does not change the main view.

**Aₓ** and the label sizes last for the current session only: they are not kept in the browser, in share links or in `.crysviz` files, so a reload starts with names off. **Aˣ⁺** is the Show Charges setting and travels with share links like the other Features switches.

<img src="atom_labels_charges.png" alt="Rutile TiO₂ (samples/TiO2_rutile_charges.cif) with atom labels and charges on: the Ti atoms at the cell corners named Ti1, the O atoms O1 to O4, each with a 4+ or 2− badge beside it; atoms hidden behind others get no label; the Structure window's header with the pressed Aₓ and Aˣ⁺ buttons next to ✎ and ❖" width="979">

## Bonds

The Bonds tab lists one block per element pair with a visibility toggle, a pie-dot swatch (colour, **Alpha**, **Size**, with the same Apply/Reset press-and-hold scopes), the label `A–B: min – max Å`, and a **double range slider** that sets the distance window inside which that pair counts as a bond — drag it to change which contacts are drawn. Expand a pair to get one row per bond (name, distance, `×N` for linked periodic copies, an **Edit** swatch, click-to-highlight) and a cut-plane immunity toggle. At the bottom, **Reset Bond Lengths** restores every pair's default window and **Reset Colors** clears bond colour overrides.

- **Default cutoffs** are derived from the atomic radii: a pair's window is seeded from the radii sum × 1.2 (capped at 6 Å). Permanent per-pair overrides can be set in [Custom User Settings](#colors-colormaps/custom-defaults).
- **Hydrogen bonds** — for every pair of H with N, O, F, Cl, S, Br or I a second control appears under the pair, labelled **H-bond**: its own toggle, colour dot, distance range (default 1.5–2.6 Å) and an **i** button explaining the criteria. A hydrogen bond is drawn as a dashed line for a D–H···A contact whose H···A distance lies in the range and whose D–H···A angle is at least 120° (each H is assigned its nearest electronegative neighbour as donor), so only directional contacts are shown, not every neighbour within range.
- **Neighbour Bonds** (in the Features window) shows atoms just outside the unit cell if they're bonded to an atom inside it, so bonds don't appear to dangle at the cell boundary. The set follows the bond cutoffs and visibility toggles.
- **Complete Rings & Fragments** (in the Features window, off by default) goes further: every bonded fragment that a cell face cuts — a dimer, a molecule, a molecular ion — is drawn whole instead of having its atoms scattered over the far side of the cell. Layers and frameworks have no finite fragments, so there it closes the small rings that cross the cell boundary instead, such as the 6-rings of graphite and h-BN. While the switch is on, the Bonds tab shows its two settings: **Ignore bonds to metals** (on by default, so carbonates, sulfates and MOF linkers are completed while metals and ionic solids are left alone) and **Close rings in networks up to** (**off** or 3–8 atoms, default **6 atoms**). Like Neighbour Bonds it follows the bond cutoffs and pair visibility, and both settings are saved with `.crysviz` files and share links.

## Good to know

- **Link colors of periodic copies** (at the top of the composition box) controls whether edits apply to a source atom/bond and all its periodic images together (default), or whether each displayed image can be styled independently.
- **Apply styles to trajectory** (in the header, shown for multi-frame structures) copies all of the current frame's atom/bond/polyhedra styling to every other frame at once.
- **Reset Colors** clears colour customisations (atoms, periodic copies, bonds, polyhedra and individual arrow colours); **Reset Styling** additionally resets opacity, size, visibility, cut-plane immunity and hidden arrows. Press and hold either for the whole trajectory.
- **Show Charges** (in the Features window, or **Aˣ⁺** in this window's header) draws a small formal-charge badge (`3+`, `2−`, …) next to every atom that carries an oxidation state, depth-tested so badges on hidden atoms don't float over the structure; overlapping badges are hidden rather than shoved aside. Atoms without an assigned oxidation state get no badge. See **Atom labels and charges** above.
- The **❖** button toggles a movable **composition legend** over the scene — one entry per site composition, with pie slices for disordered sites. Its labels are editable in place, it can be locked from its long-press menu, and it is included in image exports.
- Per-element and per-atom colour overrides are **remembered per structure**: load the same file again later and they come back (Settings ▸ **Clear local data** forgets them).

## Shortcuts

- <kbd>Space <span class="key-sep">+</span> S</kbd> — toggle the Structure window's formula box open/closed.
- <kbd>Space <span class="key-sep">+</span> A</kbd> / <kbd>Space <span class="key-sep">+</span> B</kbd> / <kbd>Space <span class="key-sep">+</span> P</kbd> — jump straight to the Atoms / Bonds / Poly tab (opening the formula box if it's closed).
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> A</kbd> / <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> B</kbd> — toggle **Show Atoms** / **Show Bonds** without opening any window.
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> N</kbd> — toggle **Neighbour Bonds** (bonded atoms outside the cell).
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> R</kbd> — toggle **Complete Rings & Fragments**.

## How to use it

1. Open the Structure window (<kbd>Space <span class="key-sep">+</span> S</kbd>) and click a swatch to change the colour of a species or atom.
2. Press **Aₓ** to name every atom on screen, and **Aˣ⁺** to show the charges the file gives; set their sizes in Settings ▸ **Atom labels**.
3. Switch to the **Bonds** tab to adjust bonding windows with the range sliders, switch on hydrogen bonds, and toggle out-of-cell neighbours in the Features window.
4. Changes apply immediately in the 3D view — there's no "apply" step, except where noted above (press-and-hold Apply for the whole trajectory).

> **Note:** Style changes are visualisation-only and never alter the underlying structure data.

<img src="structure_info_tabs.png" alt="The Structure window for C₃N₄ (C12N16, 28 atoms): the header with the ✎, ❖, Aₓ and (dimmed, no charges in this file) Aˣ⁺ buttons, Link colors of periodic copies, the Atoms, Bonds and Poly tabs, rows for C (12, 42.9%) and N (16, 57.1%), Reset Colors, Reset Styling and the cell volume" width="318">

## Try it — isolate one sublattice

1. Open the Structure window (<kbd>Space <span class="key-sep">+</span> S</kbd>) and go to the **Atoms** tab.
2. Toggle the other species off, or drop their opacity, so only the sublattice of interest stays solid.
3. Switch to the **Bonds** tab and hide every pair except the one of interest — the result is a clean, publication-ready view to export from [Export & Share](#sharing-export/export-share).
