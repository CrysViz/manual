# Polyhedra: Colour Polyhedra by a Property

Polyhedra are normally coloured by element and category, with the colours set in the [Polyhedra List](#polyhedra/polyhedra-list). The **Colour** section at the bottom of the **Polyhedra** window can instead paint every polyhedron by a number computed from its own shape: how distorted it is, how large, or how it is turned. A colour bar gives the scale. The colours are computed again on every frame of a trajectory, relaxation or MD run, so a distortion or a change of the tilt pattern can be followed as it happens.

<img src="poly_colour_scene.png" alt="The CaTiO3 tilt model as a 2 × 2 × 2 supercell, seen down c in a parallel projection with only its 128 TiO6 octahedra drawn, opaque with black edges and coloured by Tilt about c: orange octahedra (−7.8°) and light-blue ones (+7.8°) alternate in a checkerboard, each turned the opposite way to its four neighbours, and the octahedra stacked below each one along c, seen slightly from the side, have its colour; on the right the colour bar Tilt about c (°) from −10 to 10" width="833">

The tilt model of the walkthrough below, coloured by **Tilt about c**: every octahedron is turned by 7.8° about c, the opposite way to its four neighbours in the layer, and the slightly oblique view shows the octahedra stacked beneath each one along c in the same colour, the in-phase tilt *c*<sup>+</sup>. For this picture the model was made a 2 × 2 × 2 supercell in the **Cell & Supercell** window, with **Show Periodic Images** off; **Show Atoms** and **Show Bonds** (Features window) and **Show Unit Cell** (Visual window) were switched off; in the Poly tab the **Ca** row was switched off and the **Ti** row given **Alpha** 1.00 and a black **Edge** colour, shown with **Edges** set to **Style** and a **Polyhedra Edge Width** of 3. The colour bar's limits were typed as −10 and 10 and the bar floated beside the structure, the camera was switched to a parallel projection (**Perspective ⇄ Parallel** in the Visual window's Camera section), and the picture was saved with **Download ▾ ▸ Image…**.

## The Colour section

