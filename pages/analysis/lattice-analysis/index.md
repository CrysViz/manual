# Analysis: Lattice Analysis

The **Lattice Analysis** window plots the unit-cell parameters — the lengths *a, b, c* and the angles *α, β, γ* — of a set of structures, so a relaxation, a pressure scan or a series of separately loaded files can be read off as "how did the cell change". It is a controls window in the left dock plus a **Lattice Plots** window in the side dock, like EOS fitting. Both are only available while there is something to plot: the selected row is a trajectory with two or more frames, or two or more rows are checked in the Files window.

## Choosing the points

- **Points** — **Selected trajectory** (every frame of the selected file) or **Checked structures** (the rows ticked in the Files window, each at the frame its Step box currently shows — tick two or more rows to compare separately loaded structures).
- **Sort by** — orders the points and becomes the x axis: **Order** (frame number, or the Files window's row order), **Filename** (checked structures only), or a per-frame property — **Energy (eV)**, **Max force (eV/Å)**, **Pressure (GPa)** (stress trace / 3, as in the Trajectory plot) or **Volume (Å³)**. Entries none of the points carry are greyed out.
- **Custom x axis** — type a custom value for each point instead (the pressure of each point of a scan, a temperature ramp): a **Label**, a **Unit**, and one **Value** per frame or structure in order, separated by spaces, commas or new lines, then **Apply**. The plots are then drawn against those values (sorted) and the axis is titled accordingly, e.g. "Pressure (GPa)". It overrides Sort by until **Clear**, and is remembered per trajectory while it is loaded.

## The table and exports

The table lists each parameter for the frame on screen (**Shown**) and its **Min** and **Max** over all points. Select values to copy them, or use **Copy table** to copy the whole table as tab-separated text (pastes into a spreadsheet). **Export CSV** downloads every plotted point with its label, frame, energy, max force, pressure, volume, custom-axis value and all six cell parameters.

## The plots

**Show plots** opens the **Lattice Plots** window with five cards: **Cell lengths a, b, c**, **Cell angles α, β, γ**, and one card per angle. Every plot is wired to the viewer: hover a point for its values, **click a point to show that frame** (and row) in the 3D view, and the point currently on screen is ringed in each plot. Each card has, from left to right, a font-size slider **A**, **🌓** (light/dark), **📥** (Export PNG) and **⛶** (expand), and can be made taller by dragging its bottom-right corner.

The font-size slider **A**, left of these buttons, sets the size of the tick labels, 7–28 px (shown beside it); the axis titles, the legend and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads.

<img src="lattice_analysis.png" alt="The Lattice Analysis window for the 49-frame relaxation Cu3Au_vcrelax_EMT.geom (Points, Sort by, Show plots, Custom x axis, Copy table, Export CSV and the a/b/c/α/β/γ table) beside the 3D view, and the Lattice Plots window with the cards Cell lengths a, b, c, Cell angles α, β, γ and α, each with its font-size slider and its light/dark, export and expand buttons" width="1500">

## How to use it

1. Load a trajectory (an `OUTCAR`, a QE/CASTEP/FHI-aims run, a relaxation computed in CrysViz), or tick two or more structures in the Files window.
2. Open the **Lattice Analysis** window in the left dock; pick the **Points** source and a **Sort by** property, or enter a **Custom x axis**.
3. Click **Show plots** and click points in the plots to jump between frames.
4. Use **Copy table** or **Export CSV** to take the numbers into a spreadsheet.

> **Note:** Energies, forces and pressures come from the file (or the run) — points without them simply leave gaps in property-sorted plots. The Lattice Analysis window has no keyboard shortcut.

## Walkthrough: follow the cell through a relaxation

The trajectory here is a variable-cell relaxation of a strained, rattled 2×2×2 Cu₃Au supercell (32 atoms, 49 frames), computed with ASE's EMT potential and saved as a CASTEP `.geom` file.

Sample file: <a href="samples/Cu3Au_vcrelax_EMT.geom" download>Cu3Au_vcrelax_EMT.geom</a>.

1. Load the file, then open the **Lattice Analysis** window: press <kbd>Ctrl <span class="key-sep">+</span> F</kbd>, type *lattice analysis* and press <kbd>Enter</kbd> on the **Lattice Analysis** panel result. The window picks up the trajectory (*Source: Cu3Au_vcrelax_EMT.geom, 49 frames*). Leave **Points** at **Selected trajectory** (every frame of the selected file) and **Sort by** at **Order**, so the x axis is the frame number. The table lists each cell parameter for the frame on screen (**Shown** — after loading, the last, relaxed frame) and its **Min** and **Max** over the run.

   <img src="wt_lattice_1.png" alt="The Lattice Analysis window for the 49-frame relaxation: Source, Points set to Selected trajectory, Sort by set to Order, Show plots marked 1, and the a/b/c/α/β/γ table with Shown, Min and Max" width="394">

2. Click **Show plots** ①. The **Lattice Plots** window opens in the side dock, with the cell lengths and angles against frame. The three lengths start at 7.71, 7.20 and 7.64 Å and end within 0.01 Å of each other at 7.41–7.42 Å; γ goes from 87.7° to 90.0°, while α and β stay at 90°. So the strained supercell relaxes back to a cubic cell — about 3.71 Å per Cu₃Au unit cell, since this is a 2 × 2 × 2 supercell. The white ring on each curve marks the frame on screen.

   <img src="wt_lattice_2.png" alt="The Lattice Plots window: cell lengths a, b and c and cell angles α, β and γ against frame; the lengths converge to about 7.42 Å and γ rises from 87.7° to 90°, with the last frame ringed; under each card the font-size slider at 11 px and the light/dark, export and expand buttons" width="496">

3. Click a point in a plot to show that frame — here frame 6 on the *a* curve ②. The rings move to frame 6 in every plot, the 3D view shows that frame's strained cell, and the **Shown** column of the table updates: *a* = 7.6980 Å, *b* = 7.1890 Å, *c* = 7.6231 Å and γ = 87.870°. The **Step** box of the file's row in the Files window also reads 6.

   <img src="wt_lattice_3.png" alt="The Cell lengths card with the frame-6 point of the a curve marked 2; the white rings sit on frame 6 of a, b and c; below, the font-size slider and the card's buttons" width="496">

   <img src="wt_lattice_4.png" alt="The Lattice Analysis table after the click: Shown a 7.6980, b 7.1890, c 7.6231 Å, α 89.998, β 89.997, γ 87.870°" width="336">

In short: the plots show at a glance when the cell changes — here mostly between frames 10 and 26, after which it barely moves — and a click on a point shows that frame. **Copy table** and **Export CSV** take the numbers into a spreadsheet.
