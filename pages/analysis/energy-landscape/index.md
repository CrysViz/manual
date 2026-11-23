# Analysis: Energy Landscape

The Energy Landscape viewer explores a precomputed energy surface across a grid of atomic displacements, evaluated with several machine-learned and DFT energy models side by side. It's a controls window (**Energy Landscape**, left dock) plus a plots window (**Landscape Plots**, side dock), like [Equation of State Fitting](#analysis/eos-fitting) — it loads a pre-generated landscape file rather than computing the surface live; nothing is computed in CrysViz, the file carries the per-model energies.

## Loading a landscape

Click **📂 Load landscape JSON** (or drag a file onto either window) to load one or two landscape files. Each encodes a fixed lattice (`lattice`), the atoms held still (`fixed_atoms`), a group of atoms displaced over a 2D grid (`moved_atoms`, `grid_shape`, `x_vals`, `y_vals`, `positions`), and the energy at every grid point for each model (`energies`).

When **two** files are loaded together, CrysViz checks whether they describe the same crystal moving along a shared axis — if so, they render as a **linked pair** sharing one coordinate, so moving that shared direction in either row updates both. Moving each row's own independent direction desyncs the pair (shown with a banner); a **↩ Re-sync** button snaps them back together. Two files that aren't linkable (different crystal or displacement scheme) are simply shown as independent rows.

## Reading the plots

Each loaded file is a row of tiles, one per energy model, showing a coloured heatmap of energy relative to that model's own minimum, a colour bar, and a marker at the minimum. Click or drag on any tile to move the corresponding grid point — the atoms displace live in the main 3D view during the drag, committing on release.

## How to use it

1. Open the **Energy Landscape** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> Q</kbd>).
2. Click **📂 Load landscape JSON** and select one or two landscape files.
3. The **Landscape Plots** window opens automatically, showing one row of model tiles per file (or a synced two-row pair, if linkable).
4. Click or drag on a tile to move that degree of freedom — watch the atoms move in the main 3D view.
5. If a linked pair has desynced, click **↩ Re-sync** to bring both rows back to a shared reference.

> **Note:** Loading a landscape file whose crystal doesn't match what's currently loaded builds and loads a matching structure into the Files window automatically. The landscape plots window, like every side-dock window, can be dragged out to float or into the left bar.

<img src="landscape_panel.png" alt="The Energy Landscape window" width="400">