- **Colour by** — the property: **Style** (the colours of the Poly tab's element rows and categories, the default), **Bond-length distortion**, **Bond-angle variance**, **Quadratic elongation**, **Volume**, **Tilt about a**, **Tilt about b**, **Tilt about c** or **Total rotation**. The menu's tooltip gives a one-line definition of the chosen property.
- **Colour map** — shown once a property is chosen. **Automatic** takes the diverging map Managua, centred at 0, for the three tilts, which have a sign, and Viridis for everything else. Any of the eight maps (**Viridis**, **Managua**, **Spectral R**, **Batlow**, **Hawaii**, **Plasma**, **Heatmap**, **Jet**; see [Colour Maps & Colour Bars](#colors-colormaps/colormaps)) can be chosen for any property.
- **Grey the rest** — shown once a property is chosen, on by default. A polyhedron the property does not apply to gets no value and is drawn in a neutral grey (#808080), so it does not read as a value of the scale: with **Tilt about c**, the 9-coordinated Ca polyhedra of a perovskite are grey while the octahedra are coloured by their tilt. Switched off, such polyhedra keep their Poly-tab colours, faces and edges.
- **Edges** — shown once a property is chosen: the edge colour of the polyhedra coloured by the property (and of the grey ones). **Grey** (the default) is a darker grey (#555555), **Property** gives each polyhedron's edges its face colour, **Style** keeps the edge colours set in the Poly tab.
- **Tilt axes** — shown for the three tilts and **Total rotation**: the reference axes they are measured against, **Automatic**, **Cell axes** or **Matrix** (see *Tilt axes* below).
- The colour bar, docked under the controls while a property is chosen and polyhedra are shown, labelled with the property and its unit, e.g. *Tilt about c (°)*; on a trajectory a line under it says over how many frames its range was fitted (see *The colour bar* below).

The opacity and the visibility of every polyhedron stay those set in the Poly tab, for its element, its category or itself. **Style** gives the polyhedra back their Poly-tab colours, edges included. Removing the **Polyhedra** window from the sidebar sets **Colour by** back to **Style**; folding or moving the window leaves the colouring as it is.

## The properties

In the formulas, *n* is the number of corners, *l*<sub>*i*</sub> the distances from the centre atom to the corners, ⟨*l*⟩ = (1/*n*) Σ<sub>*i*</sub> *l*<sub>*i*</sub> their mean, and θ<sub>*i*</sub> the corner–centre–corner angles.

| Property | Unit | Applies to | Regular polyhedron |
| --- | --- | --- | --- |
| **Bond-length distortion** | none | every polyhedron with a centre atom, any coordination number | 0 |
| **Bond-angle variance** | °² | coordination numbers 4 and 6 | 0 |
| **Quadratic elongation** | none | coordination numbers 4 and 6 | 1 |
| **Volume** | Å³ | every polyhedron, cages included | — |
| **Tilt about a**, **b**, **c** | ° | tetrahedra and octahedra in shape (see below) | 0 when aligned with the tilt axes |
| **Total rotation** | ° | tetrahedra and octahedra in shape (see below) | 0 when aligned with the tilt axes |

### Bond-length distortion

Baur's distortion index (W. H. Baur, *Acta Cryst.* B**30**, 1195 (1974)), the mean deviation of the bond lengths from their average, as a fraction of the average:

Δ = (1/*n*) Σ<sub>*i*</sub> |*l*<sub>*i*</sub> − ⟨*l*⟩| / ⟨*l*⟩

It sees bond lengths only: an octahedron with six equal bonds has Δ = 0 however much its angles are bent. It needs a real centre atom, so cages get no value (grey, with **Grey the rest**). This is the same number the [Polyhedron Inspector](#analysis/polyhedra-analysis) shows as **Bond-length distortion** for one polyhedron: in rutile (<a href="samples/TiO2_rutile.vasp" download>TiO2_rutile.vasp</a>) both give 0.0077 for the TiO₆ octahedra.

### Bond-angle variance

Robinson's bond-angle variance (K. Robinson, G. V. Gibbs, P. H. Ribbe, *Science* **172**, 567 (1971)), in °²:

σ² = Σ<sub>*i*=1…*m*</sub> (θ<sub>*i*</sub> − θ<sub>0</sub>)² / (*m* − 1)

For a tetrahedron the sum runs over all *m* = 6 corner–centre–corner angles, with θ<sub>0</sub> = 109.47°. For an octahedron it runs over the *m* = 12 *cis* angles, with θ<sub>0</sub> = 90°; the three *trans* pairs, taken as the pairs with the largest angles, are left out. It sees angles only: it is 0 whenever the angles are ideal, even if the bond lengths differ. It is the Inspector's **TAV** or **OAV** (angle variance): 28.50 °² for the TiO₆ octahedra of rutile.

### Quadratic elongation

Robinson's quadratic elongation (same reference):

⟨λ⟩ = (1/*n*) Σ<sub>*i*</sub> (*l*<sub>*i*</sub> / *l*<sub>0</sub>)²

where *l*<sub>0</sub> is the centre-to-corner distance of the regular polyhedron with the same volume *V* as this one (the volume of its convex hull): *V* = (4/3) *l*<sub>0</sub>³ for an octahedron and *V* = (8√3/27) *l*<sub>0</sub>³ for a tetrahedron. ⟨λ⟩ is 1 for a regular polyhedron and larger for any distortion, of the lengths or of the angles, and does not depend on the size of the polyhedron. As *l*<sub>*i*</sub> is measured from the centre atom, a cation off the centre of an otherwise regular octahedron raises it too. Rutile's octahedra give 1.0082.

### Volume

The volume of the convex hull of the corner atoms, in Å³: the quantity of the [Polyhedra Volume](#analysis/polyhedra-analysis) histogram and of the Inspector's **Volume** (9.904 Å³ for rutile's octahedra). It applies to every polyhedron, cages included, and shows for example the different sizes of the A- and B-site polyhedra, or a local expansion around a dopant.

### Tilt about a, b, c and Total rotation

These four describe how a tetrahedron or an octahedron is turned relative to an ideal one aligned with the reference axes chosen under **Tilt axes**. CrysViz finds the rotation that best maps the ideal polyhedron onto the measured one, by a least-squares fit (B. K. P. Horn, *J. Opt. Soc. Am. A* **4**, 629 (1987)), and writes it as a rotation vector *ω* = θ *n̂*: the rotation angle θ times the unit vector *n̂* along the rotation axis.

- **Total rotation** is θ, between 0° and 180°, without a sign.
- **Tilt about a**, **Tilt about b** and **Tilt about c** are the components of *ω* along the first, second and third reference axis, in degrees, with the sign of the right-hand rule: a positive tilt about c turns the first axis towards the second. For a rotation about one axis that component is the exact angle; for several small tilts at once the three components are the usual tilt angles of the Glazer description. The names a, b and c stand for the three reference axes, which are the cell axes only with **Cell axes**.

For an octahedron the measured axes are the vectors between the corners of its three *trans* pairs, so a cation shifted off the centre (a ferroelectric B-site shift) does not show up as a tilt. For a tetrahedron the ideal corners point along (1, 1, 1), (1, −1, −1), (−1, 1, −1) and (−1, −1, 1) of the reference axes; a tetrahedron in the other setting, with a corner along (−1, −1, −1), reads as a 90° rotation. Because an octahedron or a tetrahedron looks the same after certain rotations, the fit picks the smallest rotation that matches; the values are meaningful as long as the tilts stay well below 45°.

The fit assumes that the corners do form an octahedron or a tetrahedron, and four or six corners alone do not make one: an A-site cation that happens to have six anions within its cutoff forms a flattened, irregular polyhedron, and its best-fit rotation would be a large angle without meaning. So the shape is tested first. For six corners, each of the three *trans* pairs must span at least 150° at the centre, the three axes between them must be within 25° of perpendicular, and the longest centre–corner distance may be at most 1.5 times the shortest. For four corners, all six corner–centre–corner angles must be within 30° of 109.47°, with the same limit on the distances, which leaves out square-planar and see-saw shapes. A polyhedron that fails the test gets no tilt and no total rotation: it is drawn grey with **Grey the rest**, and it counts neither towards the **Automatic** tilt axes nor towards the colour range. The other properties do not use this test.

### Cages

A cage has no centre atom. **Bond-length distortion** gives cages no value. For the other properties limited to coordination numbers 4 and 6, a cage with four or six corners is measured from the centroid of its corners: in CaB₆ (<a href="samples/CaB6.vasp" download>CaB6.vasp</a>) the `B6 cage · CN 6` octahedra read 0 for **Bond-angle variance** and **Total rotation** and 1 for **Quadratic elongation**, the values of a regular octahedron.

## Tilt axes

A tilt is a turn relative to something. For a perovskite the natural reference is the untilted cubic structure, with the octahedra's corners along the *pseudo-cubic axes* (the axes of that cubic cell). A tilted perovskite is rarely described in its pseudo-cubic cell, though: CaTiO₃, GdFeO₃ and many others are orthorhombic (*Pnma*), with a √2 × √2 × 2 cell whose a and b run at 45° to the pseudo-cubic axes. Measured against such cell axes every octahedron reads a large angle near 45° that says nothing about its tilt. **Tilt axes** sets the reference:

- **Automatic** (the default) — for each polyhedron type (each category, such as `TiO6`), CrysViz takes the mean orientation of all its octahedra or tetrahedra on screen and measures each of them against it. Corner-sharing octahedra cannot all tilt the same way: when one turns clockwise about c, its four neighbours in the *ab* plane turn anticlockwise. Averaged over the structure the tilts cancel, and the mean orientation is the untilted pseudo-cubic one, in any cell setting. Neighbours tilted in opposite senses then get opposite signs, and opposite colours on the diverging map. A grey line under **Tilt axes** names the axes found after the cell axes they lie nearest, e.g. *Pseudo-cubic axes 45° from a, b; along c*; with several types, each is listed with its own axes, separated by ·. During a trajectory or an MD run each frame starts from the previous frame's axes, so the axis named a stays a.
- **Cell axes** — the reference axes are *â* = **a**/|**a**|, then **b** made orthogonal to *â*, *b̂*′, and *ĉ*′ = *â* × *b̂*′. For a cell with right angles these are simply a, b and c. This suits a cell built from the cubic one, such as a cubic perovskite supercell or an MD cell made from it.
- **Matrix** — two rows, **Axis 1** and **Axis 2**, give the first two reference axes in terms of a, b and c: the row (1, −1, 0) is the direction **a** − **b**. Only their directions count, not their lengths. Axis 2 is made orthogonal to axis 1, and **Axis 3** is axis 1 × axis 2, shown as *axis 1 × axis 2 (computed)*, so the set is always right-handed; to turn axis 3 round, swap the two rows or negate one of them, as the note under the matrix says. Rows that are parallel, or zero, give no axes, and the tilts are not shown. The matrix keeps the reference fixed whatever the structure does, for example to compare the frames of a phase transition against one reference, or to keep a rotation that all polyhedra share visible.

<img src="poly_colour_matrix.png" alt="The Colour section with Colour by Tilt about c, Grey the rest on, Edges Grey, Tilt axes Matrix, Axis 1 = 1, −1, 0 and Axis 2 = 1, 1, 0 in terms of a, b, c, Axis 3 computed as axis 1 × axis 2, and the colour bar from −7.838 to 7.838" width="390">

Two things to know about **Automatic**:

- A rotation that every polyhedron of a type shares, a uniform turn of the whole framework, goes into the mean and reads as zero. That is what Glazer tilts need, but not, for example, a structure with one octahedron per cell, all turned the same way: use **Cell axes** or **Matrix** there.
- The mean is taken over the polyhedra drawn, periodic images included. The images at the cell faces then count twice or more, which shifts the mean in a cell with few polyhedra. In the tilted CaTiO₃ model of the walkthrough below, with **Show Periodic Images** on, the axes come out at *42° from a, b; 1° from c* and the tilts about c read 4.8° and −10.9° instead of ±7.8°. Switching **Show Periodic Images** off in the [Cell & Supercell](#loading-structures/cell-supercell) window counts each polyhedron once.

## The colour bar

- **Range.** The range is fitted to the values when a property is chosen, when **Tilt axes** or the matrix changes, and when another structure is selected; for the three tilts it is symmetric about 0. On a single structure the values are those on screen. On a trajectory (a loaded one, or the frames of a relaxation or MD run) they are taken over the frames: all of them for a short run, 25 evenly spaced ones, the first and the last among them, for a longer one; the tilts of the other frames are measured against the axes of the frame on screen. A line under the bar says so, e.g. *Range over 25 of 120 frames, evenly spaced*, or *Range over all 13 frames*; on a large run the bar first shows the range of the frame on screen (*Range of this frame; reading the trajectory (… frames)…*) and changes a moment later. A run still going is fitted over the frames it has so far. The range is then kept: the following frames use the same scale, so a colour means the same value throughout the run. **Auto Range** in the bar's menu (below) fits it again. When all values are equal, the range is widened a little around them. In a synthetic 120-frame test trajectory of a tilted CaTiO₃ model (`CaTiO3_tilts_md_like.xyz`, 360 atoms, as `examples/md_like/make_md_like.py` in the CrysViz repository makes it by default), with tilts swinging between +8° and −8° about c plus thermal noise, the frame on screen after loading (the last) alone spans −10.04° to 10.30°, while the range over 25 frames is ±10.4°.
- **Typed limits.** The boxes at the two ends of the bar take a minimum and a maximum (applied with <kbd>Enter</kbd>), for example −10 and 10 to compare several runs on one scale of ±10°.
- **Floating.** Dragging the bar by its grip (⦀) onto the 3D view floats it there. A long press on a floating bar opens its menu: **Horizontal**, **Vertical**, **Flip Side**, **Auto Range**, **Reset Size**, **Dock** (back into the window) and **Lock**. Clicking the legend edits its text.

## During playback, relaxations and MD

On every frame the property is computed again from the corners as they have moved, and the polyhedra are recoloured with it; with **Tilt axes** **Automatic** the mean orientation is found again too, starting from the previous frame's axes. The range stays as it was fitted over the trajectory's frames (see above), so the colours of all frames share one scale. How the polyhedra themselves follow the frames is described in [Trajectory Player](#trajectories/trajectory-player).

## Good to know

- **Colour by**, **Colour map**, **Grey the rest**, **Edges**, **Tilt axes** and the matrix are remembered in this browser; the range is fitted again. None of them are part of share links or `.crysviz` sessions.
- For the numbers of one polyhedron, with every bond length and angle labelled, use the [Polyhedron Inspector](#analysis/polyhedra-analysis).
- **Style** brings back the colours set in the Poly tab.

## How to use it

1. Switch on polyhedra (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>) and open the **Polyhedra** window; the **Colour** section is at its bottom.
2. Choose a property under **Colour by**; for a tilt, check the axes named under **Tilt axes**.
3. Read the values off the colour bar; type limits into its end boxes to compare structures or runs on one scale.

## Walkthrough: octahedral tilts in a perovskite

In a perovskite such as CaTiO₃ the TiO₆ octahedra share corners and turn as a framework. *Glazer notation* names the pattern by three letters for the tilts about the three pseudo-cubic axes, each with a superscript: **+** when successive octahedra along that axis turn the same way (in phase), **−** when they alternate (anti-phase), **0** for no tilt. CaTiO₃ and the other *Pnma* perovskites are *a*<sup>−</sup>*a*<sup>−</sup>*c*<sup>+</sup>: equal anti-phase tilts about the first two axes and an in-phase tilt about the third.

The sample is a CaTiO₃-like **model** with exactly that pattern, built from rigid octahedra (7° anti-phase about the first two pseudo-cubic axes, 8° in phase about c), in the √2 × √2 × 2 setting doubled along a and b: Ca₁₆Ti₁₆O₄₈, 80 atoms, with a and b at 45° to the pseudo-cubic axes.

Sample file: <a href="samples/CaTiO3_tilt_model.vasp" download>CaTiO3_tilt_model.vasp</a>.

1. Load the file and press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>. With 80 atoms, **Auto** runs the Advanced search: every Ti gets its `TiO6` octahedron and every Ca a 9-cornered `CaO9` polyhedron, which hide the octahedra. Press <kbd>Space <span class="key-sep">+</span> P</kbd> to open the Structure window's **Poly** tab, with the element rows **Ca** (*24 polyhedra, 1 type*) and **Ti** (*39 polyhedra, 1 type*), and switch off the **Ca** row ①; its only category, `CaO9`, goes off with it. Then fold the Structure window again with its **−** button.

   <img src="wt_polycolour_1.png" alt="The Structure window's Poly tab with the element rows Ca (24 polyhedra, 1 type) and Ti (39 polyhedra, 1 type), each opened on its category, CaO9 and TiO6; the switch of the Ca row is turned off and marked 1, and CaO9 is off with it" width="348">

2. Open the **Cell & Supercell** window and switch off **Show Periodic Images** ②, so that each octahedron counts once when **Automatic** averages their orientations (see *Tilt axes* above). The 16 octahedra of the cell remain.

   <img src="wt_polycolour_2.png" alt="The Cell & Supercell window with Show Periodic Images switched off and marked 2" width="392">

3. In the **Polyhedra** window, set **Colour by** ③ to **Tilt about c**. **Colour map** and **Tilt axes** stay **Automatic**, and the line under them reads *Pseudo-cubic axes 45° from a, b; along c*: CrysViz has found the pseudo-cubic axes at 45° to the cell's a and b. The colour bar runs from −7.838 to 7.838 °: each octahedron is turned by 7.838° about c, half of them one way and half the other. Their edges are drawn in the darker grey of **Edges** **Grey**; the `CaO9` polyhedra, had they been left on, would be grey all over, as the tilt does not apply to them.

   <img src="wt_polycolour_3.png" alt="The Colour section: Colour by Tilt about c, marked 3, Colour map Automatic, Grey the rest on, Edges Grey, Tilt axes Automatic, the line Pseudo-cubic axes 45° from a, b; along c, and the colour bar from −7.838 to 7.838 labelled Tilt about c (°)" width="390">

4. Click **c** ④ in the View toolbar to look along c. The octahedra form a checkerboard of orange (−7.8°) and light blue (+7.8°): every octahedron turns opposite to its four neighbours in the *ab* plane, the signature of a tilt about c. As the tilt is in phase (*c*<sup>+</sup>), the octahedron above each one along c turns the same way and lies exactly behind it in this view; for an anti-phase tilt the colours would alternate along c as well.

   <img src="wt_polycolour_4.png" alt="The model seen along c with the View toolbar's c button marked 4: TiO6 octahedra with grey edges in a checkerboard of orange and light blue, Ca atoms as large spheres between them" width="829">

5. Set **Tilt axes** ⑤ to **Cell axes**. The reference octahedron now points along the cell's a and b, 45° away from the untilted orientation, and the bar runs from −37.05 to 37.05 °. An octahedron turned +7.8° from the pseudo-cubic axes is turned 45° + 7.8° from the cell axes, which for an octahedron is the same as −37.2°, so the two colours swap and the values say nothing about the tilt itself. With **Matrix** and the rows (1, −1, 0) and (1, 1, 0), the pseudo-cubic axes of this cell, the ±7.838° of step 3 come back (picture under *Tilt axes* above).

   <img src="wt_polycolour_5.png" alt="The Colour section with Grey the rest on, Edges Grey, Tilt axes set to Cell axes and marked 5, and the colour bar from −37.05 to 37.05" width="390">

**Tilt about a** and **Tilt about b** show the anti-phase tilts about the other two pseudo-cubic axes in the same way (here ±6.6° and ±7.1°, as the octahedra of the model are not perfectly rigid), and **Total rotation** gives each octahedron's whole turn, 12.46°.
