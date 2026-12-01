# Analysis: Phonons

From phonopy output, CrysViz draws the phonon band structure (with the DOS, when that file is loaded too) in a **Phonon Plots** window and animates any mode on the atoms in the 3D view when its point is clicked. Imaginary modes are listed separately, and — experimentally — the potential-energy surface along a mode can be mapped with the potential chosen in the Atomistic window. The controls live in the **Phonons** window of the left dock; both windows open automatically when a phonopy file loads, follow the Files row that holds the phonon data, and come back whenever that row is selected again. Several phonopy datasets can be loaded side by side.

## Files

Drop the files on the 3D view or the Files window (or use **Open**) — the format is recognised from the content, not the name:

- `band.yaml`, `mesh.yaml`, `qpoints.yaml` — frequencies and eigenvectors. Run phonopy with `EIGENVECTORS = .TRUE.` (or `--eigvecs`); without eigenvectors the bands are plotted but nothing can be animated.
- `total_dos.dat` / `projected_dos.dat` — drawn beside the bands; load them *after* the band file.
- `phonopy.yaml` (`phonopy_disp.yaml`, `phonopy_params.yaml`) — the cells and the length unit. Needed only for old `band.yaml` files that carry no cell; on its own it loads as a structure.

Loading a mode file adds a row `phonon_<file>_1x1x1` to the Files window holding the primitive cell the eigenvectors refer to (renamed when the supercell changes), and the phonon data belongs to that row.

### Length units

phonopy writes the cell in the calculator's own length unit and converts nothing in `band.yaml`: VASP, CASTEP, CP2K, FHI-aims and LAMMPS runs are in Å, but QE, abinit, siesta, elk and wien2k runs are in Bohr. Only `phonopy.yaml` records which; loaded alongside, it gives the unit automatically. Without it the unit is judged from the geometry — the closest interatomic contact is compared with the two atoms' radii (read in the right unit it sits near the radii sum; read as Å when the file is in Bohr nothing touches; read as Bohr when the file is in Å the atoms overlap) — and a **Phonon cell: length unit** dialog shows both readings to confirm or override. The **Length unit** selector (Auto / Å / Bohr) forces a unit outright and skips the dialog, with a note saying where the unit came from. Frequencies are THz in every case; imaginary modes appear as negative numbers.

## Selecting and animating a mode

Click any point in the band plot (or an entry in the **Imaginary modes** list) to select a mode; the **Mode** summary shows its q-point, band index and frequency, and the animation starts:

