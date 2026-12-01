# Analysis: Polyhedra Analysis

The **Polyhedra** window's **Histograms** section opens four independent analysis windows — **Type**, **Inspector**, **Connectivity** and **Volume**, each with an **Open** button — all driven off the same polyhedra computation. They open in the side dock, stay open and live-updating across structure switches, and refresh after every polyhedra rebuild. The three histograms each have the usual row of controls: a font-size slider **A**, **🌓** (light/dark), **📥 Export PNG** and **⛶** (fullscreen). The **A** slider sets the size of the tick labels, 7–28 px (shown beside it); the axis titles, the legend and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads.

## Polyhedra Type Histogram

A bar chart with one bar per polyhedron category (e.g. `SiO4`, `AlO6`, or a cage category like `B6 cage · CN 6` — the same categories used in the [Polyhedra List](#polyhedra/polyhedra-list)). Click a bar to highlight every atom (centre and corners) belonging to that category in the 3D view; click again to clear it.

## Polyhedra Connectivity

Shows how neighbouring polyhedra connect to each other, across five sharing categories: **Corner** (exactly one shared vertex), **Edge** (exactly two), and **Face** (three or more), plus two "bond-bridged" categories for polyhedra that share no vertex but are still linked by real bonds — **Bond-bridge** (a direct bond between a vertex of each) and **Trimer-bridge** (the same, via one intermediate atom that isn't itself a polyhedron centre — common in nitride-type networks). A grouped bar chart (by sharing type × polyhedron-pair category) sits above a scrollable list of individual connections. Clicking a bar or a list row highlights the specific link — the shared atoms for corner/edge/face sharing, in every periodic copy drawn, or the connecting bond(s) for the two bridge categories.

The counts are per unit cell. Every link between two polyhedra is counted once, including the links to polyhedra in the neighbouring cells, and the periodic copies of a link are not counted again. A pair that is linked in more than one way counts only under the strongest one (face before edge before corner before the bridges). In rutile, for example, each TiO₆ octahedron shares an edge with the octahedra above and below it along *c* and a corner with eight more; the cell holds two octahedra and each link joins two of them, so the chart reads **Edge** 2 and **Corner** 8.

## Polyhedra Volume

The distribution of coordination-polyhedron **volumes** — the volume of the convex hull of each polyhedron's vertex atoms (Å³), the standard measure of how large a coordination environment is. One colour series per category; a **Bin width** slider (default 1.0 Å³) sets the bin size, and the list below shows every individual polyhedron sorted by volume. Click a bar or a list row to highlight the corresponding polyhedra in the 3D view. One representative is plotted per physical polyhedron (periodic-image copies share a volume).

## Polyhedron Inspector

Unlike the three histograms, this window is selection-driven: double-click a polyhedron (or its centre atom) in the 3D view to populate it. The double-click picks what is in front: at the default face **Alpha** of 0.50 the centre atom can be picked through the faces, while an opaque polyhedron (**Alpha** 1.00 in the [Polyhedra List](#polyhedra/polyhedra-list)) hides its centre atom, and the double-click picks the polyhedron itself, which fills the Inspector just the same. A bond drawn in front of the centre atom is picked instead of the atom. The Inspector shows:

- A summary: **Category**, **Coordination number**, **Volume** (Å³), **Bond-length distortion** (BLD — the mean deviation of the centre-to-vertex distances from their average, as a fraction of the average) and **TAV/OAV (angle variance, °²)** — the tetrahedral or octahedral angle variance after Robinson et al. (1971), defined for CN4 and CN6 only. Volume, bond-length distortion and angle variance are the same quantities, computed the same way, as **Volume**, **Bond-length distortion** and **Bond-angle variance** under the Polyhedra window's **Colour by**, which colours every polyhedron by one of them (see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)).
- A small interactive 3D mini-view of just that one polyhedron (drag to rotate, scroll to zoom), with every bond length and angle labelled directly on the geometry. The **Angles** toggle shows or hides the angle arcs and labels (arcs are drawn for every coordination number, the variance number only for CN4/CN6).
- A **Polyhedron opacity** slider controlling only this mini-view, independent of the main scene's polyhedra opacity.

**Double-click** the polyhedron in the mini-view to highlight the same one back in the main structure view.

Above the mini-view sit the same label controls as in the [Selection Inspector](#measurement/selection-inspector): **Lengths**, **Angles** and **Measured** (the distances and angles measured in the 3D view among the polyhedron's atoms) show or hide all labels of a kind, the **×** beside a label hides just that one and **Show all labels** brings them back. **Move labels** allows dragging labels clear of each other (the mini-view does not turn while it is on); while placing, each moved label has a **↺** that puts just that one back, and once a label has been moved a **Reset** button (tooltip *Reset positions*) appears after **Show all labels** that puts every moved label back. **Size** sets the size of the values, the atom names and the charges, and **Colours** sets the label and arc colours. The **Aₓ** and **Aˣ⁺** switches in the window's top-right corner write the atoms' names and charges on the polyhedron, as in the 3D view (see [Atom labels and charges](#colors-colormaps/atom-bond-styling)).

For a CIF loaded with its errors, each length and angle label also shows its error, e.g. `2.093(3) Å`, and so do the volume, bond-length distortion and angle variance in the summary — see [Errors from CIF Files](#measurement/cif-errors). To inspect any group of atoms rather than one coordination polyhedron, use the [Selection Inspector](#measurement/selection-inspector).

> **Note:** Opening the Inspector forces **Show Polyhedra** and **Complete Polyhedra** on and locks both toggles in the Features window for as long as the window stays open — the metrics need the complete coordination shell, with every corner atom drawn, also for a polyhedron cut by the cell boundary. Closing the Inspector restores whatever those toggles were set to before.

## How to use it

1. Switch on polyhedra (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>) and open the **Polyhedra** window in the left dock (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)).
2. In its **Histograms** section, click **Open** next to **Type**, **Inspector**, **Connectivity** or **Volume**.
3. For the histograms, click a bar (or a list row) to highlight the corresponding atoms, bonds or polyhedra in the 3D view.
4. For the Inspector, double-click a polyhedron or its centre atom in the 3D view to populate the summary and mini-render; double-click a different one to switch.

<img src="polyhedra_panel.png" alt="The Polyhedra window: Open buttons for the Type, Inspector, Connectivity and Volume windows under Histograms, the Use Chemical Filter, Detect Cages (slower) and Use WASM (faster) switches, the Bond breaking tolerance of 10 % with its help text, and the Colour section with Colour by Style" width="380">

## Walkthrough: inspect the TiO₆ octahedra of rutile

Rutile TiO₂ is a good test case: its TiO₆ octahedra are slightly distorted and are linked through both shared edges and shared corners. To follow along, click **Paste Text** in the Files window and paste this POSCAR:

Sample file: <a href="samples/TiO2_rutile.vasp" download>TiO2_rutile.vasp</a>.

```
TiO2 rutile
1.0
4.594 0 0
0 4.594 0
0 0 2.959
Ti O
2 4
Direct
0.0 0.0 0.0
0.5 0.5 0.5
0.305 0.305 0.0
0.695 0.695 0.0
0.805 0.195 0.5
0.195 0.805 0.5
```

1. Press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> to switch polyhedra on: an octahedron of six O atoms is drawn around every Ti. Open the **Polyhedra** window in the left dock; if it is not there yet, press <kbd>Ctrl <span class="key-sep">+</span> F</kbd>, type *polyhedra* and press <kbd>Enter</kbd> on the **Polyhedra** panel result. In its **Histograms** section, click **Open** ① next to **Inspector**. The Polyhedron Inspector opens in the side dock and switches on (and locks) **Complete Polyhedra**, so the O atoms at the corners of the octahedra outside the cell are drawn too — the metrics need all six O neighbours of a Ti.

   <img src="wt_polyanalysis_1.png" alt="The Polyhedra window's Histograms section with Open next to Inspector marked 1 and Open next to Connectivity marked 4" width="390">

2. Double-click the Ti atom in the middle of the view ②. Here it is a Ti atom on a corner of the cell, partly in front of the Ti atom at the centre of the cell. The two Ti atoms are symmetry-equivalent and have the same octahedron, so either one gives the numbers below.

   <img src="wt_polyanalysis_2.png" alt="The rutile cell with every TiO6 octahedron drawn; the Ti atom in the middle of the view is marked 2" width="502">

   The double-click selects the atom and also opens the Structure window at its row, **Ti1 (0.000, 0.000, 0.000)**. It covers part of the scene, so fold it with its **−** button ③. The Inspector now describes the octahedron around that Ti: category `TiO6`, coordination number 6, volume 9.904 Å³, **Bond-length distortion** 0.0077 and **OAV** 28.50 °². The mini-view labels every bond and angle: two Ti–O bonds of 1.982 Å and four of 1.948 Å, and O–Ti–O angles of 81.1° and 98.9° next to the ideal 90°. The bond-length distortion is the mean deviation of the six bond lengths from their average, as a fraction (here under 1 %); the octahedral angle variance (OAV) is the variance of the twelve O–Ti–O angles about 90°, which is 0 for a regular octahedron. Drag the mini-view to rotate it.

   <img src="wt_polyanalysis_3.png" alt="The Structure window, opened by the double-click at row Ti1 (0.000, 0.000, 0.000), with its fold button marked 3; next to it the Polyhedron Inspector showing TiO6, coordination number 6, volume 9.904 Å³, bond-length distortion 0.0077 and OAV 28.50, and a mini-view of the octahedron labelled 1.982 Å, 1.948 Å, 81.1°, 90.0° and 98.9°" width="840">

3. Back in the Polyhedra window, click **Open** ④ next to **Connectivity**. The Polyhedra Connectivity window opens as a second tab in the side dock. Its bar chart counts the links between pairs of TiO₆ octahedra by what they share — a **Corner** (one O atom) or an **Edge** (two O atoms) — per unit cell, and the list below names each link. In rutile the octahedra share edges to form chains along *c*, and neighbouring chains share corners: **Corner** reads 8 and **Edge** 2, one shared edge per chain in the cell. Click the **Edge** bar ⑤: the O atoms of the shared edges turn yellow, in every periodic copy drawn. In rutile every O atom lies on a shared edge, so all of them light up; a click on one **Edge** row of the list instead lights up only the two O atoms of that edge. Click the bar again to clear the highlight.

   <img src="wt_polyanalysis_4.png" alt="The Polyhedra Connectivity window, next to the Polyhedron Inspector tab, with a Corner bar of 8 and an Edge bar of 2 for TiO6 – TiO6, the Edge bar marked 5, the list of links below, and under it the font-size slider at 11 px and the light/dark, export and expand buttons; in the scene every O atom is highlighted yellow" width="1079">

In short: the Inspector measures how far one polyhedron is from a regular shape, and the Connectivity window shows how the polyhedra are linked. The **Type** and **Volume** windows, opened the same way, summarise all polyhedra at once.
