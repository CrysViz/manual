# Analysis: Equation of State Fitting

An equation of state (EOS) describes how the energy *E* and the pressure *P* of a solid change with its volume *V*. CrysViz fits one to a set of points — typically the same cell relaxed at several pressures or volumes — and reports four numbers: the volume at zero pressure *V*₀, the bulk modulus there *K*₀ = −*V* d*P*/d*V* (the pressure needed for a given relative compression), its pressure derivative *K*₀′ = d*K*/d*P* (how fast the solid stiffens under pressure), and the energy at the minimum *E*₀. The pressure is the slope of the energy, *P* = −d*E*/d*V*, so data with both energies and pressures are fitted twice, once as *E*(*V*) and once as *P*(*V*), and the two fits should agree.

The work is split over two windows. The **EOS Fitting** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> E</kbd>, left dock) holds the data sources, the choice of equation of state, the results and the checks. The **EOS Fit** window holds the plots; it opens in the side dock by itself as soon as there is a fit and closes again on **Reset fit**. The points can come from three places, listed from the top of the window down: structures already loaded (**From loaded structures**), a scan computed on the spot with the potential chosen in the Atomistic window (**Compute from potential**), or a table of numbers (**From a data file**). Every fit is checked in the background for points that do not fit, for a jump between two phases and for implausible parameters. A fit of structures can be kept as an *EOS trajectory*, saved in a `.crysviz` session and drawn over another fit with **Compare EOS**, which also gives the enthalpy difference of two phases and the pressure of the transition between them.

<img src="eos_panel.png" alt="The EOS Fitting window before a fit: From loaded structures (Source, Frame of each, Fit structures), the closed Compute from potential section, From a data file with the Energy, Pressure and Volume unit menus and the drop zone, the closed Reference data and Compare EOS sections, the Equation of state menu set to Birch–Murnaghan (3rd order), the fit engine line and Reset fit" width="380">

The fits run in SciPy, which CrysViz loads through Pyodide the first time something is fitted: the line under the data sources reads *Fit engine: SciPy (loads on first fit)* until then, and the first fit after a page load needs a network connection and takes a little longer. The plots use Plotly, also loaded on first use.

## Where the data come from

### From a data file

**From a data file (results always in Å³ / eV / GPa)** reads a table with a volume column and an energy column, a pressure column or both. Its three menus give the units of the file: **Energy** (eV, Ry, Hartree), **Pressure** (GPa, kBar) and **Volume** (Å³, Bohr³); the results are always shown in Å³, eV and GPa. Drop the file (`.txt`, `.dat`, `.csv`) on **Drop P/E/V data file here, or click to select**, or click there to pick it.

- The columns may be separated by spaces, tabs, commas or semicolons. Lines starting with `#`, `!` or `%` are comments, a remark after a row is ignored, and Fortran exponents (`1.5D+02`) are read.
- A **header naming the columns is required**: a first line of names, or the last comment line before the data, such as `# V E P`. The names are V or Volume, E, Energy, Etot or TOTEN, and P or Pressure, and they may carry units: `Volume(A^3) Energy(eV) Pressure(GPa)` or `V [A^3] P [GPa]` work. Columns are never guessed from their values, since a volume, an energy and a pressure cannot be told apart reliably across units: a file without a header, or whose header names no volume and no energy or pressure column, is not fitted, and a notice (*No column header found* or *Columns not named*) asks for one, with an example.
- A file with volumes and pressures only gives a P–V fit, one with volumes and energies only an E–V fit.
- The line under the data sources then says which column was taken for what, for example *Cu3Au_EOS.dat: columns — Volume: 1 ("volume(a^3)"), Energy: 2 ("energy(ev)"), Pressure: 3 ("pressure(gpa)").*, and how many rows without numbers were skipped. A file that cannot be read says so, and the fit shown stays that of the previous data.

