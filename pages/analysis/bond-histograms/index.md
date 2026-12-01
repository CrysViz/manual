# Analysis: Bond & Coordination Histograms

The **Bonds** window in the left dock (available while **Show Bonds** is on) has a **Histograms** section with two rows — **Bond Length** and **Coordination Number** — each with an **Open** button. Both open independent chart windows in the side dock, built from the same live bonding data and kept up to date automatically when the bonding cutoffs change, another structure is selected, or a trajectory steps on. (The bond cutoffs themselves are set in the Structure window's Bonds tab — see [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling).)

## Bond Length Histogram

A scrollable list of cards: one low-profile chart per element pair (`C-N`, …, with the number of bonds in the header) plus an **All Pairs** combined chart in which every pair is a segment of each bin's stacked bar. Every card starts collapsed to its header; click its ▸ to expand it, or use **Expand All** / **Collapse All**. At the top, **Bin width** (0.05–1 Å, default 0.5 Å) sets the bin width for every card, a **Show distances** toggle drops a floating Å label on each bond of the selected bar, and **Group by Wyckoff** splits the pairs by crystallographic site (below). The bars sit on a numeric bond-length axis with round tick values, and a faint line marks every bin edge. Each card has its own range slider under the chart (with a ↺ reset) to zoom just that card, its own font-size slider **A** and **🌓** (light/dark), **📥** (Export PNG) and **⛶** (fullscreen) buttons, and can be made taller by dragging its bottom-right corner.

Clicking a bar, or one pair's segment of it, highlights the bonds it represents in the 3D view and outlines the bar in every card that shows it; clicking it again clears the highlight, and clearing the highlight anywhere else (a click on empty space in the 3D view, another selection) removes the outline too. Hovering a bar shows the bin's range and lists the bonds in it, up to eight (`C 3–N 20: 1.429 Å`, the atoms numbered from 1 in file order, as in the selection bar), then *+N more*. For a structure read from a CIF with its errors, the hover list and the **Show distances** labels give each length with its standard uncertainty, `1.6047(17) Å`, while **Show CIF Errors** is on (see [Errors from CIF Files](#measurement/cif-errors)). The chart updates live when the bonding cutoffs change.

<img src="bond_length_histogram.png" alt="The Bond Length Histogram window for C₃N₄ at the default 0.5 Å bin width, with Group by Wyckoff greyed out and the All Pairs and C-N cards expanded, 40 bonds each, their bars on a bond-length axis from 0.5 to 6 Å; under each chart its range slider and a row with the font-size slider at 11 px and the light/dark, export and expand buttons" width="500">

### Group by Wyckoff

In Wyckoff mode (Symmetry window ▸ **Enable Wyckoff Editor**, or a CIF loaded with its symmetry kept — see [Wyckoff Mode](#symmetry/wyckoff-mode)), **Group by Wyckoff** splits every element pair into its pairs of crystallographic sites, named as in the Structure window's **Wyckoff** tab: one card per site pair, such as *C1 (4g) – N2 (4g)*. In the **All Pairs** card each site pair is a segment of the stacked bars, drawn in a shade of its element pair's colour and listed under the element pair in the legend. Outside Wyckoff mode the switch is greyed out, and its tooltip says *Activate Wyckoff mode to use this feature*. The switch keeps its setting while the page stays open (across structure switches and when the window is closed and reopened) and takes effect whenever the structure shown is in Wyckoff mode.

For C₃N₄ with the Wyckoff editor enabled, the 40 C–N bonds split into nine site pairs, from *C1 (4g) – N1 (4g)* with 8 bonds to *C3 (4g) – N4 (4g)* with 4; the hover list of a segment gives its site pair, the bin and its bonds, for example *C3 (4g) – N4 (4g)*, 1.45–1.50 Å (4 bonds), `C 9–N 26: 1.482 Å` and three more.

<img src="bond_length_histogram_wyckoff.png" alt="The Bond Length Histogram for C₃N₄ in Wyckoff mode with Group by Wyckoff on and a 0.05 Å bin width: the All Pairs card zoomed to 1.35–1.60 Å with stacked bars in shades of teal and a legend of site pairs under C-N, and below it collapsed cards from C1 (4g) – N1 (4g), 8 bonds, to C3 (4g) – N4 (4g), 4 bonds" width="468">

## Coordination Number Histogram

A grouped bar chart, one series per element, showing how many atoms of that element have each observed coordination number (bond count). Since coordination number is a small discrete count rather than a continuous quantity, there's no bin-width control — one bar per distinct value actually present. Click a bar to highlight every atom of that element/coordination-number combination in the 3D view; click again to clear the highlight.

<img src="coordination_histogram.png" alt="The Coordination Number Histogram window for C₃N₄ as it opens, next to the Bond Length Histogram tab: bars for C and N over the coordination numbers 1 to 4, and under the chart the font-size slider at 11 px and the light/dark, export and expand buttons" width="500">

## Chart windows

Every chart has the same row of controls — the font-size slider **A**, **🌓** light/dark chart theme, **📥 Export PNG**, and **⛶** expand to fullscreen. The Coordination Number and Force Histograms have one set for their single chart; the Bond Length Histogram has a set on each card, so each chart switches between light and dark on its own.

The font-size slider **A**, left of the 🌓 button, sets the size of the tick labels, 7–28 px (shown beside it); the axis titles, the legend and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads. The windows live in the side dock by default; drag a window's tab out to float it or into the left bar. They stay open across structure switches, and closing the Bonds window does not close them.

## How to use it

1. Make sure **Show Bonds** is on, then open the **Bonds** window in the left dock.
2. In its **Histograms** section, click **Open** next to **Bond Length** or **Coordination Number**.
3. Adjust bond cutoffs in the Structure window's Bonds tab to include or exclude certain contacts; both histograms update automatically.
4. Click bars to highlight the corresponding bonds or atoms in the 3D view.

> **Note:** A third histogram of this kind, the **Force Histogram**, is opened from the Forces window — see [Force Vectors](#vectors/force-vectors).

<img src="bonds_histograms_panel.png" alt="The Bonds window: open the bond-length or coordination-number histogram" width="380">

## Walkthrough: find the longest C–N bonds in C₃N₄

The walkthrough uses C₃N₄; any structure with bonds drawn works the same way.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. Open the **Bonds** window in the left dock. If it is not there yet, press <kbd>Ctrl <span class="key-sep">+</span> F</kbd>, type *bonds* and press <kbd>Enter</kbd> on the **Bonds** panel result (see [Functionality Search](#basics/functionality-search)). In its **Histograms** section, click **Open** ① next to **Bond Length**. The Bond Length Histogram window opens in the side dock with one collapsed card per element pair; the number on the right of each card is how many different bonds of that pair are drawn in the scene. C₃N₄ has a single pair card, **C-N** with 40 bonds (the **All Pairs** card above it counts the same 40): no two C atoms and no two N atoms are close enough to be bonded. The scene draws 50 bonds (the count the Structure window's **Bonds** tab shows), but the atoms on the cell's *z* = 0 face are drawn again on the *z* = 1 face, and the histogram counts a bond drawn twice in this way only once. Bonds that leave the cell through its *a* or *b* faces are not drawn; switch on **Neighbour Bonds** in the Features window and the count becomes 48, all the bonds of the cell: four for each of the 12 C atoms, three for each of the 16 N atoms.

   <img src="wt_bondhist_1.png" alt="The Bonds window's Histograms section with the Open button next to Bond Length marked 1" width="394">

2. Drag the **Bin width** slider ② all the way to the left, to its smallest value `0.05 Å`: every bar then covers 0.05 Å of bond length, narrow enough to separate bonds that differ by a few hundredths of an ångström (at the default 0.5 Å, 36 of the 40 C–N bonds share the 1.00–1.50 Å bar). Switch on **Show distances** ③ so that the bonds picked in the next step are labelled with their length. Click the **▸** ④ in front of **C-N** to expand that card, then drag the two handles of its range slider ⑤ to 1.35–1.60 Å to zoom in on the bonds (the slider starts at 0.50–6.00 Å). The 40 C–N bonds fall into three bars, between the faint bin-edge lines: 6 between 1.40 and 1.45 Å, 30 between 1.45 and 1.50 Å and 4 between 1.50 and 1.55 Å. **Group by Wyckoff** stays greyed out: C₃N₄ opens without its symmetry locked.

   <img src="wt_bondhist_2.png" alt="The Bond Length Histogram window: Bin width set to 0.05 Å (marked 2), Show distances on (marked 3), Group by Wyckoff greyed out, the C-N card expanded with its ▾ marked 4, and its range slider set to 1.35–1.60 Å (marked 5); the chart shows bars of 6 at 1.40–1.45 Å, 30 at 1.45–1.50 Å and 4 at 1.50–1.55 Å on an axis from 1.35 to 1.6 Å" width="468">

3. Click the short bar on the right, 1.50–1.55 Å ⑥. The bar gets an outline, and its four bonds turn yellow in the scene, each labelled 1.515 Å (six labels, because the two of them that lie in the plane *z* = 0 are drawn again at the top face, *z* = 1). These longest C–N bonds — C 1–N 21, C 2–N 22, C 3–N 23 and C 4–N 24 in the bar's hover list, which numbers the atoms of the file from 1, as the selection bar does — all start from one Wyckoff orbit: the C atom at (0.177, 0.118, ½) and its three symmetry copies (see [Wyckoff Mode](#symmetry/wyckoff-mode)). Hover over the left bar to see that the same C atoms also have the shortest bonds, 1.429 Å (C 3–N 20, C 4–N 19): C 3, at (0.323, 0.618, 0), has bonds in all three bars — 1.429 Å to N 20, 1.476 Å twice to N 13 (the N 13 at *z* = ½ and its copy one cell lower, hence the pair listed twice in the tall bar) and 1.515 Å to N 23 — so the tetrahedron of four N atoms around it is distorted. Click the short bar again to clear the highlight and the outline.

   <img src="wt_bondhist_3.png" alt="The C₃N₄ scene with the four longest C–N bonds highlighted in yellow and labelled 1.515 Å (six labels, two bonds drawn twice), next to the C-N card whose outlined 1.50–1.55 Å bar is marked 6" width="970">

In short: each bar is a group of bonds that can be picked out in the scene, so a split or shifted bar is a quick way to spot a distortion; in Wyckoff mode, **Group by Wyckoff** shows which sites the bonds of a bar join. The **Coordination Number** histogram, opened from the same section, works the same way for atoms.
