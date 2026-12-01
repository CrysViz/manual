# Symmetry Analysis: Symmetry Refinement

The **Symmetry** window runs symmetry analysis on the current structure using the Moyo WASM module (from the developers of spglib) — no data leaves the device. It is a column of cards: **Symmetry information**, **Symmetrize cell**, **Asymmetric unit**, **Symmetry elements** and **Wyckoff positions**, with a status line underneath. Atoms hidden with the Hide tool are left out of the analysis.

## Tolerance

The **Tolerance (Å)** field in the first card sets how far atoms may sit from their ideal symmetric positions and still be treated as symmetric: **raise it** (e.g. from the default `0.01` up to `0.1`) when a slightly distorted structure isn't recognised as symmetric, or **lower it** to be stricter. The status line reports when a search fails and which way to move: "Tolerance too small — raise it" / "Tolerance too large — lower it". The value entered here is reused by every other symmetry feature — the Wyckoff editor, the asymmetric unit, the symmetry elements and the symmetrised CIF export; symmetry elements on show are worked out again as soon as it changes.

## Get Symmetry Info

Click **Get Symmetry Info** to detect the structure's space group. The result block shows:

- The Hermann–Mauguin **space-group symbol** (large, e.g. `Pm-3m`), the **Hall** symbol and the ITA **Number** (e.g. `221`). Both symbols are links to the group's page on [symdata.anyterial.se](https://symdata.anyterial.se), opened at its Wyckoff-positions section.
- The **Protostructure** label in AFLOW prototype notation, `{anonymous formula}_{Pearson}_{space group}_{Wyckoff sites per element}:{elements}` — for example `A2B3_hR10_167_1c_1e:Al-O` for corundum. In the Wyckoff part, the number in front of a letter is how many distinct orbits of that element occupy that Wyckoff position (not the site multiplicity), and it is always written, including `1`.

## Symmetrise to a conventional or primitive cell

Two buttons, **Prim. Cell** and **Conv. Cell**, symmetrise the structure to its primitive or conventional unit cell using the detected symmetry.

> **Note:** Symmetrising does **not** overwrite the structure. It creates a new entry in the Files window (named `sym_prim_<original name>` or `sym_conv_<original name>`) and selects it, so the original structure stays untouched and the two can be compared side by side.

With the Wyckoff editor on, the new entry is locked too, at the same tolerance, so the work stays in Wyckoff mode (see [Wyckoff Mode](#symmetry/wyckoff-mode)).

## The other cards

- **Asymmetric unit** — draws the irreducible wedge of the space group inside the conventional cell; see [Asymmetric Unit](#symmetry/asymmetric-unit).
- **Symmetry elements** — **Show Symmetry Elements** draws the mirror and glide planes, rotation and screw axes, inversion centres and rotoinversion points of the space group with the symbols of the International Tables; see [Symmetry Elements](#symmetry/symmetry-elements).
- **Wyckoff positions** — **Enable Wyckoff Editor** locks the structure to its symmetry for orbit-wise editing; see [Wyckoff Mode](#symmetry/wyckoff-mode).

The Files window's **Parameters** section lists the Wyckoff positions of the selected structure (one row per orbit) — from the lock, the CIF's declared symmetry, or Moyo at a fixed 10⁻⁵ Å, not this window's tolerance — and the **CIF (symmetry)** export writes the structure symmetrised at a chosen tolerance — see [The Files Window](#loading-structures/files-window) and [Export & Share Links](#sharing-export/export-share).

## How to use it

1. Load a structure.
2. Open the Symmetry window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>, or from the left dock).
3. Click **Get Symmetry Info** to see the detected space group, Hall symbol and protostructure label; adjust the tolerance if a distorted structure isn't recognised.
4. Use **Prim. Cell** or **Conv. Cell** for a symmetrised copy of the structure.

For editing atoms while respecting the detected symmetry, see [Wyckoff Mode](#symmetry/wyckoff-mode).

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> opens the Symmetry window directly.

<img src="symmetry_panel.png" alt="The Symmetry window for C₃N₄ after Get Symmetry Info: the Symmetry information card with Tolerance 0.01, Pnnm, Hall -P 2 2n, number 58 and protostructure A3B4_oP28_58_3g_4g:C-N, then the Symmetrize cell, Asymmetric unit, Symmetry elements and Wyckoff positions cards" width="380">

## Walkthrough: find the symmetry of a slightly distorted structure

The starting point is a structure whose atoms sit a little off their ideal positions, such as a relaxed cell or an MD snapshot. The example is rock-salt NaCl with every atom displaced by up to 0.03 Å.

Sample file: <a href="samples/NaCl_rattled.vasp" download>NaCl_rattled.vasp</a>.

1. Load the structure and open the **Symmetry** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>, or search for *symmetry*). Click **Get Symmetry Info** ① with the default **Tolerance (Å)** of `0.01`. The tolerance is how far an atom may sit from the position a symmetry operation maps it to and still count as symmetric. The displacements here, up to 0.03 Å, are larger, so Moyo finds only `P1` (number 1): no symmetry beyond the identity. The protostructure `AB_aP8_1_4a_4a:Cl-Na` says the same thing — each of the 8 atoms is its own orbit, 4 for Cl and 4 for Na, all on Wyckoff position *a*.

   <img src="wt_symmetry_1.png" alt="The Symmetry information card with Tolerance 0.01 and Get Symmetry Info marked 1; result P1, Hall P 1, number 1, protostructure AB_aP8_1_4a_4a:Cl-Na" width="392">

2. Type `0.1` into **Tolerance (Å)** ② and click **Get Symmetry Info** ③ again. Now the displacements fall within the tolerance and the full rock-salt symmetry is found: `Fm-3m`, number 225. The protostructure `AB_cF8_225_1b_1a:Cl-Na` now lists one Cl orbit on Wyckoff position *b* and one Na orbit on *a* of a face-centred cubic cell with 8 atoms (cF8). Choose a tolerance larger than the noise in the positions but smaller than any real distortion that should be kept.

   <img src="wt_symmetry_2.png" alt="The Symmetry window with Tolerance set to 0.1 (marked 2), Get Symmetry Info (marked 3) and the result Fm-3m, Hall -F 4 2 3, number 225, protostructure AB_cF8_225_1b_1a:Cl-Na; below, the Symmetrize cell card with Prim. Cell marked 4" width="392">

3. Click **Prim. Cell** ④ in the **Symmetrize cell** card for a symmetrised copy. A new entry, `sym_prim_NaCl_rattled.vasp`, appears in the Files window and is selected. It holds the ideal primitive cell with two atoms (the formula box reads *NaCl (2 Atoms)*), while the rattled original stays in the list above it. **Conv. Cell** does the same for the conventional cell.

   <img src="wt_symmetry_3.png" alt="The Files window with the original NaCl_rattled.vasp and the new sym_prim_NaCl_rattled.vasp entry selected below it" width="394">
