# Viewer Tools: Distances & Angles

The **Measure** window — the toolbar at the top-right of the scene — measures geometry by clicking atoms directly in the 3D view, without leaving the viewer. Its buttons are icon-only (hover for the tooltip; the Visual window's **Measurement tool labels** toggle adds text labels). It has two measuring modes:

- **Distance** — click two atoms in sequence. On the second click, CrysViz draws a line between them with a label showing the distance (in Å, 3 decimal places).
- **Angle** — click three atoms in sequence: first endpoint, then the **vertex**, then the second endpoint. On the third click, CrysViz draws two legs from the vertex, an arc at the vertex, and a label showing the angle (in degrees, 1 decimal place).

Each mode always collects exactly that many atoms before completing — there's no partial state to lose track of. Clicking on empty space (missing every atom) clears the measurement clicks made so far. A click takes the nearest visible atom under the cursor: bonds never get in the way, an atom at opacity 0 or cut away by a [crystal plane](#visual/crystal-planes) is skipped, and a click on an opaque polyhedron counts as empty space. The *same* source atom can be picked twice via two different periodic images, which is how a distance or angle across a cell boundary is measured.

Measurement lines are trimmed to the atom surfaces rather than running centre to centre, labels are real depth-tested objects in the scene (so they are hidden by atoms in front of them and appear in image exports), and labels that would overlap are nudged apart. Each measured atom gets a highlight marker. Distances are blue and angles orange by default.

## Removing measurements

There's no separate "delete" mode — hover over any measurement's label and a small **×** button appears; click it to remove just that one. **Clear** (the bin icon, an immediate action, not a mode) removes every measurement in the scene at once.

## Appearance

The Settings window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd>) has a **Measurements** section that restyles existing and future measurements live:

- **Label ▸ Size** — scale of the value labels (0.4–2.5).
- **Atom highlight ▸ Style** — **Shell (sphere)**, **Rings**, or **None**, and its **Opacity**.
- **Connecting line ▸ Style** — **Dashed** (default) or **Solid**, and its **Opacity**.
- **Colors** — the **Distance** and **Angle** accent colours (used for the line, the highlight, the arc and the label outline of that measurement type).

