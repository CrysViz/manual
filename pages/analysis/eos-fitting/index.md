# Analysis: Equation of State Fitting

The EOS Fitting feature is a controls window plus a plots window, for fitting a **3rd-order Birch-Murnaghan equation of state** to pressure/energy/volume data — independent of whatever crystal structure is currently loaded in the viewer.

## Loading data

Set input units (Energy: eV/Ry/Hartree; Pressure: GPa/kBar; Volume: Å³/Bohr³ — results always display in eV/GPa/Å³ regardless), then drag a pressure/energy/volume data file onto the drop zone. CrysViz auto-detects which column is which by header name, falling back to a looser match and then to plain data statistics. Pressure and volume are required; energy is optional — a pressure/volume-only file just skips the E-V fit.

An optional **Reference data** section overlays a second P-V dataset (with its own error column) for comparison, with a **Divide reference volume by** field for converting between primitive and conventional cells.

## Compute from potential

Instead of loading a file, the **Compute from potential** section generates the dataset on-device: it sweeps over a set of **target pressures** (negative values allowed, so the cell is put under tension and expands), relaxing the current structure's cell and atoms to each pressure with the selected in-browser potential (**NEP** or **PET-MAD**). The resulting measured (V, E, P) points are then fitted exactly like a loaded dataset — a quick way to get an EOS for a structure without leaving CrysViz.

## Fitting

Loading a file runs the fit automatically via SciPy (through Pyodide, fetched on first use — expect a short delay the first time). Results appear as tables in the controls window:

- **P-V Fit** — *V₀*, *K₀* (GPa), *K₀′*, each with its fit error where available, plus RMS error, max residual, and point count.
- **E-V Fit** — the same four parameters, only shown if energy data was present.

Every value is click-to-copy. **Reset** clears the loaded data and fit, and closes the plots window (it reopens automatically next time you load a file).

## EOS Fit plots

Two charts: **E vs V** (data points plus the fitted curve, annotated with *V₀*/*K₀*/*K₀′*) and **P vs V** (same, plus an optional **Show Error Plots** toggle that adds a pressure-difference subplot comparing the E-V and P-V fits, and — if reference data is loaded — a volume-difference column with ±1%/±2%/±5% agreement guide lines).

## How to use it

1. Open the **EOS Fitting** panel (Shift+Alt+E) — a structure must already be loaded.
2. Set your data's units if they aren't already eV/GPa/Å³.
3. Drop a pressure/energy/volume file onto the drop zone; the fit runs automatically and the **EOS Fit** plots window opens.
4. Optionally load a reference P-V file to overlay a second curve, and enable **Show Error Plots** for the difference subplots.
5. Click **Reset** to start over with a new dataset.

> **Note:** The first fit on a page load triggers a one-time download of Pyodide/SciPy; subsequent fits are fast.

<img src="eos_panel.png" alt="The EOS Fitting panel: input units, compute-from-potential, P/E/V drop-zone (SciPy engine)" width="400">
