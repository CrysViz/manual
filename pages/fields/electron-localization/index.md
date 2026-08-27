# Fields & Isosurfaces: Electron Localisation Function (ELF)

In addition to charge density, CrysViz can visualise electron localisation functions from `ELFCAR`-style output or generic `.cube` files, including spin-resolved data. It uses the exact same [Field panel](#fields/charge-density) as charge density — isosurface value/absolute-value/log-slider controls, camera-distance sorting, positive/negative color pickers, opacity, and (under ray/path tracing) a material editor.

- Spin-resolved files add extra entries to the **Field Selection** list, so you can inspect the spin-up and spin-down ELF channels separately — switching between them works exactly like switching between fields in the charge-density case.
- Everything else — the isosurface slider, absolute-value and log-slider toggles, cut-plane cross-sections, and color/opacity controls — is identical to [Charge Density](#fields/charge-density); see that page for the full control list.

## Shortcuts

Same as Charge Density: <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd> toggles **Show Volumetric Field**; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd> opens the Field panel.

## How to use it

1. Load a structure together with its ELF or `.cube` file.
2. Enable **Show Volumetric Field** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> D</kbd>), then open the Field panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> D</kbd>) and select the ELF dataset (and spin channel, if applicable).
3. Adjust the isosurface threshold and use the [cut-plane tool](#planes/cut-planes) as needed.

> **Note:** This feature is experimental and, like charge density viewing, can be memory-intensive for high-resolution files.

> **Note:** The Volumetric Field panel and its isosurface controls appear only once a `.cube` file or a VASP `CHGCAR`/`ELFCAR` is loaded, so they are best seen live in the app with your own field data.
