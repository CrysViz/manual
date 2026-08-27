# Colors, Bonds & Atom Styling

Every atom, bond, and element can be restyled independently, right down to a single atom.

## Per-element styling

Each element in the composition list has its own row: a visibility toggle, a swatch (opens a color + **Alpha** + **Size** editor for that whole element), a count/percentage, and a **Keep visible across cut planes** toggle (exempts that element from any active [cut planes](#planes/cut-planes)). The element editor also has **Reset** (back to the default color/opacity/size) and **Apply to Trajectory**, which pushes that element's color to every frame of the current trajectory in one click.



> **Note:** Changing the setting for an element overwrites the custom color chosen for the atoms in this species. Therefore, it is recomended to choose an overall element color first and then start highlighting individual atoms.

## Per-atom styling

Expand an element row to get one row per atom (or, if **Link periodic copies** is off, one row per displayed periodic image — useful if you want to color just a boundary copy differently) or Wyckoff position in Wyckoff mode. Each atom row has the following buttons:

- **Edit**: its own color, alpha, and size, independent of the element default.
- **Position**: a fractional-coordinate editor (disabled if the atom's position is fixed by an active [Wyckoff orbit](#symmetry/wyckoff-mode)).
- A cut-plane "immunity toggle", same as the element-level one but scoped to just this atom. (open cricle at the end of the line).
- Clicking the row (outside its buttons) highlights that atom in the 3D view and picking an atom in the scene scrolls (double click) opens the panel and highlights its row.

## Bonds

The Bonds tab mirrors the Atoms tab's structures, showing a visibility toggle, the involved elements, a toggle expand the inidividual bonds tas, a label with the number of bonds and  the percentage of these bonds compare to the total number of bonds and finally the cut-plane immunity toggle. 

- **Color**: Clicking on the Color dot alows to choose a custom color instead of the element color split 

- **Custom bond lengths**: override the default min and max cutoff for any element pair. 

- Each individual bond row can be used to customise each bonds color, alpha, and diameter.

  

## Good to know

- **Link periodic copies** (in the Structure panel header) controls whether edits apply to a source atom/bond and all its periodic images together (default), or whether each displayed image can be styled independently.
- A long press on apply allows to **Apply styles to trajectory** copies all of your current-frame atom/bond/polyhedra styling to every other frame at once.
- **Reset Colors** clears color customizations only; **Reset Styling** additionally resets opacity, size, and cut-plane immunity back to defaults.
- **Show Charges** (in the Features panel) draws a small formal-charge badge (`3+`, `2−`, …) next to every atom that carries an oxidation state. Atoms without an assigned oxidation state get no badge.

## Shortcuts

- <kbd>Space <span class="key-sep">+</span> S</kbd> — toggle the Structure panel's formula box open/closed.
- <kbd>Space <span class="key-sep">+</span> A</kbd> / <kbd>Space <span class="key-sep">+</span> B</kbd> — jump straight to the Atoms / Bonds tab (opening the formula box if it's closed).
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> A</kbd> / <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> B</kbd> — toggle **Show Atoms** / **Show Bonds** without opening the panel at all.
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> N</kbd> — toggle **Neighbour Bonds** (bonded atoms outside the cell).

> 

<img src="structure_info_tabs.png" alt="The Structure Info panel with Atoms, Bonds and Poly tabs" width="380">

