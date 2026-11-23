# Fields & Isosurfaces: Charge Density

CrysViz can load and render charge density data (VASP `CHGCAR`, Gaussian `.cube`) as a 3D isosurface on top of the crystal structure, computed with a WASM marching-cubes implementation so it stays responsive even for reasonably large grids. The same **Volumetric Field** window also serves [ELF](#fields/electron-localization) files and [wavefunctions from a WAVECAR](#fields/wavefunctions).

## What a CHGCAR provides

The **Field Selection** list shows one entry per data block in the file, plus derived ones:

- **Charge Density** — the total charge density (always present).
- **Magnetization Density** — for a collinear spin-polarised run (`ISPIN = 2`): the difference between the two spin channels.
- **Magnetization along σ₁ / σ₂ / σ₃** — a non-collinear run writes three magnetisation blocks, one per Pauli matrix in the `SAXIS` frame.
- **Spin Up Density** and **Spin Down Density** — derived from the collinear entries.
- **Magnetization Magnitude** — |m| derived from the three non-collinear blocks: the entry that shows where the cell is magnetic at all.

VASP writes a CHGCAR as the density multiplied by the cell volume and grid size; CrysViz scales the values back, so densities are in **1/Å³**. A `.cube` file holds a single grid, labelled from the two comment lines at the top of the file.

## Volumetric Field window controls

From top to bottom:

- **Source** — the type of file the fields came from (for example `CHGCAR`), with a short summary where the file has one. If the file's cell doesn't match the structure it was attached to, a warning says so; the field is drawn in the structure's cell.
- **Absolute Isosurface Values** — for a signed field, this switches the slider between a "0 in the middle, scaling independently toward the min and max" mapping and an "always interpret as magnitude" mapping. Data that is positive everywhere (a charge density, ELF, |ψ|²) is easiest to work with when this is **on**, so the slider sweeps 0 → max; data that straddles zero (a molecular orbital, a spin density, a difference of two fields) is clearer with it **off**, with the two colours under **Color controls** showing the sign of each lobe.
- **Logarithmic Slider Scale** — remaps the slider from linear to logarithmic across the field's value range, for finer control over small values on a wide-dynamic-range field (the normal case for densities). Toggling it keeps the current iso value and just moves the handle.
- **Field Selection** — the radio list described above (a tree with **Load** buttons for WAVECAR files). The ⓘ button next to it explains the entries for the loaded file type. Once two or more fields are loaded, a **Combine fields** section appears below the list — see [Wavefunctions & Derived Fields](#fields/wavefunctions).
- **Isosurface Value** — the main threshold control: drag the slider (live-updating, coalesced to one rebuild per frame) **or type an exact level** into the box beside it — plain or exponential, e.g. `2.5e-3` — and press Enter. The typed value is used exactly, clamped to the field's range.
- **Color controls** (collapsible) — **Positive Isosurface Color** and **Negative Isosurface Color** pickers, an **Isosurface Opacity** slider (0–1), and — only under the ray/path-tracing pipelines — a material editor (glass is excluded, since a ray-marched volume can't refract).

The isosurface mesh is always sorted by camera distance for correct transparency; the grid resolution is whatever the source file provides (there is no downsampling control). The initial iso level is a data-aware suggestion rather than mid-range.

## Good to know

- The isosurface repeats into every cell the [Active Cell Boundary](#loading-structures/cell-supercell) reaches, and keeps its own grid cell when the structure is made into a supercell.
- [Focus Regions](#visual/focus-regions) fade the isosurface together with the atoms.
- Cross-sections of the active field on a plane are configured in the [Crystal Planes](#visual/crystal-planes) window.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd> — toggle **Show Volumetric Field** (the master on/off switch in the Features window) without opening any window.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> — open the Volumetric Field window described above (a different modifier tier from the toggle above, even though both use the physical D key).
- None of the sliders, toggles, field-selection radios, or colour pickers inside the window have their own shortcut.

## How to use it

1. Load a `CHGCAR` or `.cube` file (on its own, or together with its structure).
2. Make sure **Show Volumetric Field** is on (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd>), then open the Volumetric Field window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd>) and select the charge density entry if more than one field is present.
3. Adjust the isosurface level to taste — toggle **Absolute Isosurface Values** or **Logarithmic Slider Scale** if the range is awkward — and use a [crystal plane](#visual/crystal-planes) for cross-sections.

<img src="field_panel.png" alt="The Volumetric Field window with a CHGCAR loaded" width="380">

> **Note:** High-resolution density files are memory-intensive. If the browser tab becomes sluggish, try a coarser grid or a smaller cell.

> **Note:** The Volumetric Field window greys out until a field file (`.cube`, `CHGCAR`, `ELFCAR`, `WAVECAR`) is loaded and **Show Volumetric Field** is on.

## Walkthrough: draw the bonding charge of silicon

Any `CHGCAR` works. The screenshots use a model density of silicon (8-atom cubic cell, 40 × 40 × 40 grid) made from Gaussian atom and bond charges, so the values are illustrative rather than a DFT result.

Sample file: <a href="samples/Si_model_CHGCAR" download>Si_model_CHGCAR</a>.

1. Click **📁 Upload** ① in the Files window and choose the `CHGCAR` (or drag the file onto the scene). A CHGCAR holds the structure as well as the density on a grid, so the file appears as its own row ② in the Files window — the highlighted row is the structure on screen — and CrysViz draws an isosurface at a suggested level straight away.

   <img src="wt_chg_1.png" alt="The Files window with the Upload button marked 1 and the new, highlighted Si_model_CHGCAR row marked 2" width="394">

   An isosurface connects all points where the density has one chosen value, the iso level, and encloses the regions where it is higher. The suggested level, 0.568, lies just above the density at the midpoint of a Si–Si bond (about 0.535 in this model), so each atom gets its own closed surface, stretched towards its four neighbours.

   <img src="wt_chg_2.png" alt="The silicon cell with small separate isosurface lobes around the atoms at the suggested level" width="567">

2. The Volumetric Field window is added to the main dock and opened when the file loads; scroll the left panel to it, or press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> to jump there. **Source** reads `CHGCAR` and **Field Selection** lists **Charge Density**. Switch on **Absolute Isosurface Values** ③, the recommended setting for a field that is positive everywhere, like this density (see the list of controls above). Then type `0.45` into the box next to the **Isosurface Value** slider ④ and press <kbd>Enter</kbd>; it shows 4.500e-1.

   <img src="wt_chg_3.png" alt="The Volumetric Field window: Source CHGCAR, Absolute Isosurface Values switched on (marked 3), Charge Density selected, and 4.500e-1 in the isosurface value box (marked 4)" width="396">

3. At 0.45 per Å³, below the bond-midpoint value, the surface encloses the bond charge as well: a connected network of tubes along every Si–Si bond, four per atom, pointing to the corners of a tetrahedron — the covalent sp³ bonding of the diamond structure. The atoms on the cell's corners and faces only show the part of the surface that lies inside the cell. Lower levels make the surface fatter until it fills the cell; higher levels shrink it back onto the atoms.

   <img src="wt_chg_4.png" alt="Silicon with the isosurface at 0.45 per cubic ångström: a connected network of tubes along every Si–Si bond" width="567">

4. Open **Color controls** ⑤ (click the bar or its **+**) and set the **Positive Isosurface Color**: type `#F28C28` into its HEX box ⑥ and press <kbd>Enter</kbd>. "Positive" refers to the sign of the level: this colour is used for surfaces at +level and **Negative Isosurface Color** for those at −level, which only signed fields such as wavefunctions or spin densities have. **Isosurface Opacity** sits below the two colour pickers.

   <img src="wt_chg_5.png" alt="The Color controls bar (marked 5) opened, with the Positive Isosurface Color picker and #F28C28 typed in its HEX box (marked 6)" width="396">

   The surface turns orange:

   <img src="wt_chg_6.png" alt="The same silicon bond-charge isosurface drawn in orange" width="567">

5. To see the density on a flat cut instead of as a surface, continue with the [Crystal Planes walkthrough](#visual/crystal-planes), which colours a (1 1 0) plane through the same file.