The collapsible **Reference data** section adds a second set of pressures and volumes to compare with, for example from experiment. Its file has P and V columns and optionally an error column, named by a header (`# P V err`) or else in that order; commas are allowed. The points (×) and their own P–V fit (dashed) are drawn on the P vs V plot, together with a panel of the volume difference (*V*<sub>Exp</sub> − *V*<sub>Fit</sub>)/*V*<sub>Exp</sub> in per cent, with guide lines at ±1, ±2 and ±5 %. **Divide reference volume by** converts between cells (for example 4 to compare a conventional face-centred cubic cell with a primitive one), and **Reset** removes the reference data.

### From loaded structures

**From loaded structures** fits structures already open in the [Files window](#loading-structures/files-window), without writing a table first. The volume of each point comes from its cell, the energy and the pressure (the trace of the stress divided by 3, as in the Trajectory plot) from the file it was read from — a file that carries energies and stresses, for example a VASP `OUTCAR`, a Quantum ESPRESSO output, a CASTEP `.geom` file or an ASE `.traj` file.

- **Source** — **Checked structures (*n*)** takes the rows ticked in the Files window, one point each. **Frame of each** picks the frame of each row: **Last** (the default: the end of a relaxation) or **Shown** (the frame its **Step** box shows, so a point moves when that row is stepped through).
- **Source** — **Selected trajectory (*n* frames)** takes every frame of the selected row, for example a volume scan saved as one multi-frame file.

**Fit structures** fits them and opens the plots. From then on the fit follows the Files window, as the [Lattice Analysis](#analysis/lattice-analysis) plots do: ticking or unticking a row, or selecting another trajectory, fits again, and the button reads **Refit structures**. Clicking a point in either plot shows that structure in the 3D view, and the structure on screen is ringed in both plots. Frames with an energy but no stress get an E–V fit alone, and the P vs V plot then shows the pressure that fit implies. A structure with neither is left out and named in the line under the data sources. The energies and volumes are per cell, so all points must be the same cell: structures with different numbers of atoms (a primitive and a conventional cell, say) are not fitted, and the window lists which has how many atoms. Loading a data file, computing a scan or **Reset fit** stops the following.

### Compute from potential

The collapsible **Compute from potential** section makes the points itself from the structure selected in the Files window. It relaxes the cell and the atoms at **Points** target pressures (3 to 21, default 7) evenly spaced from **P min (GPa)** (default −2, so the cell is also put under tension) to **P max (GPa)** (default 20), each until the largest force is below **Force tol (eV/Å)** (default 0.01) and the pressure is within 0.2 GPa of its target, in at most **Max relax steps** (default 200). Each point starts from the relaxed structure of the previous one. The pressure recorded is the one measured from the relaxed stress, not the target. **Compute** starts the scan; **Stop** ends it, drops the point being relaxed and fits the points already done (*Stopped — fitted the 5 completed points.*), if there are at least 3. The status line under the buttons counts points and relaxation steps, and ends with *Computed 12 points.*, adding *(1 did not converge)* when a point ran out of steps — such points are kept.

The scan uses the potential chosen in the [Atomistic window](#backend/backend-modes): **NEP** or **PET-MAD** in the browser, or a model on an **ASE** server ([Connecting an ASE Backend](#backend/ase-backend)), on which every point is then computed. The section's first line names it, for example *Runs with **PET-MAD** — PET-MAD s (in your browser). Change it in the Atomistic window.*, and below it is the potentials' accuracy warning (with **Collapse**). With **NEP**, a **P max** of 5 GPa or more adds an orange warning, *⚠ P max 20 GPa. For pressures above 5 GPa, PET‑MAD models are recommended.* — NEP89 is not reliable at high pressure, and the default P max of 20 GPa triggers it. The size limits of the in-browser potentials (NEP 15,000 atoms, PET-MAD 1,000) are checked before anything starts, structures with fractionally occupied sites are refused, and one calculation with the potential runs at a time (see [The Atomistic Window](#backend/backend-modes)).

The scan becomes a Files row named `eos_<potential>_<structure>` — `eos_nep_…`, `eos_mlip_…` for PET-MAD, `eos_ase_…` — with one frame per point in volume order, so clicking a point in a plot shows its relaxed structure. A second scan does not add a row: it replaces that row's frames and name. A scan to keep is therefore made into an EOS trajectory before the next one is computed (see *Saving and comparing* below). The unit menus of the data-file section do not apply to a scan, which is in Å³, eV and GPa already.

## Equations of state

**Equation of state** chooses the form of every fit — the E–V fit, the P–V fit and the reference fit. Switching it fits the data on show again at once, and the result tables and the boxes on the plots name the form (BM3, BM2, Vinet). With *x* = (*V*/*V*₀)<sup>1/3</sup>:

- **Birch–Murnaghan (3rd order)**, the default, fits *E*₀, *V*₀, *K*₀ and *K*₀′:<br>*P*(*V*) = (3*K*₀/2) (*x*<sup>−7</sup> − *x*<sup>−5</sup>) [1 + ¾ (*K*₀′ − 4)(*x*<sup>−2</sup> − 1)]
- **Birch–Murnaghan (2nd order)** is the same with *K*₀′ held at 4, so it fits *E*₀, *V*₀ and *K*₀ only; the tables show *K*₀′ as *4 (fixed)*. It suits few points or a narrow volume range, where *K*₀′ is poorly determined.
- **Vinet** fits *E*₀, *V*₀, *K*₀ and *K*₀′; it often describes strong compression better:<br>*P*(*V*) = 3*K*₀ (1 − *x*) *x*<sup>−2</sup> exp[³⁄₂ (*K*₀′ − 1)(1 − *x*)]

