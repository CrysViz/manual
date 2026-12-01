# Vectors: Force Vectors

When a loaded file includes force data (a VASP `OUTCAR`, a Quantum ESPRESSO, CASTEP or FHI-aims output, an ASE `.traj`, an extended XYZ with force columns) — or when a Relax/MD run produces it — CrysViz can draw an arrow per atom showing the force acting on it. Turning the display on/off lives in the Features window (**Show Forces**); everything about *how* the arrows look lives in the dedicated **Forces** window. Without force data the window says so and names where forces come from (a file that includes them, or a Relax/MD calculation), and its histogram button is disabled.

## Forces window controls

- **Global Scaling (Length)** — the arrow length per unit of force: the shaft is |F| × Global Scaling ångströms long, so at 1.00 a force of 1 eV/Å draws a 1 Å shaft. The slider is logarithmic, from 0.1 to 1000, so the small forces of a relaxed structure (around 0.01 eV/Å) can still be made visible (with a scaling of about 100). It only changes lengths, never colours.
- **log length** — draws the logarithm of the force instead: the smallest force of the file (over all its steps) gets a 0.3 Å shaft and the largest a 2 Å shaft, times Global Scaling, so both very small and very large forces stay readable. The file's own smallest and largest forces are used, not the colour range, and at most four decades below the largest force count. Turning this on also switches **Log Scale** on and locks it, so the colour and length scales cannot disagree; turning log length off unlocks Log Scale again (and leaves it on).
- **Arrow Size (Diameter)** — 0.01–0.15 (default 0.08), the shaft thickness. The arrowhead scales with it (0.8 Å long at the default) and is added to the shaft's length.
- **Species Visibility** — a per-element toggle grid; uncheck an element to hide its force arrows entirely.
- **Color Map** — `None (Default)`, `Direction Map` (colours by |x|,|y|,|z| of the normalised direction), `Plus-Minus Map` (colours by signed axis contribution), `Element Color Map` (each arrow takes its atom's colour), or one of the scientific colour maps also used for [bond/force colouring elsewhere](#colors-colormaps/colormaps): Heat Map (default), Batlow, Hawaii, Managua, Viridis, Plasma, Spectral R, Jet.
- **Log Scale** + **Auto Range** — for the scalar colour maps only (hidden for None/Direction/Plus-Minus/Element): switch to logarithmic colour mapping, or fit the colour range to the forces of the step shown. Auto Range pads the smallest and largest force by 20 % of their span and rounds outwards to readable limits (0.12–0.5 eV/Å rather than 0.131–0.493); on a log scale the padding is in decades, the limits are 1, 2 or 5 × 10ⁿ, and at most four decades below the largest force are covered. Switching Log Scale on while the bar starts at 0 moves its lower limit to just below the smallest force.
- **Color bar** — sets the colours only: changing its Min/Max or pressing Auto Range never changes an arrow's length, and forces below Min or above Max take the bar's first or last colour. When a structure is opened, the bar gets the range stored for it, or else its Auto Range; the steps of one trajectory keep that range. The bar can be dragged out of the window into a floating legend over the scene; long-press it for orientation, flip, Log Scale, Auto Range and lock options, and click its legend text to edit it. Floating bars are included in image exports.
- **Histograms ▸ Force Histogram — Open** — opens the Force Histogram window (below).

The length depends only on the force: the same force has the same length on every step of a trajectory, whatever the colour limits. A small force therefore gets a short shaft, while its arrowhead keeps its size, so a short arrow can sit mostly inside its atom; raise Global Scaling or switch on log length to bring it out. (Spin vectors differ here: a moment below 0.05 μB is not drawn at all — see [Spin Vectors](#vectors/spin-vectors).) Arrows are drawn on every displayed periodic image, so widening the [Active Cell Boundary](#loading-structures/cell-supercell) repeats them across the cells.

The arrow settings changed in this window (scaling, size, colour map, range, scale and legend) are remembered per structure in this browser and come back when the same file is loaded again.

## Per-atom arrow styling

Each atom row in the Structure window has a **Spin/Force** editor for editing the vector, **hiding just that one arrow**, or giving it its own **Color** that wins over the colour map until **Reset**; element rows have a category-level version with a Spin | Force switch. The Structure window's **Reset Colors** / **Reset Styling** buttons also clear these arrow overrides.

## Force Histogram

A live distribution of the force magnitude |F| per atom, in its own window (it opens in the side dock). Each bin is one stacked bar on a numeric |F| axis, with one segment per element, and faint lines mark the bin edges. **Bin width (eV/Å)** (0.02–1, default 0.1) and **Max |F| (eV/Å)** (0.5–20, set to fit the forces when the window opens) set the bars and the plotted range. A stats line gives the number of atoms and the min, mean, RMS and max force, and names the atom with the largest force by its element and its number in the file, counted from 1 (`Si #7` is the seventh atom).

Hovering a bar shows its range and atom count. Clicking a bar, or one element's segment of it, highlights those atoms in the 3D view and outlines the bar; clicking it again clears the highlight, and clearing the highlight anywhere else (a click on empty space, another selection) removes the outline too.

**Group by Wyckoff** splits the bars by crystallographic site instead of by element: one segment per site (for example *O2 (2s)*), drawn in shades of the element's colour and listed under the element in the legend. It works in Wyckoff mode only (Symmetry window ▸ **Enable Wyckoff Editor**, or a CIF loaded with its symmetry kept — see [Wyckoff Mode](#symmetry/wyckoff-mode)); otherwise the switch is greyed out and its tooltip says *Activate Wyckoff mode to use this feature*. The atoms of one site carry the same force under the symmetry lock.

The chart has a font-size slider **A** and **🌓** (light/dark), **📥** (Export PNG) and **⛶** (fullscreen) buttons, and refreshes after every force update, so it follows trajectory frames and MD runs. The **A** slider sets the size of the tick labels, 7–28 px (shown beside it); the axis titles, the legend and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads.

<img src="force_histogram.png" alt="The Force Histogram for step 1 of Cu3Au_vcrelax_EMT.geom: Group by Wyckoff greyed out, Bin width 0.1, Max |F| 2, the stats line N 32, min 0.158, mean 0.768, RMS 0.846, max 1.682 (Au #5) eV/Å, and stacked bars with dark Au and light yellow Cu segments on an |F| axis from 0 to 2 eV/Å; under the chart the font-size slider at 11 px and the light/dark, export and expand buttons" width="500">

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd> — toggle **Show Forces** (the master on/off switch, in the Features window) without opening any window.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd> — open the Forces configuration window described above.
- None of the sliders, colour map, species toggles or the histogram have their own shortcut.

## How to use it

1. Load a structure/trajectory that contains force data, or run a relaxation/MD.
2. Enable **Show Forces** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd>), then open the Forces window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd>) to adjust scale, size, colour, and per-species visibility.
3. Step through the trajectory to see how forces evolve, or watch it play automatically; open the **Force Histogram** to see the distribution.

> **Note:** Forces, spins, and volumetric fields *can* all be shown at once — CrysViz just displays a small warning banner ("Forces and Spins are both shown as arrows") when both arrow types are active, since it can be hard to tell them apart at a glance. It is a visual heads-up, not an enforced exclusivity. The [Phonons](#analysis/phonons) window reuses these controls for its displacement arrows.

<img src="forces_panel.png" alt="The Forces window for Si_traj.xyz: Force Histogram Open, Global Scaling (Length) 1.00, log length, Arrow Size (Diameter) 0.08, Species Visibility, Color Map Heat Map, Log Scale, Auto Range and a colour bar from 0.12 to 0.5 eV/Å" width="380">

## Walkthrough: forces along a trajectory

The screenshots use a 12-frame extended XYZ trajectory of an 8-atom silicon cell with a `forces` column. In this demonstration file the cubic cell is compressed step by step from *a* = 5.43 Å in frame 1 to 4.71 Å in frame 12, while the atoms are pushed further and further off their ideal sites.

Sample file: <a href="samples/Si_traj.xyz" download>Si_traj.xyz</a>.

1. Load the file as in [Getting Started](#basics/getting-started). Its row in the Files window reads Traj. 12 and Step 12: a trajectory opens on its last frame. Press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd> to add the Forces window to the main dock, then switch **Show Forces** ① on in the Features window above it (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd>).

   <img src="wt_forces_1.png" alt="The Features window with Show Forces switched on (marked 1), and below it the Forces window with Open next to Force Histogram (marked 3) and the Global Scaling (Length) slider at 1.00 (marked 2)" width="408">

   Each atom gets an arrow along the force acting on it, the direction in which the atom is pushed. The colour shows where |F| lies within the range of the colour bar at the bottom of the Forces window, here 0.12–0.5 eV/Å: the Auto Range of this frame's forces (0.183–0.441 eV/Å), set when the file was opened. The default **Heat Map** runs from white at the lower end through yellow and orange to dark red at the upper end. The length shows the force itself: at a **Global Scaling** of 1.00 each shaft is as many ångströms long as the force in eV/Å, here 0.18–0.44 Å, so the arrows hardly reach beyond the atoms.

   <img src="wt_forces_2.png" alt="Frame 12 of the silicon trajectory with short force arrows, coloured from pale yellow to dark red by force magnitude, mostly hidden by the atoms" width="543">

2. Drag **Global Scaling (Length)** ② to 3.00. Every shaft becomes three times longer, 0.55–1.32 Å, while the colours stay the same: the scaling changes lengths only.

   <img src="wt_forces_3.png" alt="The same forces with Global Scaling set to 3: longer arrows, same colours" width="543">

3. Under **Histograms**, click **Open** ③ next to **Force Histogram**. The histogram opens in the side dock with one bar per 0.1 eV/Å bin of |F| on an axis from 0 to 0.5 eV/Å, and a stats line: N 8, min 0.183, mean 0.366, RMS 0.380 and max 0.441 eV/Å. The atom with the largest force is given as Si #7, the seventh atom of the file (Si7 in the Structure window). **Group by Wyckoff** is greyed out, because this structure is not in Wyckoff mode. Point at the tallest bar ④: its label reads 0.400–0.500 eV/Å and 5 atoms. Click it to highlight these five atoms in the scene; the bar gets an outline. Click it again to clear the highlight.

   <img src="wt_forces_4.png" alt="The Force Histogram: Group by Wyckoff greyed out, Bin width 0.1, Max |F| 0.5, the stats line N 8, min 0.183, mean 0.366, RMS 0.380, max 0.441 (Si #7) eV/Å, and bars of 2, 1 and 5 atoms; the outlined 0.4–0.5 bar with its label 0.400–0.500 eV/Å, 5 atoms is marked 4" width="447">

   <img src="wt_forces_5.png" alt="The five atoms with forces between 0.4 and 0.5 eV/Å highlighted in pale yellow" width="496">

4. In the Files window, set **Step** ⑤ of the trajectory row to `1` (or use the [Trajectory Player](#trajectories/trajectory-player)). Frame 1 is the undistorted diamond structure with *a* = 5.43 Å (zoom out a little if the larger cell no longer fits), and the histogram now reads min 0.045, mean 0.086, RMS 0.090 and max 0.124 eV/Å. The colour bar keeps its range of 0.12–0.5 eV/Å, since the steps of one trajectory share it and a colour means the same force on every step; all but the largest of these forces lie below it and are drawn in its first colour, white. The lengths follow the forces on every step as well: at a Global Scaling of 3.00 the shafts are now only 0.14–0.37 Å long and hardly leave the atoms.

   <img src="wt_forces_6.png" alt="The Files window with the Step box of the Si_traj.xyz row set to 1 (marked 5)" width="380">

   <img src="wt_forces_7.png" alt="Frame 1: the larger, undistorted silicon cell; the short white force arrows barely show beside the atoms" width="496">

5. Click **Auto Range** ⑥ in the Forces window. The bar now spans 0.02–0.14 eV/Å, this frame's forces padded and rounded, and the arrows take colours from the whole map; their lengths do not change, because the range sets colours only. To bring the small forces out, drag **Global Scaling (Length)** ⑦ to 10.0: the shafts become 0.45–1.24 Å long, about as long as those of frame 12 at 3.00.

   <img src="wt_forces_8.png" alt="The Forces window with Global Scaling (Length) at 10.0 (marked 7) and Auto Range (marked 6), and the colour bar now reading 0.02–0.14 eV/Å" width="408">

   <img src="wt_forces_9.png" alt="Frame 1 after Auto Range and with Global Scaling 10: longer arrows coloured from pale yellow to red" width="496">

   In this demonstration file the forces grow as the cell is compressed and the atoms leave their ideal sites (the values are illustrative, not from a calculation: in the perfect diamond structure of frame 1, symmetry would make every force exactly zero). In a geometry relaxation the trend is the reverse: the optimiser moves the atoms downhill in energy, so the forces shrink from frame to frame towards zero, and the histogram's max |F| is the number to compare with the convergence threshold.
