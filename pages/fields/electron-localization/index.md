# Fields & Isosurfaces: Electron Localisation Function (ELF)

In addition to charge density, CrysViz can visualise the electron localisation function from a VASP `ELFCAR` or a generic `.cube` file, including spin-resolved data. It uses the exact same [Volumetric Field window](#fields/charge-density) as charge density — isosurface value with exact-value box, absolute-value and log-slider toggles, positive/negative colour pickers, opacity, and (under ray/path tracing) a material editor.

## What an ELFCAR provides

An ELFCAR holds the ELF on the same grid layout as a CHGCAR (CrysViz tells the two apart by the file name, since their contents look identical). The **Field Selection** list shows:

- **ELF** — the localisation function of a non-spin-polarised calculation, or
- **ELF-up** and **ELF-down** — one function per spin channel for a spin-polarised run (`ISPIN = 2`); switching between them works exactly like switching between fields in the charge-density case.

## Reading ELF values

ELF is dimensionless and bounded between 0 and 1 — unlike a charge density it is *not* scaled by the cell volume, so its values mean the same thing in every file:

- **1.0** — perfect localisation: a covalent bond pair, a lone pair, a closed shell.
- **0.5** — the value of a homogeneous electron gas, the metallic-like reference.
- **0** — regions where a second same-spin electron is essentially certain not to be found.

Because ELF is bounded, **Absolute Isosurface Values** is the natural setting and the **Logarithmic Slider Scale** is rarely needed; an iso level around 0.7–0.8 usually picks out bonds and lone pairs.

## Shortcuts

Same as Charge Density: <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd> toggles **Show Volumetric Field**; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> opens the Volumetric Field window.

## How to use it

1. Load an `ELFCAR` (keep the name recognisable — it must contain "elfcar") or an ELF `.cube` file.
2. Enable **Show Volumetric Field** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd>), then open the Volumetric Field window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd>) and select the ELF entry (and spin channel, if applicable).
3. Adjust the isosurface threshold and use a [crystal plane](#visual/crystal-planes) cross-section as needed.

> **Note:** Like charge density viewing, this can be memory-intensive for high-resolution files.

## Walkthrough: find the bond attractors in silicon

The screenshots use a model ELF for silicon on a 40 × 40 × 40 grid, made from Gaussians centred on the bonds and saved as `Si_ELFCAR`. It is illustrative rather than computed, but it loads exactly like a VASP `ELFCAR`.

Sample file: <a href="samples/Si_ELFCAR" download>Si_ELFCAR</a>.

1. Load the file as in step 1 of the [Charge Density walkthrough](#fields/charge-density). Because its name contains "elfcar", it is read as an ELF rather than a charge density: the Volumetric Field window, opened when the file loads, shows **Source: ELFCAR** and a single **ELF** entry under **Field Selection**, and an isosurface at the suggested level, 7.272e-1, is drawn straight away.

2. Switch on **Absolute Isosurface Values** ①, type `0.8` into the **Isosurface Value** box ② and press <kbd>Enter</kbd>.

   <img src="wt_elf_1.png" alt="The Volumetric Field window for an ELFCAR: Source ELFCAR, Absolute Isosurface Values switched on (marked 1), one ELF entry in Field Selection, 8.000e-1 in the isosurface value box (marked 2) and the slider (marked 3)" width="396">

   ELF measures how localised the electrons are: close to 1 where an electron pair is confined to a small region, as in a bond or a lone pair, and 0.5 for a uniform electron gas (see *Reading ELF values* above). At 0.8 only the strongly localised regions remain: one closed basin halfway along each Si–Si bond, around the ELF maximum at the bond midpoint (0.97 in this model). These maxima are the bond attractors, one per shared electron pair of the covalent network; silicon has no lone pairs, so there are no other basins.

   <img src="wt_elf_2.png" alt="Silicon with ELF isosurfaces at 0.8: one small closed basin at the midpoint of every Si–Si bond" width="593">

3. Drag the **Isosurface Value** slider ③ to the left, towards 0.5. The basins grow along the bonds and merge; at 0.5 the surface is one connected network that follows the bonds.

   <img src="wt_elf_3.png" alt="Silicon with the ELF isosurface at 0.5: the bond basins have merged into a connected network along the bonds" width="593">

   For a 0–1 map on a flat cut, add a [crystal plane](#visual/crystal-planes) and set its **Field** to **ELF**.