The energy forms are the integrals of these, *E*(*V*) = *E*₀ − ∫*P* d*V* from *V*₀.

## The fit results and the plots

The status line reads *Fitting with SciPy…* and then *Fit complete.* A fit that ran but did not converge says so, for example *The P–V fit did not converge: the values shown are its starting guesses.*, or, when there are no more points than parameters or the points are degenerate, that its errors are infinite and the values have none. A fit that could not run says *Error: the fit failed (details in the browser console). Check the detected columns and units.* While a new dataset is fitted, the previous one's results are not shown.

The results appear below the status line:

- **P-V Fit** and **E-V Fit**, each followed by the form in brackets, give *V*₀ (Å³), *K*₀ (GPa) and *K*₀′ (and *E*₀ (eV) for the E–V fit), each ± one standard error of the least-squares fit, then the **RMS Error** and **Max Residual** of the fit (in GPa or eV) and the number of **Points**. The E–V fit is shown only when there are energies, the P–V fit only when there are pressures.
- A click on any value copies it, unrounded. The **⧉** beside each heading copies the whole fit as a space-separated table — parameter, value, error, unit — rounded to what an EOS is good for (0.01 Å³, 0.01 GPa, 0.01 in *K*₀′, 0.1 meV), with the form and number of points in a heading line. **Copy all** copies everything at once: what was fitted, both fits, the reference fit, the two branches of a jump if one was found, and every point as a V E P table at full precision, so the points can be fitted again elsewhere.
- **Create EOS trajectory…** is described under *Saving and comparing*.

**Reset fit** clears the fit, whichever data it is of, together with the **Checks** list, and closes the plots window; the Files rows of computed scans stay.

The **EOS Fit** window has two plot cards, and a third while **Show ΔH(P)** is on (see *Compare EOS*):

- **E vs V** — the points (**Data**), the fitted curve (**Fit**) and a box with the form, *V*₀, *K*₀ and *K*₀′ of the E–V fit.
- **P vs V** — the points, the P–V fit (**P-V Fit**) and the pressure the E–V fit implies (**P from E-V**), with the P–V fit's box. **Show Error Plots** (on by default) adds a panel of the difference between the two fitted pressures, *P*<sub>E-V</sub> − *P*<sub>P-V</sub>, and the reference panel described above. **V vs P** draws the card the other way round, volume against pressure, as pressure–volume data are often shown; its difference panels turn with it, and the choice is remembered.

Points the checks flag are drawn as open diamonds (**Does not fit**), and the volume gap of a jump is shaded. Each card has, from left to right, a font-size slider **A** (the size of the tick labels, 7–28 px, shown beside it; the other text scales with it, and **↺** or a double-click on the **A** or the size goes back to 11 px), **Toggle light/dark**, **Export PNG** and **Expand**. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and the Trajectory plot — so exported pictures share one size; it is remembered across reloads.

## Checks

Every fit is checked in the background, and the **Checks** list at the top of the results says what was found. A fit with nothing to report reads *No outliers, jumps or unusual parameters (12 points).*

- **Points that do not fit.** Each point is predicted by a fit to all the others (leave-one-out cross-validation). A point that this prediction misses by more than 4 times the scatter of that fit is flagged — a failed relaxation, or a point of another phase. The threshold is higher with few points, and it is never below 1 meV per atom for energies (per cell for a data file, whose atom count is unknown) or 0.1 GPa for pressures. This check needs 6 points.
- **A jump: two branches.** Every split between neighbouring volumes is fitted as two separate EOS branches. When two branches predict the left-out points 4 times better than one smooth curve, the jump is reported, with the transition pressure — where the enthalpies *H* = *E* + *PV* of the two branches are equal — and the volume collapse. This needs 5 points per branch for P–V data (6 for E–V data alone). **Fit two branches** draws both branches on the plots and lists their parameters in a **Two branches** table, with its own **⧉**; **Back to one fit** returns. A relaxation series that starts each point from the previous one can stay on one phase past the transition (hysteresis): the jump in the points is where the run switched, the enthalpy crossing is the equilibrium transition.
- **Volume steps.** With pressures, a volume step between neighbouring points much larger than the compressibility predicts for their pressure step suggests a jump, even with few points.
- **Parameters.** *K*₀ not positive or above 500 GPa (diamond is about 440); *K*₀′ outside 1–12; *V*₀ outside the fitted volumes (extrapolated); a curve so soft that the volume shrinks by more than 30 % from 0 to 10 GPa; E–V and P–V fits that disagree on *V*₀ or *K*₀ by more than 5 %; a parameter whose error is half its value or more.
- **Structures** (a fit of loaded structures or a computed scan). The space group of each point is found at three tolerances, 0.001, 0.01 and 0.1 Å. A change between neighbouring points counts only when it holds at all three; a group that depends on the tolerance is named in a grey note but not counted. A step in *c*/*a*, *b*/*a* or a cell angle much larger than the typical step between points is reported too.

