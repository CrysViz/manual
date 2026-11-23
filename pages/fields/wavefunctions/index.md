# Fields & Isosurfaces: Wavefunctions (WAVECAR) & Derived Fields

A VASP `WAVECAR` stores plane-wave coefficients for every band at every k-point, and is normally far too large to load as a whole. CrysViz reads only its header, lists the bands, and transforms only the requested ones into real-space grids — which then behave like any other field: isosurface, cross-sections on crystal planes, tracers and colour controls all work. Fields from any source can also be combined into new **derived** fields.

## Loading a WAVECAR

Drop the file (its name should contain "wavecar"; the binary header is also recognised) onto the 3D view or the Files window. CrysViz creates a structure from the cell in the header and fills the **Field Selection** list of the [Volumetric Field window](#fields/charge-density) with a tree:

- **Spin up** / **Spin down** at the top level for a spin-polarised file,
- one group per **k-point**, labelled with its fractional coordinates,
- one row per **band**, showing its **eigenvalue (eV)** and **occupation** and a **Load** button.

**Nothing is loaded when the file is opened.** Click **Load** on a band to transform it into a grid (the work runs in a background worker); its radio button then becomes selectable and the isosurface appears. Errors — a truncated file, or a grid too large for memory — are shown in red under the list.

## Quantity

The **Quantity** dropdown above the tree chooses what is computed from the coefficients:

- **|ψ|² (density)** — the probability density, in 1/Å³.
- **signed |ψ| (lobes)** — the magnitude carrying the sign of the real part, which shows the orbital's lobes with the **Absolute Isosurface Values** toggle off.
- **Re ψ** and **Im ψ** — the raw real and imaginary parts.

Loaded grids are specific to one quantity: switching the dropdown re-points every row at a different grid, so bands appear unloaded until they are loaded in the new quantity. Field selection and combination are per quantity.

## Non-collinear files

A non-collinear run (`LNONCOLLINEAR = .TRUE.`) stores a two-component **spinor** per band. CrysViz detects this and turns each band into a group holding:

- **ψ↑** and **ψ↓** — the two components, each a wavefunction in its own right that the Quantity dropdown applies to as usual;
- **ρ↑↑**, **ρ↑↓**, **ρ↓↑** and **ρ↓↓** — the elements of that band's contribution to the spin density matrix, ρ<sub>ab</sub> = ψ<sub>a</sub>* ψ<sub>b</sub>. The diagonal is the density each component carries (they integrate over the cell to the fraction of the band held by each component and add up to one); the off-diagonal is the transverse magnetisation (m<sub>x</sub> = 2 Re ρ↑↓, m<sub>y</sub> = −2 Im ρ↑↓, while m<sub>z</sub> = ρ↑↑ − ρ↓↓).

## Filtering and memory

- **Filter bands…** narrows the tree by label and opens the groups that hold matches; **Loaded only** hides everything not yet in memory. Group headers show how many of their bands are loaded.
- Loaded bands live in a size-limited cache (about 1 GB by default). When it fills, the least-recently-used bands are dropped and their rows flip back to **Load** — reloading just re-runs the transform. The band currently being drawn is pinned and never dropped out from under the isosurface.
- Only loaded bands appear in the field dropdowns elsewhere in the app (the Crystal Planes window, for example).

## Combine fields (derived fields)

Once **two or more fields are loaded** — CHGCAR blocks, loaded bands, cube files — a **Combine fields** section appears under the Field Selection list. It builds a new field as a **weighted sum** of the loaded ones:

`result = w₁ × field₁ + w₂ × field₂ + …`

Enter a **weight** for each field (0 leaves it out, −1 subtracts it), an optional **Name**, and click **Create field**. The result is added under a **Derived** group and selected immediately. From then on it is an ordinary field — isosurface, cut planes, tracers and colour controls all treat it like anything read from a file — and it can itself be a term in a further combination. The grids must match in size.

Typical uses: a difference density between two calculations, the sum of a few bands' densities, or a spin density from spin-up and spin-down channels. (The CHGCAR's **Spin Up/Down Density** and **Magnetization Magnitude** entries are built with the same machinery.)

> **Note:** Each derived field is a new full-size grid held in memory, so building many combinations of a large file costs real memory. If too many are made, old fields may be dropped from memory, but they can be loaded back when needed.

## Shortcuts

Same as the other field pages: <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd> toggles **Show Volumetric Field**; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> opens the Volumetric Field window.

## How to use it

1. Drop a `WAVECAR` onto the 3D view; open the Volumetric Field window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd>).
2. Pick a **Quantity**, find the band of interest (use **Filter bands…**), and click **Load**.
3. Select the loaded band's radio button and adjust the isosurface level; for `signed |ψ|` switch **Absolute Isosurface Values** off to see both lobes in their two colours.
4. Load a second band and use **Combine fields** to build, e.g., their summed density.