The line style, its opacity and the colours apply to the measurements shown in the [Selection Inspector](#measurement/selection-inspector) and the Polyhedron Inspector too: a measurement whose atoms are all inspected is drawn there as well, and its **Measured** switch hides them.

<img src="measurement_settings.png" alt="The Settings window's Measurements section" width="380">

## Mode behaviour

Clicking a mode button toggles it — click the same button again to turn measuring off. Switching between Distance, Angle, or [Hide/Restore](#measurement/hide-restore-atoms) always clears the measurement clicks made so far (not the [atom selection](#measurement/selecting-atoms)), so a half-finished measurement never carries over into a different mode.

**Measuring with atoms selected.** The selection's orange glow goes off the moment a measure tool is turned on, so only the atoms clicked for the measurement glow while measuring. The selection itself stays (the selection bar and an open Selection Inspector keep showing it), and its glow comes back as soon as the tool is turned off again — by clicking its button again or with **Clear all measurements**. Switching from one tool to another keeps it off. While Distance or Angle mode is active, double-clicking an atom to open its row in the Structure window is suppressed — two measurement clicks close together would otherwise be indistinguishable from a double-click.

## Shortcuts

- <kbd>Space <span class="key-sep">+</span> D</kbd> — toggle Distance mode.
- <kbd>Space <span class="key-sep">+</span> G</kbd> — toggle Angle mode.
- Hide/Restore, Clear, and the individual measurement **×** button have no dedicated shortcut — use the toolbar directly.

## How to use it

1. Open the Measure toolbar and choose **Distance** (<kbd>Space <span class="key-sep">+</span> D</kbd>) or **Angle** (<kbd>Space <span class="key-sep">+</span> G</kbd>).
2. Click the relevant atoms in the 3D view in order (two for a distance, three for an angle — vertex second).
3. The measured value appears as a label in the scene; hover it and click **×** to remove just that measurement.
4. Use **Clear** to remove every measurement at once.

> **Tip:** To see every bond length and angle of a group of atoms at once, select them and use the [Selection Inspector](#measurement/selection-inspector).

> **Note:** For a CIF loaded with its errors (standard uncertainties), each label also shows the error of the value in parentheses, e.g. `1.6047(17) Å` or `109.21(9)°`, with as many decimals as the error allows. **Show CIF Errors** in the Features window switches this off and on — see [Errors from CIF Files](#measurement/cif-errors).

> **Note:** Measurements track their source atoms, not a frozen position — they stay correct automatically as a trajectory plays or a supercell rewraps. They're saved identically in a `.crysviz` file and a share link — see [Export & Share Links](#sharing-export/export-share).

<img src="measure_toolbar.png" alt="The Measure toolbar: Distance, Angle, Clear, Hide, Restore" width="480">

## Walkthrough: a bond length and a bond angle

A bond length is the distance between the centres of two bonded atoms, and a bond angle is the angle between two bonds that meet at one atom, the vertex. The screenshots use oP28-C₃N₄ (C₁₂N₁₆), the carbon nitride CrysViz opens with, and measure a C–N bond and an N–C–N angle; C atoms are brown, N atoms pale grey. The atoms are named by their fractional coordinates; most of them lie on the front face of the cell (*z* = 1), where no other atom is in front of them.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. In the **Features** window, switch **Show Bonds** off ①. A measurement line between two bonded atoms runs exactly along the bond, so with bonds shown it would be hidden inside the bond cylinder. The measurement uses the atom positions only, so it does not need the bonds.

   <img src="wt_measure_1.png" alt="The Features window with the Show Bonds switch turned off and marked 1" width="396">

2. Click the distance tool ② in the Measure toolbar at the top right of the scene (or press <kbd>Space <span class="key-sep">+</span> D</kbd>). The button stays highlighted while the tool is on. The angle tool ⑤ and the bin ⑩ come later.

   <img src="wt_measure_2.png" alt="The Measure toolbar with the distance tool marked 2, the angle tool marked 5 and the bin (Clear) marked 10" width="245">

3. Click the C atom at (0.020, 0.726, 1) ③, on the left edge of the front face, then the N atom next to it at (0.200, 0.746, 1) ④. A blue dashed line joins them, both atoms get a highlight, and the label gives the distance with three decimals: 1.430 Å. This is a C–N bond: the **Bonds** tab of the Structure window lists only C–N bonds for this structure, none between two C or two N. Carbon forms four bonds and nitrogen three, so with four N around every C and three C around every N, each of these bonds is a single bond.

   <img src="wt_measure_3.png" alt="A C atom marked 3 and an N atom marked 4, joined by a blue dashed measurement line labelled 1.430 Å" width="380">

4. Click the angle tool ⑤ (<kbd>Space <span class="key-sep">+</span> G</kbd>), then the N atom at (0.469, 0.856, 1) ⑥, its C neighbour at (0.285, 0.890, 1) ⑦ (the vertex) and a second N neighbour of that C at (0.249, 0.974, 0.5) ⑧, half a cell further back. Orange legs, an arc and a label show the angle with one decimal: 107.5°. The four N around a C sit at the corners of a tetrahedron, and in a regular tetrahedron any two bonds from the centre make 109.5°; this one is a little distorted: select this C and its three N neighbours on screen (one of them is the N from step 3) and the [Selection Inspector](#measurement/selection-inspector) gives the other two angles between their bonds as 104.7° and 112.4°. The distance from step 3 stays in place.

   <img src="wt_measure_4.png" alt="An N atom marked 6, the C vertex marked 7 and a second N atom marked 8, with orange legs, an arc and the label 107.5°; the 1.430 Å distance is still shown" width="380">

5. Click the angle tool again to stop measuring. To remove one measurement, hover over its label: a small **×** ⑨ appears at its corner; click it, and only that measurement disappears. To remove every measurement at once, click the bin ⑩ in the Measure toolbar. Finally, switch **Show Bonds** back on.

   <img src="wt_measure_5.png" alt="The mouse over the 1.430 Å label shows a small × button, marked 9; the 107.5° angle is still shown" width="380">

Measurements stay attached to their atoms: they move with them when a trajectory plays and are saved in `.crysviz` files and share links. For all bond lengths and angles of a group of atoms at once, use the [Selection Inspector](#measurement/selection-inspector).
