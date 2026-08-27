# Analysis: Energy Landscape

The Energy Landscape viewer explores a precomputed energy surface across a grid of atomic displacements, evaluated with several machine-learned and DFT energy models side by side. It's a controls window plus a plots window, like [Equation of State Fitting](#analysis/eos-fitting) — you load a pre-generated landscape file rather than computing the surface live.

## Loading a landscape

Click **Load landscape JSON** (or drag a file onto either window) to load one or two landscape files. Each encodes a fixed lattice, the atoms held still, a group of atoms displaced over a 2D grid, and the energy at every grid point for each model.

If you load **two** files together, CrysViz checks whether they describe the same crystal moving along a shared axis — if so, they render as a **linked pair** sharing one coordinate, so moving that shared direction in either row updates both. Moving each row's own independent direction desyncs the pair (shown with a banner); a **Re-sync** button snaps them back together.

## Reading the plots

Each loaded file is a row of tiles, one per energy model, showing a colored heatmap of energy relative to that model's own minimum, a colorbar, and a marker at the minimum. Click or drag on any tile to move the corresponding grid point — the atoms displace live in the main 3D view as you drag, committing when you release.

## How to use it

1. Open the **Energy Landscape** panel (Shift+Alt+Q).
2. Click **Load landscape JSON** and select one or two landscape files.
3. The **Landscape Plots** window opens automatically, showing one row of model tiles per file (or a synced two-row pair, if linkable).
4. Click or drag on a tile to move that degree of freedom — watch the atoms move in the main 3D view.
5. If a linked pair has desynced, click **Re-sync** to bring both rows back to a shared reference.

> **Note:** Loading a landscape file whose crystal doesn't match what's currently loaded builds and loads a matching structure into the file browser automatically.

<img src="landscape_panel.png" alt="The Energy Landscape panel" width="400">
