# Analysis: Equation of State Fitting

The **EOS Fitting** window (controls, left dock) and the **EOS Fit** window (plots, side dock) fit a **3rd-order Birch–Murnaghan equation of state** to pressure/energy/volume data — either from a file dropped in, independent of whatever structure is loaded, or computed on the spot from a loaded structure with the potential chosen in the Atomistic window.

## Loading data

Set the **Input Units** (Energy: eV / Ry / Hartree; Pressure: GPa / kBar; Volume: Å³ / Bohr³ — results are always displayed in eV / GPa / Å³ regardless), then drop a pressure/energy/volume text file (`.txt`, `.dat`, `.csv`) onto the drop zone or click it to pick one. CrysViz auto-detects which column is which by header name, falling back to a looser match and then to plain data statistics, and reports what it found. The header may be a plain line of names (`volume energy pressure`) or a comment line such as `# V E P`. Pressure and volume are required; energy is optional — a pressure/volume-only file just skips the E-V fit.

An optional, collapsible **Reference data** section overlays a second P-V dataset (with its own error column) for comparison, with a **Divide reference volume by** field for converting between primitive and conventional cells.

## Compute from potential

Instead of loading a file, the collapsible **Compute from potential** section generates the dataset from the selected structure: it relaxes the cell and atoms to each of **Points** (default 7) target pressures evenly spaced between **P min (GPa)** (default −2, so the cell is also put under tension) and **P max (GPa)** (default 20), with the given **Force tol (eV/Å)** and **Max relax steps**, each point seeded from the previous one. The recorded pressure is the one actually measured from the relaxed stress, and unconverged points are kept but flagged. **Compute** starts, **Stop** interrupts.

The potential is whatever the [Atomistic window](#backend/backend-modes) has selected — **NEP**, **PET-MAD** or a model on an **ASE** server; structures with fractional occupancy are refused. The section names it in its first line (*Runs with **NEP** — NEP89 … Change it in the Atomistic window.*) and carries the potentials' accuracy warning (with **Collapse**, see [The Atomistic Window](#backend/backend-modes)). With **NEP**, a **P max** of 5 GPa or more adds an orange warning, *P max 20 GPa. For pressures above 5 GPa, PET‑MAD models are recommended.* — NEP89 is not reliable at high pressure, and the default P max of 20 GPa triggers it. The size limits of the in-browser potentials apply (NEP 15,000 atoms, PET-MAD 1,000) and are checked before the scan starts: a structure that is too large is refused with *Error: … runs in the browser and is limited to … atoms; this structure has …*, and nothing is computed. One computation with a potential runs at a time: while an MD run, a relaxation, a phonon mode-map scan or Order Structure's **Compare Energy** is going, **Compute** is greyed out, and its tooltip names what is running (see [The Atomistic Window](#backend/backend-modes)). The scan is registered as a Files row `eos_<potential>_<name>` with one frame per pressure point, and **clicking a point in either plot selects that frame** in the 3D view.

## Fitting

Loading a file (or finishing a scan) runs the fit automatically via SciPy, loaded through Pyodide on first use — there is a short delay and a one-time download the first time, and the fit needs a network connection for that download. The status line reads *Fitting with SciPy…* and then *Fit complete.* A fit that did not converge says *The P–V fit did not converge: the values shown are its starting guesses.* (or E–V, or both), and a fit that could not run at all says *Error: the fit failed (details in the browser console). Check the detected columns and units.* Results appear as tables in the controls window:

- **P-V Fit (Birch-Murnaghan)** — *V₀* (Å³), *K₀* (GPa), *K₀′*, each with its fit error where available, plus RMS error, max residual, and point count.
- **E-V Fit (Birch-Murnaghan)** — the same parameters plus *E₀* (eV), only shown if energy data was present.

Every value is click-to-copy. **Reset** clears the loaded data and fit and closes the plots window (it reopens automatically with the next file); a computed scan's Files row stays.

## EOS Fit plots

Two cards: **E vs V** (data points plus the fitted curve, annotated with *V₀*/*K₀*/*K₀′*) and **P vs V** (same, plus a **Show Error Plots** toggle — on by default — that adds a pressure-difference subplot comparing the E-V and P-V fits, and, if reference data is loaded, a volume-difference column with ±1 % / ±2 % / ±5 % agreement guide lines). Both cards have **🌓** / **📥 Export PNG** / **⛶** buttons.

## How to use it

1. Open the **EOS Fitting** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> E</kbd>).
2. Either set the data's units and drop a pressure/energy/volume file onto the drop zone, or load a structure, pick a potential in the Atomistic window (NEP, PET-MAD or ASE), and click **Compute** under **Compute from potential**.
3. The fit runs automatically and the **EOS Fit** plots window opens; read the parameters off the tables (click to copy).
4. Optionally load a reference P-V file to overlay a second curve, with **Show Error Plots** for the difference subplots.
5. Click **Reset** to start over with a new dataset.

