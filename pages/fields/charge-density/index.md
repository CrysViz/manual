# Fields & Isosurfaces: Charge Density

CrysViz can load and render charge density data (e.g. VASP `CHGCAR`) as a 3D isosurface on top of the crystal structure, computed with a WASM marching-cubes implementation so it stays responsive even for reasonably large grids.

## Field panel controls

- **Field Selection** — a radio button per field available in the loaded file (e.g. spin-up/spin-down channels); pick one to make it the active isosurface.
- **Isosurface Value slider** — the main threshold control. Dragging it live-updates the surface (coalesced to one rebuild per frame so a fast drag doesn't queue up redundant marching-cubes passes); the current value is shown alongside in scientific notation.
- **Absolute Isosurface Values** — for a signed field (charge density can go negative), this switches the slider between a "0 in the middle, scaling independently toward the min and max" mapping (default for fields whose minimum is negative) and a "always interpret as magnitude" mapping.
- **Logarithmic Slider Scale** — remaps the slider from linear to logarithmic across the field's value range, for finer control over small values on a wide-dynamic-range field. Toggling it only changes the slider's own scale/precision — drag the slider afterward to make sure the displayed value and its position agree.
- **Camera Distance Sorting** — sorts the isosurface mesh's triangles by camera distance every frame for correct transparency blending; a performance/correctness trade-off, this is the closest thing to a "large grid" performance control in this panel (there's no resolution/downsampling option — the marching-cubes grid resolution is fixed to whatever the source file provides).
- **Color controls** (collapsible) — separate color pickers for the **positive** and **negative** halves of the isosurface, an **Opacity** slider (0–1), and — only under the ray/path-tracing rendering pipelines — a full material editor (glass is excluded, since a ray-marched volume can't refract).

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd> — toggle **Show Volumetric Field** (the master on/off switch) without opening any panel.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> — open the Field panel described above (a different modifier tier from the toggle above, even though both use the physical D key).
- None of the sliders, toggles, field-selection radios, or color pickers inside the panel have their own shortcut.

## How to use it

1. Load a structure together with its charge density file.
2. Enable **Show Volumetric Field** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd>), then open the Field panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd>) and select the charge density dataset if more than one field is present.
3. Adjust the isosurface level to taste — toggle **Absolute Values** or **Logarithmic Slider Scale** if the range is awkward — and use the [cut-plane tool](#planes/cut-planes) for cross-sections.

> **Note:** High-resolution charge density files are memory-intensive. If the browser tab becomes sluggish, try a coarser grid or a smaller cell.

> **Note:** The Volumetric Field panel and its isosurface controls appear only once a `.cube` file or a VASP `CHGCAR`/`ELFCAR` is loaded, so they are best seen live in the app with your own field data.
