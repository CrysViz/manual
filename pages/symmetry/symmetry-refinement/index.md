# Symmetry Analysis: Symmetry Refinement

Switching to **Symmetry** mode runs symmetry analysis on the current structure using the Moyo WASM module — no data leaves your device. A **Tolerance (Å)** field sets how far atoms may sit from their ideal symmetric positions and still be treated as symmetric: **raise it** (e.g. from the default `0.01` up to `0.1`) when a slightly distorted structure isn't recognised as symmetric, or **lower it** to be stricter.

## Get Symmetry Info

Click **Get Symmetry Info** to detect the structure's space group. The result shows:

- The Hermann-Mauguin **space-group symbol** and **number** (e.g. `Pm-3m (221)`).
- An AFLOW-style **Wyckoff label** summarising the occupied Wyckoff positions and their species (e.g. `225_a_b:Na-Cl`).

## Symmetrize to a conventional or primitive cell

Two buttons, **Prim. Cell** and **Conv. Cell**, symmetrize the structure to its primitive or conventional unit cell using the detected symmetry.

> **Note:** Symmetrizing does **not** overwrite your structure. It creates a new entry in the file browser (named `prim_sym_<original file name>` or `conv_sym_<original file name>`) and selects it, so your original structure stays untouched and you can compare the two side by side.

## How to use it

1. Load a structure.
2. Open the Backend panel and switch to **Symmetry** mode.
3. Click **Get Symmetry Info** to see the detected space group and Wyckoff label.
4. Use **Prim. Cell** or **Conv. Cell** if you want a symmetrized copy of the structure.

For editing atoms while respecting the detected symmetry, see [Wyckoff Mode](#symmetry/wyckoff-mode).

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> opens the Symmetry panel directly.

<img src="symmetry_panel.png" alt="The Symmetry panel: Tolerance field, Get Symmetry Info, Prim./Conv. Cell, and Enable Wyckoff Editor" width="400">
