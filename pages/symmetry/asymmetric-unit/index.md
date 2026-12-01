# Symmetry Analysis: Asymmetric Unit

The **asymmetric unit** of a space group is the smallest part of the unit cell from which the symmetry operations regenerate the whole crystal — the "irreducible wedge". The Symmetry window's **Asymmetric unit** card draws it as a translucent convex polyhedron inside the conventional cell, which shows at a glance which atoms are crystallographically independent.

## Showing the wedge

Click **Show Asymmetric Unit** (it becomes **Hide Asymmetric Unit**, in the theme's accent colour, while shown). The wedge is only defined in Moyo's symmetrised standard **conventional cell**, so CrysViz first runs the conventional-cell analysis. If the structure on screen is not already that cell, it asks *Make the conventional cell?*, saying what the structure is (for example a primitive cell of the centred lattice, or a supercell):

- **Make the conventional cell (new row)** symmetrises it, as **Conv. Cell** does: a new row `sym_conv_<name>` is created and selected, the wedge is drawn in it, and the status line says *Symmetrised to the conventional cell — the wedge is drawn in it*. With the Wyckoff editor on, the new row is locked too, at the same tolerance (see [Wyckoff Mode](#symmetry/wyckoff-mode)).
- **Cancel** draws nothing.

The answer is remembered for that structure for the session (**Cancel** is not). In the rare case that the frame still differs, the wedge is drawn with a thin outline of the conventional cell to show where it sits.

The wedge is taken from a table of all 530 space-group settings (from the httk data generators, CC-BY-4.0), fetched once (~9 MB) on first use. The tabulated wedge may be moved by a whole lattice translation so that it sits inside the 0–1 cell; the card notes the shift when that happens.

<img src="asymmetric_unit.png" alt="Diamond-structure Si (Fd-3m) with Hide Asymmetric Unit on and Highlight atoms inside ticked: the wedge, 1/192 of the cell with 5 faces, drawn at a corner of the conventional cell, the one atom inside it ringed, and the card listing the inequalities, the drawn shape and the note that it is shown shifted by (0, 1, 1) into the cell" width="1125">

## What the card reports

- **Volume** — `1/N of the cell`, where N is the number of symmetry operations of the setting.
- **Faces** — the number of faces of the wedge (4 to 9).
- **Asymmetric unit** — the inequality list verbatim, e.g. `0<=x<=1/2; 0<=y<=1/2; …`, including boundary conditions in brackets such as `x<=1/2 [y<=0]`.
- **Shape only (drawn)** — the same without the boundary clauses; the drawn body is this convex shape (the difference is a surface of zero volume).

## Controls

- **Colour** swatch (with a Reset to the palette's default) and an **Opacity** slider (0–1, default 0.22) repaint the wedge live.
- **Highlight atoms inside** — rings every atom (and periodic image) whose position lies inside the wedge with a halo in the wedge colour; positions on the boundary count as inside, since special positions sit on the wedge's faces. The status reports how many atoms are inside and how many images are ringed.

The wedge survives theme switches and cell strain in the Wyckoff editor, but is dropped when another structure is selected or the cell changes (supercell, vacuum, transformation, variable-cell frame). When atoms are moved, deleted, added, hidden or shown while the cell stays the same (in Modify Structure, in Hide mode, on a trajectory frame with the same cell, during an MD run or a relaxation), the symmetry found may no longer hold, so the wedge is hidden and the card says *The atoms changed since the symmetry was found, so the asymmetric unit is hidden.* with a **Recompute** button, which runs the analysis again for the atoms as they are. If the atoms come back exactly to where they were (an undo, or a trajectory back on the analysed frame), the wedge is drawn again without a click. Edits in the Wyckoff editor keep the symmetry and are followed. The wedge is drawn by the raster pipelines and the SVG export, not by the ray/path tracers.

## How to use it

1. Load a structure and open the Symmetry window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>).
2. Click **Show Asymmetric Unit**; if asked, choose **Make the conventional cell (new row)**.
3. Tick **Highlight atoms inside** to see which atoms the wedge contains, and read off the inequalities in the card.
4. Adjust colour and opacity for a screenshot; **Hide Asymmetric Unit** removes it again.

> **Note:** The Asymmetric unit card has no keyboard shortcut of its own; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> opens the Symmetry window it lives in.
