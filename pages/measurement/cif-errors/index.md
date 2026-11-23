# Viewer Tools: Errors from CIF Files

A CIF (or magnetic mCIF) from a structure refinement gives an error for most of its numbers: the **standard uncertainty** (s.u., also called the estimated standard deviation, *esd*), written as digits in parentheses after the value. `_cell_length_a 4.9160(1)` means *a* = 4.9160 ± 0.0001 Å, and an atomic coordinate `0.4135(3)` means 0.4135 ± 0.0003.

CrysViz can read these errors and carry them into the measurements. Distances and angles are then written the way a crystallographic paper writes them, with the error in the last digits:

- `1.6047(17) Å` — 1.6047 ± 0.0017 Å
- `109.21(9)°` — 109.21 ± 0.09°

## Reading the errors

When a CIF or an mCIF that gives errors for its cell or its atomic coordinates is loaded, CrysViz asks whether to read them:

- **A CIF that declares a space group** shows its symmetry dialog (keep the symmetry, symmetrise, or load as a normal structure — see [File Formats ▸ CIF files with symmetry](#loading-structures/file-formats)) with an extra tick box, **Also read the errors (standard uncertainties)**, ticked by default. A line under it says what the file gives errors for, for example *the cell (a, b, c) and 4 of 6 atomic coordinates*. Leave it ticked (or untick it), then choose what to do with the symmetry as usual.
- **A CIF without symmetry** (P1) and a **magnetic mCIF** get a short dialog of their own, **Read errors from the CIF?**, with **Read the errors** and **Load without errors**.

Reading the errors is the default. CrysViz remembers the last answer and offers it as the default the next time, so after one **Load without errors** the tick box starts unticked; pressing <kbd>Esc</kbd> also takes that default. A CIF that gives no errors loads exactly as before, with no extra question. A file loaded without errors drops them: load it again to read them.

<img src="cif_errors_dialog.png" alt="The CIF symmetry dialog for a quartz CIF, with the 'Also read the errors' tick box ticked" width="478">

## Where the errors are shown

With the errors read, every length and angle measured in that structure carries its error:

- **Measurement labels** — the [Distance and Angle tools](#measurement/distances-angles) write `1.6047(17) Å` instead of `1.605 Å`.
- **[Selection Inspector](#measurement/selection-inspector)** — each bond length and angle label in its 3D view, and the **mean bond length** in its summary. The summary gets an extra row, **Errors: s.u. from the CIF**, which marks the values in parentheses as errors at a glance. With **Compare** on, each structure's values carry that structure's own errors, e.g. `1.6047(17)  1.647 Å` against a structure without errors.
- **Polyhedron Inspector** — each bond length and angle label, and the **volume**, **bond-length distortion** and **angle variance** in its summary, e.g. `2.1376(19) Å³` (see [Polyhedra Analysis](#analysis/polyhedra-analysis)).
- **Measurements in the inspectors** — a distance or angle measured in the 3D view that also shows in an inspector (its **Measured** switch) carries the same error there.
- **Files window ▸ Parameters** — the lattice vectors, the cell parameters and volume, the fractional positions and the Wyckoff coordinates; see **Errors in the Parameters section** below.

Errors are **not** shown in the Bonds tab of the Structure window or the Force Histogram: these always show plain values. The [Bond Length Histogram](#analysis/bond-histograms) does show them, in the list of bonds under the pointer and in its **Show distances** labels.

<img src="inspector_errors.png" alt="The Selection Inspector on an SiO4 tetrahedron of quartz (quartz_errors.cif): bond lengths such as 1.6047(17) Å and 1.6135(12) Å, angles such as 110.52(8)°, and the summary with mean bond length 1.6091(5) Å and Errors: s.u. from the CIF" width="451">

The number of decimals follows the error: the error is written to one significant digit, or to two when they start with a 1 (`(12)` but `(3)` — the usual "rule of 19"), and the value is rounded to the same digit. An angle with an error of 2.5° is therefore written `140(2)°`, without a decimal. A value whose atoms carry no error at all (an angle fixed by symmetry, for example) is written as usual, without parentheses.

## Errors in the Parameters section

The **Parameters** section of the [Files window](#loading-structures/files-window) writes the structure's own numbers with their errors, while **Show CIF Errors** is on:

| Block | With the errors | Where the error comes from |
|---|---|---|
| Lattice vectors (Å) | `4.91600(10)  0.000000  0.000000` | the cell parameters' errors, through the cell's orientation |
| *a, b, c, α, β, γ*, *V* | `a = 4.91600(10) Å`, `V = 113.131(5) Å³` | the cell parameters the CIF refines; the volume through all of them |
| Fractional positions | `0.4135(3)  0.2669(3)  0.7858(2)` | the atom's site |
| Wyckoff positions | the orbit's representative, as above | the orbit's site |

A note under the cell parameters, *Errors from the CIF in parentheses*, says where the digits come from. The **⧉** copy buttons copy the values with their errors, as shown.

Three details are worth knowing:

- **The cell's symmetry is kept.** In a hexagonal or tetragonal cell *a* and *b* move together, so the volume of quartz gets σ(*V*) = √3 *a c* σ(*a*) ⊕ (√3/2) *a*² σ(*c*). That is larger than if *a* and *b* were independent: their errors move together and add up, where two independent errors would add in quadrature and give the smaller √(3/2) *a c* σ(*a*) for the first term. Angles that the symmetry fixes (90°, 120°) and numbers the file gives exactly (`0.5`, `0.66667` without parentheses) have no error.
- **A lattice vector's components** depend on how the cell is oriented. CrysViz puts *a* along *x* and *b* in the *xy* plane (as a CIF reader does), so the *x* component of *a* carries σ(*a*) and its *y* and *z* components are exactly zero; *b* = (*b* cos γ, *b* sin γ, 0) shares the error of *b* between its two components. A cell turned in space turns its errors with it.
- **Symmetry copies** get their site's error through the operation that made them: for the copy (−*y*, *x* − *y*, *z* + ⅔) of an O at (0.4135(3), 0.2669(3), 0.7858(2)), the second coordinate *x* − *y* = 0.1466 gets √2 × 0.0003 = `0.1466(4)`.

**Cartesian positions** (the **cart** button) are always shown without errors. A **supercell** keeps the errors: its longer cell vectors and the fractional positions are scaled with it (`a = 9.8320(2) Å` and `0.20675(15)` in a 2 × 1 × 1 quartz). As everywhere else, an atom moved from where the CIF puts it, or a changed cell, loses its error.

<img src="params_errors.png" alt="The Parameters section for a quartz CIF read with its errors: lattice vectors such as 4.91600(10), the cell parameters a = 4.91600(10) Å and V = 113.131(5) Å³, a note on the errors, and fractional positions such as 0.4135(3)" width="370">

## Show CIF Errors

The **Features** window has a **Show CIF Errors** switch (on by default). Switch it off to write every value plainly again — for a screenshot, say — and back on to bring the errors back; nothing is lost either way. It does nothing for structures that were loaded without errors. Like the other Features switches it follows **Shared view for all structures**, and the search (<kbd>Ctrl <span class="key-sep">+</span> F</kbd>) finds it for "errors", "esd" or "standard uncertainty".

## How the errors are calculated

The error of a distance or angle is propagated from the errors the CIF gives for the six cell parameters and for the fractional coordinates of every atom involved (first-order error propagation). A derived value — the mean bond length, a polyhedron's volume, bond-length distortion or angle variance — is propagated through exactly the calculation that gives it, as one function of the same parameters, so an atom shared by several bonds is counted once, not once per bond. Three details make this match what crystallographic programs report:

- **Symmetry copies count as the same atom.** Every atom in the cell is a symmetry copy of one atom of the asymmetric unit (a *site*), and CrysViz propagates through the site's coordinates, not the copy's. When a bond joins an atom to its own symmetry copy — an atom and its inversion image, for example — moving the site moves both ends at once, and the error is correspondingly larger than for two independent atoms.
- **Special positions keep their constraints.** A coordinate fixed by symmetry (`0`, `1/2`, `2/3`, given without an error) does not contribute, and coordinates that symmetry ties together move together: an atom at (*x*, 2*x*, *z*) has one parameter for *x* and *y*, with the error of the more precisely written of the two. An angle that symmetry fixes exactly (180° through an inversion centre, say) has no error.
- **Symmetry-tied cell parameters move together**: *a* = *b* in a tetragonal, hexagonal or trigonal cell, *a* = *b* = *c* in a cubic one. Moving *a* alone would break the cell's symmetry; in a hexagonal cell that would make angles near 120° look far less certain than they are.

The site symmetry and the tied cell parameters come from the file's own symmetry operations (and its `_atom_site_site_symmetry_order`, when given). On a general position in a triclinic, monoclinic or orthorhombic cell nothing is tied, and every parameter counts on its own.

A CIF does not contain the correlations between the refined parameters (the variance–covariance matrix), and it gives each error rounded to one or two digits. The errors are therefore the best estimate that can be computed from a CIF alone, not the refinement program's own values.

### Comparing with SHELXL and VESTA

A CIF written by SHELXL lists bonds and angles with errors from the full covariance matrix (`_geom_bond`, `_geom_angle`). Checked against those tables in five structures refined with SHELXL (818 values), CrysViz gives the same error in about three quarters of the cases and is otherwise one off in the last digit (from 0.8 to 1.4 times SHELXL's). The values themselves can also differ in the last digit, because SHELXL computes them from unrounded coordinates while the CIF's atom table rounds them. Angles fixed by symmetry, which SHELXL sometimes prints with a tiny error such as `180.00(8)`, have none in CrysViz.

VESTA computes the same error from the same CIF, but rounds it **up**: an error of 0.0209 Å is `(3)` in VESTA and `(2)` in CrysViz and in SHELXL's own table. Rounding to the nearest digit is the usual practice.

## When an error disappears

An error belongs to the structure exactly as the CIF gives it. CrysViz therefore shows no error, rather than a wrong one, for a measurement as soon as:

- one of its atoms has been **moved** away from where the CIF puts it — by more than its own error, or by more than the precision of the number in the file when it has none. Symmetrising at load normally moves atoms by less than that, so they keep their errors;
- the **cell** has changed (a lattice transformation or strain, a relaxation, molecular dynamics);
- an atom is **new** — added in the editor, or added as a new Wyckoff site.

A **supercell** keeps the errors: every copy of an atom keeps its site, and the measurement is taken back to the CIF's cell, so a bond has the same error in every copy. Going back to 1×1×1 keeps them too.

## Saving the errors

The errors are saved with the structure in a `.crysviz` file and in a share link (and the **Show CIF Errors** setting with them), including a supercell's. Opening the file or the link brings them back on the same atoms, read and shown as before, without asking again.

## How to use it

1. Load a CIF that gives errors (drag it into CrysViz, or use **Upload** in the Files window).
2. In the dialog, tick **Also read the errors** (or press **Read the errors** for a CIF without symmetry).
3. Measure a distance or an angle with the Measure toolbar, or select atoms and press **Inspect** for the Selection Inspector: values appear with their error, e.g. `1.6047(17) Å`.
4. Unfold **Parameters** in the Files window to read the cell, the positions and the Wyckoff coordinates with their errors, and copy them with **⧉**.
5. Switch **Show CIF Errors** in the Features window off to show plain values, and on again to bring the errors back.
