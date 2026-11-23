# Viewer Tools: Selection Inspector

The Selection Inspector shows the selected atoms in a small 3D view of their own, beside the scene: the bonds between them, the length of every bond, and every angle between two of those bonds that meet at an atom. Above the view, a summary gives the number of atoms and their composition, the number of bonds and angles, and the mean bond length. Where the [Distance and Angle tools](#measurement/distances-angles) measure one value at a time, the inspector shows every length and angle of a coordination environment, a molecule or any other group of atoms at once.

<img src="selection_inspector.png" alt="The Selection Inspector on a C atom of C₃N₄ and three of its N neighbours: bond lengths, the angles between the bonds, and a summary with the mean bond length" width="420">

## Opening it

Select atoms in the 3D view, then press **Inspect** on the selection bar at the top of the Structure window (it appears whenever atoms are selected; if the window is closed, open it with <kbd>Space</kbd> + <kbd>S</kbd>). The [functionality search](#basics/functionality-search) (<kbd>Ctrl <span class="key-sep">+</span> F</kbd>) finds it too: type "Selection Inspector". It opens in the side dock on the right, or wherever it was last moved to.

## Choosing atoms

The inspector follows the selection in the main view live:

- **Double-click** an atom to select it, <kbd>Shift</kbd> + double-click to add more, <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + double-click to toggle one, or <kbd>Shift</kbd> + drag a rectangle (mouse only) to add a region — see [Selecting Atoms](#measurement/selecting-atoms). No measuring, hide or restore mode may be active.
- **Ctrl/⌘-click** an atom in the inspector's own view to remove it there.
- Each structure in the Files window keeps its own selection; switching structures brings it back.

Bonds are found with the lengths set in the Structure window's **Bonds** tab, so the inspector shows the same bonds as the main view.

### Adding bonded neighbours

The **add-neighbour** button at the top (an atom, a faint atom and a +) shows every atom bonded to the selection faintly in the view. Click a faint atom to add it, in the main view too; the tool stays on and now also offers the new atom's neighbours, so the selection grows bond by bond. Press the button again, or <kbd>Esc</kbd>, to finish: the faint atoms that were not picked disappear. **Add all** adds every bonded neighbour at once. The count beside the buttons says how many neighbours there are; the **ⓘ** explains the tool.

<img src="selection_neighbours.png" alt="The add-neighbour tool on: bonded neighbours of the selection drawn faintly, ready to be clicked" width="420">

> **Note:** While **Link colors of periodic copies** (Structure window) is on, a selected atom stands for all its periodic copies, so another copy of a selected atom — an N on the far face of the cell, say — cannot be added beside it. The count says how many such copies there are, and an amber note under the view points this out; switch the option off to select exact copies. The selection is kept either way.

## The view

Drag to rotate and scroll to zoom. The view frames itself when the inspector starts on a new set of atoms; adding or removing atoms, or showing neighbours, leaves it where it was turned to. **Double-click** to re-centre (on the faint neighbours too while the tool is on). The view draws at the screen's full resolution, so labels stay sharp on high-resolution screens.

## Labels

- **Aₓ** and **Aˣ⁺**, in the top-right corner next to the title, write each atom's name on it (`C1`, `N16`, or the orbit's name such as `N6 4e` under a [Wyckoff lock](#symmetry/wyckoff-mode)) and its charge beside it (`4+`, `2−`, when the file gives one). They are the same switches as in the Structure window's header (see [Atom labels and charges](#colors-colormaps/atom-bond-styling)): pressing one here switches the names or charges in the 3D view too. The faint atoms of the add-neighbour tool get neither.
- **Lengths** and **Angles** show or hide all bond-length or all angle labels. **Measured** shows or hides the distances and angles measured in the 3D view (see below).
- **Point at a label** (tap it, on touch) and press the small **×** beside it to hide just that one. **Show all labels** brings every hidden label back. A hidden label stays hidden while the selection changes, as long as its bond or angle is still shown.
- **Move labels** lets labels be dragged clear of each other with mouse or finger. While it is on, the view does not turn. A moved label draws a thin grey line back to the centre of its bond or the middle of its arc, stays beside it as the view turns, and keeps its place in an exported image. While placing, each moved label has a **↺** on its left that puts just that one back. **Reset** (tooltip *Reset positions*), which appears after **Show all labels** once a label has been moved, puts them all back. Press **Move labels** again to turn the view again.
- **Size** sets the size of three kinds of label, each as a multiple of its default (0.5–3 ×): **Values** (the length and angle labels, and the measurements), **Atoms** (the names) and **Charges** (the charge badges). It is the inspector's own setting, independent of the 3D view's sizes in Settings ▸ **Atom labels**.
- **Colours** sets the colour of the values, of the compared values (while comparing), of the length and angle label backgrounds, and of the angle arcs — black values on white labels for a paper figure, say. Click a swatch for the colour picker; **Reset** goes back to the defaults.

Names, charges and measurements hide one by one with their **×** and move with **Move labels** like the length and angle labels.

The [Polyhedron Inspector](#analysis/polyhedra-analysis) has the same label controls, with its own settings.

## Measurements from the 3D view

A distance or angle measured in the 3D view with the [Distance and Angle tools](#measurement/distances-angles) is drawn in the inspector too when all its atoms are inspected — the same copies of them, so a distance to an atom in the next cell needs that copy selected. It is drawn as in the main view: a dashed line from atom to atom (or two legs and an arc for an angle) in the measurement colours, with its value on a pill of the same colour, and its [error](#measurement/cif-errors) for a CIF read with errors. Changing the colours, the line style or its opacity in Settings ▸ **Measurements** restyles it here as well.

A measurement that repeats a bond length or an angle the inspector already labels is not drawn a second time. **Measured** hides all of them; removing a measurement in the 3D view removes it here.

<img src="selection_annotations.png" alt="The Selection Inspector on the Ti at the centre of rutile and two of its O neighbours: the names Ti2, O1 and O2 on the atoms with their charge badges 4+ and 2−, the two Ti–O bonds of 1.948 Å, the O–Ti–O angle of 81.2°, and the O–O distance measured in the 3D view, 2.536 Å, as a dashed blue line; Aₓ and Aˣ⁺ pressed in the title row, and the Size row with Values, Atoms and Charges" width="420">

## Comparing with a second structure

**Compare** shows every length and angle of the selection in a second structure too, in a second colour — experiment and DFT, before and after a relaxation, two steps of a trajectory:

1. Select the atoms in the structure to inspect.
2. In the **Files** list, tick the checkbox of the one structure to compare with. Compare is greyed out until exactly one other structure is ticked. For a trajectory, its row's **Step** is the frame compared with.
3. Press **Compare** (press it again to stop). It does not need the Structure Overlay & Comparison window.

Each label then shows the inspected structure's value first and the compared one second, e.g. `1.386 1.389 Å`.

Two structures are only compared when they are the same structure closely enough: the same number of atoms of each element, cells within 15 % in every length and 10° in every angle, and every atom matched to a partner within 40 % of the shortest interatomic distance (at most 1 Å). Atoms are matched by file order, or else by the nearest atom of the same element after the best rigid shift (a different origin). The line under the controls says which structure is compared and how closely they match, or why they are not compared.

A **legend** in the corner of the view names the two structures, in the two value colours. Click a name to edit it, and drag the legend's **⦀** grip to move it anywhere in the view.

<img src="selection_compare.png" alt="Compare: an SiO4 tetrahedron of a quartz CIF read with its errors, compared with an error-free quartz; each label shows the first value with its error and the second value in red, with a legend naming the two files" width="420">

## Errors from a CIF

For a CIF read with its errors (standard uncertainties), every length and angle is written with its error in parentheses, `1.6047(17) Å`, and so is the mean bond length. The summary then has an **Errors: s.u. from the CIF** row. With Compare on, each structure's values carry that structure's own errors when it has them. See [Errors from CIF Files](#measurement/cif-errors).

## Exporting the view

**Export image…** saves the inspector's view through the main image dialog — the same sizes, aspect, margin, transparent background and PNG or SVG — with the legend drawn on it as on screen. The SVG embeds the 3D view as an image, with the legend as editable text.

**Background** (next to Export image…) sets the view's background colour, used for the exported image too (white for a paper figure, say). Until one is chosen, it is the main view's background.

## How to use it

1. Select a few atoms in the 3D view (double-click one, then <kbd>Shift</kbd> + double-click the others).
2. Press **Inspect** on the Structure window's selection bar.
3. Use the **add-neighbour** button to grow the selection bond by bond, or **Add all**.
4. Press **Aₓ** and **Aˣ⁺** for the atoms' names and charges; measure a distance in the 3D view to add it here. Hide the labels not needed, move the rest with **Move labels**, and set **Size**, **Colours** and **Background**.
5. Optionally tick a second structure in the Files window and press **Compare**.
6. Press **Export image…** to save the view.