The status line adds what could not be tested, for example *Too few points to test for outliers (needs 6) or jumps (needs 10).* Up to 150 points the checks run by themselves; with more, **Check for jumps** runs the costly outlier and jump checks. When the points are structures and something is flagged, **Show in Lattice Analysis** opens [Lattice Analysis](#analysis/lattice-analysis) on the same structures, plotted against pressure (or volume, for points without pressures), to see how the cell changes across the flagged points.

**Ignore warnings**, at the top of the results, keeps the plots clean, for example for figures: no flagged points, shaded gaps or branches on the plots, and no Checks list. The checks still run, and switching it off shows what they found. It lasts until the page is reloaded.

## Saving and comparing

### EOS trajectories

**Create EOS trajectory…** (under the results) turns a fit of structures — loaded or computed — into a new row in the Files window. It asks for a name first. The row is a trajectory of the fitted structures in volume order (frame *k* is plotted point *k*), each with its energy and stress, and it carries the fit itself: the equation of state, the points, both fits with their errors (*K*₀′ marked as fixed for 2nd-order Birch–Murnaghan), the name of each point and the reference data shown with it. A fit of a data file has no structures, so the button stays greyed out for it.

**Download ▸ CrysViz** in the Files window saves the row as a `.crysviz` session with all of that in it. Opening the session restores the trajectory and shows its fit in the EOS window straight away, as saved, without SciPy. **Show saved EOS**, next to **Fit structures**, appears whenever an EOS trajectory is the selected row and brings its saved fit back; choosing another equation of state then fits its points again. Older CrysViz versions open the same file as a plain trajectory.

### Compare EOS

The collapsible **Compare EOS** section draws saved EOS on top of the fit shown. Its title counts them (*Compare EOS (2 saved)*), and it lists every row that carries one, with its form, atoms per cell and number of points. Ticking a row draws its points (open circles) and its curve in its own colour on both plots, the V vs P view included, and adds it to a table of *V*₀, *K*₀, *K*₀′ and *E*₀ for the fit shown and each ticked fit; the table's **⧉** copies it. In the narrow window the table scrolls sideways.

- **Volumes and energies** — **Per cell** or **Per atom**: per atom divides volumes and energies by the number of atoms per cell, so phases in different cells compare directly. It switches to per atom by itself (*automatic*) when the cells have different numbers of atoms; a choice made by hand stays. Per atom needs the atom count of every fit, which a fit of a data file does not have.
- Energies are absolute, as computed, so the lower curve is the more stable phase. That comparison only means something when all fits come from the same code, potential and settings.
- **Show ΔH(P)** (off by default) adds a **ΔH vs P** card: the enthalpy *H* = *E* + *PV* of each ticked fit minus that of the fit shown, from their E–V fits, in meV per atom (or per cell), against pressure. Where a line crosses zero (◆) that phase becomes the more stable: a transition pressure, also listed in the table's **ΔH = 0 (GPa)** column. A line is solid where both fits are within their points and dotted where one is extrapolated; a crossing there is marked with * in the table.

## Walkthrough: fit a data file

The data here are an energy–volume–pressure scan of Cu₃Au (L1₂, 4 atoms per cell) computed with ASE's EMT potential: twelve cubic cells with volumes evenly spaced from 45.70 to 51.75 Å³, so that the pressures run from −2.1 to +20.0 GPa in steps of 1.5 to 2.6 GPa. The header line `# Volume(A^3)  Energy(eV)  Pressure(GPa)` names the columns, units included.

Sample file: <a href="samples/Cu3Au_EOS.dat" download>Cu3Au_EOS.dat</a>.

1. Open the **EOS Fitting** window with <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> E</kbd> and leave the units at eV, GPa and Å³, the units of the file. Click **Drop P/E/V data file here, or click to select** ① and pick the file (or drop it there). The line below names the columns it found by their header: Volume 1, Energy 2, Pressure 3. SciPy fits the data — *Fitting with SciPy…*, then *Fit complete.*; the first fit after a page load downloads Pyodide and SciPy.

   <img src="wt_eos_1.png" alt="From a data file with the units eV, GPa and Å³ and the drop zone marked 1; below, the closed Reference data and Compare EOS sections, Equation of state Birch–Murnaghan (3rd order), and the lines Cu3Au_EOS.dat: columns — Volume: 1 (volume(a^3)), Energy: 2 (energy(ev)), Pressure: 3 (pressure(gpa)), Fit engine: SciPy and Fit complete." width="378">

2. The results appear below. The **Checks** list has nothing to report. **P-V Fit (Birch–Murnaghan (3rd order))** gives *V*₀ = 50.986 Å³, *K*₀ = 144.57 GPa and *K*₀′ = 4.25, with an RMS error of 0.003 GPa over 12 points. **E-V Fit** gives the same *V*₀ and *K*₀′, *K*₀ = 144.46 GPa, and the minimum energy *E*₀ = −0.0620 eV (EMT energies are relative to its own reference, hence the small number). The two fits agree because the file's pressures are consistent with its energies; ASE's own Birch–Murnaghan fit of these energies (`ase.eos.EquationOfState`) also gives 144.46 GPa. Click the **⧉** of the P–V fit ② to copy it:

   ```
   # P-V fit: Birch–Murnaghan (3rd order), 12 points
   # parameter    value  error  unit
   V₀             50.99   0.00  Å³
   K₀            144.57   0.07  GPa
   K₀′             4.25   0.01  -
   RMS             0.00      -  GPa
   max_residual    0.01      -  GPa
   ```

   **Copy all** ③ copies both fits and the twelve points. **Create EOS trajectory…** stays greyed out: a data file has no structures.

   <img src="wt_eos_2.png" alt="The results: Ignore warnings off, Checks: No outliers, jumps or unusual parameters (12 points); P-V Fit (Birch–Murnaghan (3rd order)) with V₀ 50.985910 ± 0.000568 Å³, K₀ 144.574643 ± 0.070688 GPa, K₀′ 4.245707 ± 0.008836 and its copy button marked 2; E-V Fit with E₀ −0.061986 eV, V₀ 50.987112 Å³, K₀ 144.455824 GPa, K₀′ 4.254692; Copy all marked 3 and Create EOS trajectory…" width="378">

3. The **EOS Fit** window opens in the side dock (the pictures here use a font size of 13 px, set with the **A** slider). **E vs V** shows the points and the fitted curve, whose minimum lies at *V*₀. **P vs V** shows the pressures with the P–V fit and the pressure from the E–V fit; both cross zero at *V*₀. With **Show Error Plots** on, the panel below shows their difference: less than 0.005 GPa over the whole range.

   <img src="wt_eos_3.png" alt="The EOS Fit window: E vs V with twelve points, the fitted curve and the box BM3, V₀ = 50.99 Å³, K₀ = 144.46 GPa, K₀′ = 4.25; P vs V with the points from −2 to 20 GPa, the P-V fit and P from E-V on top of each other, the box K₀ = 144.57 GPa, and a difference panel between −0.001 and +0.005 GPa; the font-size sliders read 13 px" width="524">

4. Choose **Vinet** under **Equation of state**. Both fits are done again and the headings read **P-V Fit (Vinet)** and **E-V Fit (Vinet)**: *V*₀ = 50.99 Å³ as before, *K*₀ = 144.37 GPa and *K*₀′ = 4.34 from the P–V fit, within 0.2 GPa and 0.1 of the Birch–Murnaghan values over this modest compression. (**Birch–Murnaghan (2nd order)** gives *K*₀ = 146.4 GPa with *K*₀′ fixed at 4, and a ten times larger RMS error, 0.03 GPa: these data want a *K*₀′ above 4.) Switch on **V vs P** ④ to see the same data as volume against pressure; the difference panel moves to the right.

   <img src="wt_eos_4.png" alt="The P-V card switched to V vs P (marked 4): volume from 52 down to 45.7 Å³ against pressure from −2 to 20 GPa, the Vinet box V₀ = 50.99 Å³, K₀ = 144.37 GPa, K₀′ = 4.34, and the pressure-difference panel to the right" width="524">

## Walkthrough: compute an EOS with PET-MAD

Here CrysViz computes the scan itself, for rock-salt MgO, a standard test case of equations of state, with PET-MAD running in the browser. The structure file is the conventional cubic cell (8 atoms) with the experimental lattice parameter, 4.212 Å.

Sample file: <a href="samples/MgO.vasp" download>MgO.vasp</a>.

1. Load the file and open the [Atomistic window](#backend/backend-modes) (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>). Click **PET-MAD** ①, choose **PET-MAD s (100 MB)** under **model** ②, the larger and more accurate of the two built-in models, and click **Load model** ③. The model is downloaded once from Hugging Face and then kept by the browser; the status line ends with *PET-MAD ready: pet-mad-s.gguf (cpu, 1 thread, worker)*.

   <img src="wt_eos_5.png" alt="The potential picker of the Atomistic window: PET-MAD selected (marked 1), the line PET-MAD ready: pet-mad-s.gguf (cpu, 1 thread, worker), the accuracy warning with Collapse, model set to PET-MAD s (100 MB) (marked 2), backend cpu and Load model (marked 3)" width="374">

2. In the **EOS Fitting** window, click **Compute from potential** to open the section. Its first line reads *Runs with **PET-MAD** — PET-MAD s (in your browser).*; there is no high-pressure warning, which only NEP gets. Set **Points** to 12, **P min (GPa)** to −2 and **P max (GPa)** to 20 ④, so the target pressures are −2, 0, 2, … 20 GPa, and click **Compute** ⑤. The status line follows the points and relaxation steps; here the scan took about two minutes and ended with *Computed 12 points.*

   <img src="wt_eos_6.png" alt="The opened Compute from potential section: Runs with PET-MAD — PET-MAD s (in your browser), the accuracy warning, the fields Points 12, P min −2, P max 20 marked 4, Force tol 0.01, Max relax steps 200, Compute marked 5 and the status Computed 12 points." width="378">

3. The scan is fitted at once. The E–V fit gives *V*₀ = 74.68 Å³ (*a* = 4.211 Å), *K*₀ = 162.2 GPa and *K*₀′ = 2.78; the P–V fit agrees (74.67 Å³, 162.1 GPa, 2.91). Experimental values for MgO are about 74.7 Å³ (*a* = 4.212 Å), 160 GPa and 4: PET-MAD s gets the volume and the bulk modulus right to within 2 %, while its *K*₀′ is too low — the curvature of *P*(*V*) is the hardest of the three to get right. (The default, smaller model, PET-MAD xs, gives *V*₀ = 74.0 Å³ and *K*₀ ≈ 135 GPa for the same scan.) The **Checks** list finds nothing wrong and adds a grey note that the space group of the points depends on the tolerance — *R*-3m (166) at 0.001 Å, *Fm*-3m (225) at 0.01 and 0.1 Å: the relaxed cells are off cubic by less than 0.01 Å, and such a group is named but not counted as a change.

4. The scan is also a new Files row, `eos_mlip_MgO.vasp`, with one frame per point. Click a point in either plot — here the one at 10 GPa ⑥ — to show its relaxed structure: it is ringed in both plots, and in the Files window that row is selected with **Step** 6.

   <img src="wt_eos_7.png" alt="The E vs V card of the PET-MAD scan of MgO: twelve points from 67.2 to 75.5 Å³, the fitted curve, the box BM3, V₀ = 74.68 Å³, K₀ = 162.19 GPa, K₀′ = 2.78, and the sixth point, ringed, marked 6" width="524">

   <img src="wt_eos_8.png" alt="The Files window: oP28-C3N4, MgO.vasp, and the selected row eos_mlip_MgO.vasp with 12 frames, Step 6" width="374">

## Walkthrough: save two phases and compare them

Potassium chloride has the rock-salt structure (B1) at ambient pressure and transforms to the caesium-chloride structure (B2) at about 2 GPa. Here both phases are computed with PET-MAD, kept as EOS trajectories and compared. Both structure files are ideal cubic cells: B1 in its conventional cell (8 atoms, *a* = 6.29 Å) and B2 in its 2-atom cell (*a* = 3.70 Å, a starting guess that the scan relaxes). PET-MAD s must be loaded in the Atomistic window, as in the previous walkthrough.

Sample files: <a href="samples/KCl_B1.vasp" download>KCl_B1.vasp</a>, <a href="samples/KCl_B2.vasp" download>KCl_B2.vasp</a>.

1. Load `KCl_B1.vasp`, open **Compute from potential**, set **Points** 12, **P min (GPa)** −2 and **P max (GPa)** 20, and click **Compute**. The fit gives *V*₀ = 248.6 Å³ (*a* = 6.29 Å, as measured), *K*₀ = 19.2 GPa and *K*₀′ = 4.7. Click **Create EOS trajectory…**, replace the suggested name, `eos_bm3_12_structures`, with `KCl B1` and click **Create** ①. A new row, **KCl B1**, holds the twelve relaxed structures and the fit; the status line reads *Created KCl B1: 12 frames with the Birch–Murnaghan (3rd order) fit.*

   <img src="wt_eos_9.png" alt="The name prompt: Name of the EOS trajectory (12 frames, the fitted structures in volume order, with the Birch–Murnaghan (3rd order) fit; Download ▸ CrysViz saves it all), the name KCl B1, Cancel and Create, marked 1" width="880">

2. Load `KCl_B2.vasp`. Selecting another structure closes **Compute from potential** and sets its fields back to their defaults, so open it, set **Points** 12, **P min (GPa)** −2 and **P max (GPa)** 20 again, and click **Compute**: *V*₀ = 53.2 Å³, *K*₀ = 22.2 GPa, *K*₀′ = 5.0 per 2-atom cell. This scan replaces the frames of the scan row (now `eos_mlip_KCl_B2.vasp`), but **KCl B1** keeps its own. Make an EOS trajectory of it too, named `KCl B2`.

3. Select the **KCl B1** row. Since it carries a saved EOS, **Show saved EOS** ② appears next to **Fit structures**; click it to show the B1 fit again, as saved (*Saved Birch–Murnaghan (3rd order) fit shown.*).

   <img src="wt_eos_10.png" alt="From loaded structures with the KCl B1 row selected: Source, Frame of each, and the buttons Show saved EOS (marked 2) and Fit structures" width="378">

4. Open **Compare EOS**, which lists both saved EOS (*BM3 · 8 atoms · 12 points* and *BM3 · 2 atoms · 12 points*), and tick **KCl B2** ③. Its points and curve are added to both plots in purple. The two cells have different numbers of atoms, so **Per atom** is chosen by itself (*automatic*), and the note says why. Switch on **Show ΔH(P)** ④.

   <img src="wt_eos_11.png" alt="The Compare EOS (2 saved) section: KCl B1 (BM3 · 8 atoms · 12 points) unticked, KCl B2 (BM3 · 2 atoms · 12 points) ticked with a purple swatch and marked 3, Volumes and energies set to Per atom (automatic), Show ΔH(P) switched on and marked 4, and the note Per atom: the fits have different numbers of atoms per cell." width="386">

   The table below lists both fits per atom; its **⧉** copies it:

   ```
   # EOS comparison, per atom; P_ΔH=0: where the enthalpy equals that of the fit shown (* extrapolated)
   # V₀(Å³/atom)  K₀(GPa)   K₀′  E₀(eV/atom)  P_ΔH=0(GPa)  name
           31.07    19.24  4.74      -3.7694            -  Fit shown
           26.58    22.19  5.02      -3.7186         1.96  KCl B2
   ```

5. In the plots window, **E vs V** now shows B2 per atom: a smaller volume (26.6 against 31.1 Å³ per atom) and a minimum 51 meV per atom higher, so B1 is the stable phase at zero pressure. The **ΔH vs P** card shows *H*(B2) − *H*(B1): positive at low pressure, it crosses zero (◆) at 1.96 GPa, above which B2 has the lower enthalpy. The line is solid over the whole range, since both scans span −2 to 20 GPa. PET-MAD thus puts the B1 → B2 transition of KCl at 1.96 GPa, close to the experimental value of about 2 GPa.

   <img src="wt_eos_12.png" alt="The EOS Fit window per atom: E vs V with the B1 points and fit and the KCl B2 points and curve in purple at smaller volumes and higher energies; P vs V with both phases and the difference panel; ΔH vs P with the KCl B2 line falling from about +110 meV/atom at −2 GPa through zero at about 2 GPa (diamond) to about −320 meV/atom at 20 GPa" width="524">

6. To keep both phases with their fits, select each EOS trajectory row and use **Download ▸ CrysViz** in the Files window; opening the `.crysviz` file later restores the rows and shows the saved fit without fitting again.

## Walkthrough: a series with a jump

The file here is a model of what an EOS series through a phase transition looks like: twelve KCl structures in the 2-atom primitive cell from −2 to 20 GPa, put together from the two PET-MAD scans of the previous walkthrough — the B1 points up to 6 GPa and the B2 points from 8 GPa, as a series that stayed on B1 past the transition would give. The B1 points are written in the rhombohedral primitive cell of rock salt, with all three angles 60°; with the same two atoms, at (0, 0, 0) and (½, ½, ½), and angles of 90° the cell is B2. The energies are per formula unit, the pressures as computed. The cells are written exactly cubic or rhombohedral (the computed ones were off by less than 0.01 Å). It is a CASTEP `.geom` trajectory with an energy and a stress per frame.

Sample file: <a href="samples/KCl_B1_B2_jump.geom" download>KCl_B1_B2_jump.geom</a>.

1. Load the file. In **From loaded structures**, **Source** ① shows *Selected trajectory (12 frames)*, since no rows are ticked; click **Fit structures** ②. The line under the data sources reads *KCl_B1_B2_jump.geom: 12 frames (follows the selected trajectory).*

   <img src="wt_eos_13.png" alt="From loaded structures: Source set to Selected trajectory (12 frames) and marked 1, Frame of each greyed out at Last, Fit structures marked 2" width="378">

2. The **Checks** list has found the jump. *Two branches, a jump between frame 6 (V = 42.94 Å³) and frame 5 (V = 51.19 Å³)*: two EOS branches predict the points 53 times better than one curve; the branches' enthalpies cross at 2.07 GPa, with a volume collapse of 8.10 Å³ per formula unit (about 14 %). A grey note says that the single curve's parameters mean nothing across the jump. The structural checks agree: the space group changes between the same two frames, *Pm*-3m (221) on one side and *Fm*-3m (225) on the other, at all three tolerances, and α, β and γ jump between 90° and 60°.

   <img src="wt_eos_14.png" alt="The Checks list: Two branches, a jump between frame 6 (V = 42.94 Å³) and frame 5 (V = 51.19 Å³), enthalpies crossing at 2.07 GPa with a volume collapse of 8.10 Å³; the note that the single curve's parameters are not meaningful; the space group change Pm-3m (221) to Fm-3m (225) at all three tolerances; α, β and γ jumping from 90° to 60°; the buttons Show in Lattice Analysis (marked 4) and Fit two branches (marked 3)" width="378">

3. Click **Fit two branches** ③. The **Two branches** table gives each branch's fit. The high-volume branch, B1, has *V*₀ = 62.14 Å³ and *K*₀ = 19.24 GPa per formula unit, the same as the full B1 scan per formula unit (248.6/4 Å³). The low-volume branch, B2, gives *V*₀ = 52.3 Å³ and *K*₀ = 26 GPa, different from the full B2 scan (53.2 Å³, 22.2 GPa), because its points only reach down to 8 GPa: its zero-pressure values are an extrapolation. The transition pressure of 2.07 GPa from the branches agrees with the 1.96 GPa of the full scans, while the jump in the points lies between 6 and 8 GPa — the hysteresis described in the note under the table.

   <img src="wt_eos_15.png" alt="The Two branches table with its copy button: Low volume V₀ 52.258 ± 0.225 Å³, K₀ 26.24 ± 1.10 GPa, K₀′ 4.568, E₀ −7.4241 eV, 7 points; High volume V₀ 62.138 ± 0.006 Å³, K₀ 19.24 ± 0.02 GPa, K₀′ 4.785, E₀ −7.5388 eV, 5 points; and the note Transition pressure ≈ 2.07 GPa, where the branches' enthalpies cross; volume collapse 8.10 Å³, with the hysteresis remark" width="348">

   The plots draw the two branches as dotted curves, each over its own points, with the volume gap between them shaded. The ring marks the frame on screen, here frame 1 at −2 GPa.

   <img src="wt_eos_16.png" alt="The EOS Fit window after Fit two branches: E vs V and P vs V with the B2 points between 37 and 43 Å³ on the orange low-volume branch, the B1 points between 51 and 72 Å³ on the teal high-volume branch, the gap between 43 and 51 Å³ shaded, and boxes with each branch's V₀ and K₀" width="524">

4. Click **Show in Lattice Analysis** ④. [Lattice Analysis](#analysis/lattice-analysis) opens on the same twelve structures (*Source: 12 EOS points*, sorted by **Pressure (GPa)**), and its plots show the cell change: *a* = *b* = *c* (the three lines lie on top of each other) drop from 4.17 to 3.50 Å between 6 and 8 GPa, and the three angles go from 60° to 90°.

   <img src="wt_eos_17.png" alt="The Lattice Plots against pressure: Cell lengths a, b, c, all equal, falling from 4.67 Å at −2 GPa to 4.17 Å at 6 GPa, then to 3.50 Å at 8 GPa and 3.33 Å at 20 GPa; Cell angles α, β, γ at 60° up to 6 GPa and 90° from 8 GPa" width="484">

To make a clean figure of the same plots, switch on **Ignore warnings**: the shading, the branches and the Checks list disappear until it is switched off again.