> **Note:** The first fit on a page load triggers a one-time download of Pyodide/SciPy; subsequent fits are fast. Plots use Plotly, also fetched from a CDN.

<img src="eos_panel.png" alt="The EOS Fitting window: input units, the closed Compute from potential section, the P/E/V drop zone, Reference data and the fit engine line (SciPy)" width="392">

## Walkthrough: fit an equation of state

The data here is an energy–volume–pressure scan of Cu₃Au (L1₂), eleven cells with the lattice parameter scaled from −4 % to +4 %, computed with ASE's EMT potential. Any whitespace-separated file with a header line of column names (also a `#` comment line such as `# V E P`) works the same way.

Sample file: <a href="samples/Cu3Au_EOS.dat" download>Cu3Au_EOS.dat</a>.

1. Open the **EOS Fitting** window with <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> E</kbd> and leave the **Input Units** at eV / GPa / Å³, the units of the file. Click **Drop P/E/V data file here, or click to select** ① and pick the file (or drop it there). The line below reports which column was read as what, from the header names: Pressure 3, Volume 1, Energy 2. SciPy then fits the data — *Fitting with SciPy…*, then *Fit complete.*; the first fit downloads Pyodide and SciPy, so it needs a network connection.

   <img src="wt_eos_1.png" alt="The EOS Fitting window after loading Cu3Au_EOS.dat: the drop zone marked 1, the detected columns, Fit complete, and the P-V and E-V Birch-Murnaghan tables" width="374">

   The **P-V Fit** table gives *V₀* = 50.976 Å³, *K₀* = 143.06 GPa and *K₀′* = 4.50. *V₀* is the cell volume at zero pressure, *K₀* the bulk modulus there — the pressure needed for a given relative compression, *K* = −*V* d*P*/d*V* — and *K₀′* = d*K*/d*P*, how quickly the cell stiffens under pressure. The **E-V Fit** below gives the same *V₀*, *K₀* = 143.79 GPa and *K₀′* = 4.45, plus the minimum energy *E₀* = −0.0616 eV; the two fits agree because the file's pressures are consistent with its energies (*P* = −d*E*/d*V*).

2. The **EOS Fit** window opens in the side dock. **E vs V** shows the data points and the fitted curve, whose minimum lies at *V₀*. **P vs V** shows the pressures with the P-V fit and the pressure derived from the E-V fit (**P from E-V**); both cross zero at *V₀*. **Show Error Plots** is on, so the subplot below shows their difference, less than 0.1 GPa over the whole range.

   <img src="wt_eos_2.png" alt="The EOS Fit window: E vs V with the data points, the fitted curve and V₀ 50.98 Å³, K₀ 143.79 GPa, K₀′ 4.45; P vs V with the P-V fit, P from E-V and a subplot of their difference between +0.05 and −0.1 GPa" width="467">

3. To compute the scan in CrysViz instead, load the Cu₃Au unit cell, <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>. The scan uses the potential selected in the [Atomistic window](#backend/backend-modes), **NEP** by default. Click **Compute from potential** ② to open the section. Its first line names the potential and its model, *Runs with **NEP** — NEP89 …*; below it are the accuracy warning and, because the default **P max** is 20 GPa, the orange warning *P max 20 GPa. For pressures above 5 GPa, PET‑MAD models are recommended.* NEP89 is not reliable at high pressure, so this scan is a quick look rather than a result; for numbers to keep, choose PET-MAD (or a model on an ASE server) in the Atomistic window, or lower **P max** below 5 GPa. Click **Compute** ③. With the defaults, the cell and atoms are relaxed at 7 target pressures from −2 to 20 GPa; the status line counts the points and relaxation steps.

   <img src="wt_eos_3.png" alt="The Compute from potential section, opened by its title (marked 2): the line naming the potential (Runs with NEP — NEP89), the accuracy warning with Collapse, the warning P max 20 GPa. For pressures above 5 GPa, PET-MAD models are recommended, the fields Points 7, P min −2, P max 20, Force tol 0.01, Max relax steps 200, and Compute marked 3" width="374">

4. When the status reads "Computed 7 points." the fit runs again on the new data and the tables and plots update: with NEP, *V₀* = 51.66 Å³, *K₀* ≈ 163 GPa and *K₀′* = 5.48, so NEP makes Cu₃Au slightly larger and stiffer than the EMT potential used for the file. The scan is also a new Files row, `eos_nep_Cu3Au.vasp`, with one frame per pressure point. Click a point in either plot — here the fourth ④ — to show that frame: the row is selected and its **Step** box reads 4.

   <img src="wt_eos_4.png" alt="The E vs V card for the NEP scan, with seven points, the fitted curve, V₀ 51.66 Å³, K₀ 163.04 GPa, K₀′ 5.48, and the fourth point marked 4" width="455">

   <img src="wt_eos_5.png" alt="The Files window with the eos_nep_Cu3Au.vasp row selected, 7 frames, Step 4" width="392">
