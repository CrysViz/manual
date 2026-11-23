# Analysis: Structure Overlay & Comparison

The **Structure Overlay & Comparison** window overlays other loaded structures in the same scene as the selected one, to show directly how they differ — useful for comparing a relaxed structure against its starting point, or several related phases. Both of its tabs pick their structures with the **checkboxes in the Files window**; only one tab can be active at a time (enabling one turns the other off).

## Comparison tab — one structure, cross-faded

For exactly one other structure. Tick its row in the Files window and switch on **Enable Comparison**; the window then controls how it's displayed:

- **Show Comparison Bonds** — shows/hides bonds for the overlaid structure independently of the main structure's bonds.
- **Show Lattice Comparison** — opens the Lattice Comparison window (below).
- **Main ⟷ Comp** opacity slider — a single cross-fade control, not two independent sliders: at the middle, both structures are fully opaque; sliding toward **Main** fades the comparison structure out while the main stays opaque, and sliding toward **Comp** does the reverse.

Checking more than one row shows "Only one structure can be selected for comparison" — use the Overlay tab for that.

## Overlay tab — any number of structures

Tick any number of rows and switch on **Enable Overlay**. The **Overlaid structures** table lists each one with a **Bonds** checkbox, its own **Opacity** slider and a **✕** to drop it; a **Main structure opacity** slider fades the selected structure itself, and **Show Lattice Overlay** opens the Lattice Comparison window with one block per overlaid structure.

## Lattice comparison

The **Lattice Comparison** window compares the structures' lattice parameters rather than their atoms. For each overlaid structure it shows:

- A **radar/spider chart** with one axis per parameter — *a, b, c, α, β, γ* and the volume *V* — plotting the percent difference from the main structure.
- A details table (**Parameter | Main | Overlay | % Diff**), expanded by default, with a **Hide details ▲** button.

This is a lattice-level summary — for atom-level differences, use the 3D overlay itself; for how the cell evolves along a trajectory, see [Lattice Analysis](#analysis/lattice-analysis).

## Good to know

- Polyhedra are not drawn for overlaid structures (a banner over the scene points this out while polyhedra are on).
- The Files window's **≡ ▸ Make Trajectory** turns two or more checked rows into one trajectory instead — handy for scrubbing between phases with the [Trajectory player](#trajectories/trajectory-player).

## How to use it

1. Load a first structure as usual and select it.
2. In the Files window, tick the structure(s) to overlay.
3. Open the Structure Overlay & Comparison window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> C</kbd>) and switch on **Enable Comparison** (one structure) or **Enable Overlay** (several).
4. Adjust bonds and opacity, and enable **Show Lattice Comparison** / **Show Lattice Overlay** for the radar chart and detail table.

<img src="comparison_panel.png" alt="The Structure Overlay & Comparison window" width="400">

## Walkthrough: compare strained and unstrained silicon

Two related structures are needed. Here they are diamond-structure Si and a copy stretched by 8 % along *c*. Load the strained one from the sample file (**📁 Upload**, or drag it onto the scene). Then click **Paste Text**, paste the unstrained cell below and click **Load Structure**; it appears in the Files window as a row named **pasted**.

Sample file: <a href="samples/Si_strained.vasp" download>Si_strained.vasp</a>.

```
Si diamond, conventional cell
1.0
5.430 0.000 0.000
0.000 5.430 0.000
0.000 0.000 5.430
Si
8
Direct
0.00 0.00 0.00
0.50 0.50 0.00
0.50 0.00 0.50
0.00 0.50 0.50
0.25 0.25 0.25
0.75 0.75 0.25
0.75 0.25 0.75
0.25 0.75 0.75
```

1. In the Files window, click the **Si_strained.vasp** row ① to make it the main structure — the highlighted row is the one drawn, and the one every comparison is measured against. Tick the checkbox of the **pasted** row ② to choose it as the structure to compare with.

   <img src="wt_comparison_1.png" alt="The Files window with the Si_strained.vasp row selected (marked 1) and the checkbox of the pasted row ticked (marked 2)" width="394">

   Open the **Structure Overlay & Comparison** window with <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> C</kbd> (keys are ignored while the checkbox just ticked has focus, so click an empty part of the scene first) or with the [search](#basics/functionality-search). On its **Comparison** tab, switch on **Enable Comparison** ③: the ticked structure is drawn in the same scene as the main one. Drag the **Main ⟷ Comp** slider ④ towards **Comp**; this fades the main (strained) structure while the comparison stays solid, so the two can be told apart.

   <img src="wt_comparison_2.png" alt="The Structure Overlay & Comparison window: Enable Comparison on (marked 3), the Main–Comp slider moved towards Comp (marked 4), and Show Lattice Comparison (marked 6)" width="394">

2. Click **a** ⑤ in the View toolbar (or press <kbd>Shift <span class="key-sep">+</span> A</kbd>) to look along the *a* axis, so that *c* points up the screen. The two structures coincide in the bottom layer, and the faded strained atoms sit higher than the solid ones the further up they are — by 0.43 Å in the top layer, the 8 % of 5.43 Å. That is what a uniform stretch along *c* looks like: every atom moves in proportion to its height in the cell.

   <img src="wt_comparison_3.png" alt="The View toolbar with a marked 5, and the two Si structures seen along a: the faded strained atoms coincide with the solid unstrained ones at the bottom and sit increasingly higher towards the top" width="560">

3. Back in the Structure Overlay & Comparison window, switch on **Show Lattice Comparison** ⑥. The Lattice Comparison window opens over the scene. Its radar chart has one axis per cell parameter and plots the percentage difference, so only the *c* and *V* axes stand out; the table gives the numbers: *c* is 5.86 Å against 5.43 Å, and the volume 172.90 Å³ against 160.10 Å³. Each **% Diff** is taken relative to the main structure's value, which is why it reads 7.40 % (0.434 / 5.864) rather than 8 %. The volume changes by the same fraction because only *c* changed and *V* = *a* · *b* · *c* for this right-angled cell.

   <img src="wt_comparison_4.png" alt="The Lattice Comparison window for pasted: a radar chart with spokes only on c and V, and a table with c 5.86 against 5.43, V 172.90 against 160.10, both 7.40 % difference" width="368">

The same steps compare a relaxed structure with its starting point: a relaxation run in the [Atomistic window](#backend/backend-modes) adds a `relax_…` row next to the original. Select the relaxed row, tick the original and read off how far each cell parameter moved.