- **Supercell** — a mode at *q* is only periodic in a supercell where *q·n* is an integer along every axis. The window says when the current cell isn't periodic for the selected mode and offers a **Use a×b×c** button with the smallest supercell that works; any other size can be typed in and applied with **Apply**.
- **Amplitude** — the largest atomic excursion in Å (default 0.40 Å); **Speed** — visual cycles per second (default 1 Hz). All modes animate with the same visual amplitude and speed — the frequency is on the axis of the plot, not in the motion.
- **▶ Play**, **❚❚ Pause** (freezes the atoms where they are, so the displaced structure can be saved with the Download menu), **■ Stop** (returns to equilibrium), **Clear** (deselects the mode).
- **Frames** and **Make trajectory** — keep one period of the selected mode as a new trajectory row, to step through in the [Trajectory window](#trajectories/trajectory-player) or to export, for example with **Download ▾ ▸ Extended XYZ (all frames)**. **Frames** (2–200, default 10) sets how many evenly spaced phases of the period are kept, at the current **Amplitude** and in the current **Supercell**; the last frame is one step short of the first, so the trajectory loops without a jump. The animation pauses, and the new row is added and selected, named after the file, the q-point and the band, both counted from 0 (`band_q30_band11` for band 12 at the 31st q-point of `band.yaml`). It is the same path as the MCP command `build_phonon_frames`.
- **Displacement arrows** — shows the displacement pattern at phase zero as arrows, with the same controls as the [Forces window](#vectors/force-vectors): a length scale (optionally logarithmic), the arrow diameter, and a colour by magnitude, direction, sign or a solid colour, with a colour bar whose range follows the displacements until its limits are edited (**Auto Range** restores that). The bar can be dragged out over the scene and is included in image exports.
- **Advanced ▸ Phase (°)** — the phase of the frozen pattern (−180…180, phonopy's MODULATION convention).

Each atom moves as u(t) = A · Re[ e / √m · exp(2πi q·r − iωt) ].

The plot card has, under the plot, a font-size slider **A** and the **🌓** (light/dark), **📥** (Export PNG) and **⛶** (expand) buttons. The **A** slider sets the size of the tick labels, 7–28 px (shown beside it); the axis titles and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads.

<img src="phonons.png" alt="CrysViz with the Cu₃Au phonopy data: the Phonons window in the left dock with the mode q = X, band 12 at 6.009 THz, Supercell 1×2×1, Amplitude, Speed, the play buttons, Frames and Make trajectory and the Displacement arrows; the frozen mode with orange arrows on the Cu atoms in the 3D view; and the Phonon Plots window with the band structure along Γ–X–M–Γ–R, the selected point at X, the DOS beside it and the font-size slider under the plot" width="1500">

## Mode map (experimental)

Open the app with `?experimental` on the URL to get the **Mode map (frozen phonon)** section, following ModeMap (J. M. Skelton et al.): the selected mode is frozen into a supercell of its own at a series of amplitudes *Q*, every structure is evaluated with the potential chosen in the Atomistic window (NEP, PET-MAD or a model on an ASE server; the section names it and carries the potentials' accuracy warning, see [The Atomistic Window](#backend/backend-modes)), and *U(Q)* is fitted with an even polynomial. A machine-learned potential has its own errors, and double wells are sensitive to them: a well that matters is worth checking against DFT (**Export structures** below writes the displaced structures for that). *Q* is the normal-mode coordinate in amu^½·Å, normalised so that Σ m u² = Q²; a harmonic mode then has *U = ½ω²Q²*, and the frequency fitted from the quadratic term is directly comparable with the phonopy value shown next to it — a good check of the potential.

Controls: its own **Supercell** (with an **auto** toggle for the smallest periodic one; the note next to it gives the atom count and adds *— over the …-atom limit of the selected potential* when the supercell is too large for NEP's 15,000 or PET-MAD's 1,000 atoms, in which case **Compute** refuses to start), a **Q range** with **Auto** (for a stable mode it spans a harmonic energy of 1 meV per atom; for an imaginary mode **Compute** first probes outward until the energy comes back above *E(0)*, so the scan brackets the well), **Axes** (*Q* or phonopy's MODULATION amplitude; energy in meV/atom), **Points**, **Fit order** (auto or 2–10), and the buttons **Compute**, **Stop**, **Zoom to minimum** (±1.8× the minimum for a finer pass), **Load minimum** (adds the deepest minimum as a new structure — relax it from the Atomistic window to find the distorted phase) and **Export structures** (the displaced supercells as a POSCAR set with a CSV index, for single-point DFT calculations of the same map). The results table reports the fitted and phonopy frequencies, the fit quality, the shape (single well, double well with its barrier, or a poor fit) and the minima; the scan's frames become a trajectory row, and clicking a point in the mode-map plot shows that structure.

## How to use it

1. Run phonopy with eigenvectors and drop `band.yaml` (plus `phonopy.yaml` and `total_dos.dat` where available) onto the 3D view.
2. Confirm the length unit if asked; the **Phonon Plots** window opens with the band structure.
3. Click a point in the band plot — the mode animates; accept the suggested **Supercell** for modes away from Γ.
4. Adjust **Amplitude**, style the **Displacement arrows** (shown by default), and **Pause** to export a frozen displaced structure from the Download menu, or keep a whole period as a trajectory with **Make trajectory**.

> **Note:** The Phonons window has no keyboard shortcut. The mode map is gated behind `?experimental` because it has not yet been benchmarked against the reference implementation; share links drop the flag.

## Walkthrough: animate a phonon mode

The files here are a phonopy run for Cu₃Au (L1₂, 4 atoms, 12 branches) with ASE's EMT forces: `band.yaml` with eigenvectors along Γ–X–M–Γ–R, plus `total_dos.dat`.

Sample files: <a href="samples/Cu3Au_phonopy/band.yaml" download>band.yaml</a>, <a href="samples/Cu3Au_phonopy/phonopy.yaml" download>phonopy.yaml</a>, <a href="samples/Cu3Au_phonopy/total_dos.dat" download>total_dos.dat</a>.

1. Drop `band.yaml` onto the 3D view (or load it with **Open** in the Files window). phonopy keeps the cell in the calculator's own length unit and this file doesn't say which, so the **Phonon cell: length unit** dialog compares both readings: as Å the closest Au–Cu contact is 2.62 Å, a normal bond; as Bohr it would be 1.39 Å and the atoms would overlap. Click **Use Å (detected)** ①. (With `phonopy.yaml` loaded first, the unit is known and the dialog does not appear.)

   <img src="wt_phonon_1.png" alt="The Phonon cell: length unit dialog comparing the Å and Bohr readings of the cell, with Use Å (detected) marked 1" width="498">

2. Drop `total_dos.dat`. The **Phonon Plots** window on the right shows the band structure with the density of states (DOS) beside it. Each line is a phonon branch — the frequency of one vibration pattern as the wave vector *q* runs along the path through the Brillouin zone; 4 atoms × 3 directions give 12 branches, and the three that drop to 0 THz at Γ are the acoustic branches. The DOS shows how many modes there are at each frequency. Hovering over a line shows its band number and frequency; click the point where the top two branches meet at X ②, at 6.0 THz.

   <img src="wt_phonon_2.png" alt="The Phonon Plots window: the Cu3Au band structure along Γ–X–M–Γ–R with the DOS on the right, the clicked point at X near 6 THz marked 2, and under the plot the font-size slider at 11 px and the light/dark, export and expand buttons" width="480">

3. The **Mode** section of the **Phonons** window (left dock) now reads *q = X (0, 0.5, 0), band 12: 6.009 THz (real)*: the q-point in reduced coordinates, the branch number counted from the lowest frequency, and the frequency (*real* means a stable mode). At X the phase of the wave flips by 180° from one cell to the next along *b*, so the pattern repeats only every two cells — the window says the mode is not periodic in the 1×1×1 cell. Click **Use 1×2×1** ③: the cell is doubled along *b*, and the Files row becomes *phonon_band_1x2x1* with 8 atoms (Au₂Cu₆).

   <img src="wt_phonon_3.png" alt="The Mode section: q = X, band 12, 6.009 THz, the note that q is not periodic in the 1×1×1 supercell, and the Use 1×2×1 button marked 3, above Amplitude, Speed and the play buttons" width="370">

4. The mode animates on the doubled cell, with arrows (**Show arrows** under **Displacement arrows** is on by default). Click **❚❚** ④ to freeze it.

   <img src="wt_phonon_4.png" alt="The play buttons of the Phonons window with the pause button marked 4, the Frames box with 10 and Make trajectory below them, and Displacement arrows with Show arrows switched on" width="370">

   Press <kbd>Shift <span class="key-sep">+</span> A</kbd> to look along *a*, with *b* across and *c* up the screen. Only the Cu atoms of the all-Cu layers (the columns between the Au columns) move, along ±*c* — perpendicular to *q*, so this is a transverse mode — and every arrow in the right-hand cell points opposite to its partner in the left-hand cell; the Au atoms stay put. The frozen atoms keep their displaced positions, so **Download ▾** saves the distorted structure; **■** returns them to equilibrium.

   <img src="wt_phonon_5.png" alt="The X-point mode frozen on the 1×2×1 supercell, seen along a: displacement arrows along ±c on the Cu atoms between the Au columns, reversed between the left and right cell" width="520">

5. To keep the vibration as frames, set **Frames** ⑤ to 20 and click **Make trajectory** ⑥. A new row, `band_q30_band11` with 20 frames, is added to the Files window and selected: one period of the mode on the 1×2×1 cell at the amplitude of 0.40 Å, in steps of 18° of phase. The row holds no phonon data, so the Phonons and Phonon Plots windows close until `phonon_band_1x2x1` is selected again. Open the [Trajectory window](#trajectories/trajectory-player) (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>) and press **▶** to play the frames in a loop, or save them with **Download ▾ ▸ Extended XYZ (all frames)**.

   <img src="wt_phonon_6.png" alt="The play buttons of the Phonons window and below them the Frames box set to 20, marked 5, and Make trajectory, marked 6" width="370">

Every mode animates with the same **Amplitude** (largest excursion, 0.40 Å) and **Speed**; the frequency is read on the plot, not from the motion. Try a point at Γ next: *q* = 0 is periodic in the 1×1×1 cell, so no supercell is needed.
