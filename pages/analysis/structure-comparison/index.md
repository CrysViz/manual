# Analysis: Structure Comparison

The comparison panel overlays a second structure in the same scene so you can directly see how it differs from your main one — useful for comparing a relaxed structure against its starting point, or two related phases. Pick the comparison structure from the file browser's structure table; the Comparison panel then controls how it's displayed.

## Overlay controls

- **Show Comparison Bonds** — shows/hides bonds for the overlaid structure independently of the main structure's bonds.
- **Opacity slider** — a single cross-fade control, not two independent sliders: at the middle, both structures are fully opaque; sliding toward "Main" fades the comparison structure out while the main stays opaque, and sliding toward "Comp" does the reverse.

## Lattice comparison

**Show Lattice Comparison** opens a separate window comparing the two structures' lattice parameters (a, b, c, α, β, γ, and volume) rather than their atoms:

- A **radar/spider chart** with one axis per parameter, plotting the percent difference between the two structures.
- An expandable details table listing each parameter's value for both structures and the percent difference between them.

This is a lattice-level summary — for atom-level differences, use the 3D overlay itself.

## How to use it

1. Load a first structure as usual.
2. In the file browser, mark a second structure as the comparison structure.
3. Open the Comparison panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> C</kbd>) to control the overlay's bonds and opacity cross-fade.
4. Enable **Show Lattice Comparison** for the radar chart and detail table.

<img src="comparison_panel.png" alt="The Comparison & Overlay panel" width="400">

## Try it — relaxed vs. initial

1. Load your as-input structure and its relaxed result as two rows in the file browser.
2. Select the relaxed one, then tick the initial one as the comparison structure.
3. Drag the **Main/Comp** opacity slider to cross-fade between them, and turn on **Show Lattice Comparison** to read off exactly how far each cell length and angle moved during the relaxation.
