# Vectors: Spin Vectors

CrysViz can also visualise per-atom magnetic moments as arrows, when they are available in the loaded file — a spin-polarised VASP `OUTCAR`, a Quantum ESPRESSO output, a magnetic CIF (`.mcif`), an FHI-aims `geometry.in` with `initial_moment` or an `aims.out` with a Mulliken analysis, an extended XYZ with spin columns, or a `.crysviz` session — or entered manually. A VASP `INCAR` loaded onto the selected structure (its file name must contain `INCAR`) replaces that structure's spins with the file's `MAGMOM`, after a confirmation dialog, **Load spins from INCAR?**. Turning the display on/off lives in the Features window (**Show Spins**); everything about *how* the arrows look, how the components are interpreted, and where the data comes from, lives in the dedicated **Spins** window.

## Spins window controls

The Spins window largely mirrors the [Forces window](#vectors/force-vectors) — the same **Global Scaling (Length)** (here a linear slider from 0.1 to 10), **log length**, **Arrow Size (Diameter)**, **Species Visibility** grid, **Color Map** (None, Direction Map, Plus-Minus Map, Element Color Map, or a scientific colour map; the default for spins is `None`), **Log Scale**, **Auto Range**, and draggable **Color bar** — with a number of additions specific to spin data:

- **Arrow length**, as for forces: the shaft is the moment × Global Scaling, 1 Å per μB at 1.00. With **log length** on, the length is the log of the moment instead: the smallest drawn moment of the file gets a 0.3 Å shaft and the largest a 2 Å shaft, times Global Scaling. The colour bar's range sets colours only; moments outside it take its first or last colour.
- A moment smaller than 0.05 μB is not drawn at all (a force arrow, by contrast, is drawn for any nonzero force). The colour bar's range, and its **Auto Range**, which the bar starts at when a structure is opened, cover only the moments that are drawn.
- **Auto** (next to Global Scaling) — sets the scaling so the longest arrow, centred on its atom, spans a little less than the distance to the nearest neighbouring atom, which keeps arrows readable without overlapping.
- **Arrowhead Length** — 0.1–1.5 (default 0.40), the size of the arrow tip relative to the shaft.
- **Show spins on periodic copies** — off by default: one arrow per source atom. On, every displayed image (boundary cells, neighbour-bond atoms) gets an arrow too. The ⓘ tooltip warns that periodic copies are only guaranteed correct when the cell is a magnetic unit cell.
- **Spin Source** — `From Structure` (default, uses whatever was parsed from the file) or `Manual`.
- **Manual Spin Vectors** — a free-text box, one spin per line as `x y z [scale] [color]` (colour as a CSS name or `#rrggbb`); malformed lines are silently skipped.
- **Current Spins/Forces** — a read-only live dump of whichever spin list is currently active.
- **Draw** — renders the Manual textarea's vectors without touching the structure's own spin data (only active when Source is Manual).
- **Overwrite Structure** — replaces the structure's actual spin data with the manual entries (any atom not covered gets a zero vector; the quantisation axis is reset to z, since hand-typed vectors are global Cartesian). This is a destructive edit to the in-memory structure.
- **Restore** — replaces the structure's spin data (and the file's quantisation axis) with the as-loaded original, undoing any manual overwrite.

## Spin Reference Frame

A magnetic moment is a Cartesian vector, but codes don't always report its components in the global Cartesian frame. VASP reports the on-site magnetisation in the frame whose z-axis is the **spin-quantization axis** (the `SAXIS` tag, default `0 0 1`), so a non-default axis means the printed `(mx, my, mz)` are *not* global x/y/z. CrysViz detects the axis from the file and rotates the moments into global Cartesian automatically; collinear moments are placed along the quantisation axis. Quantum ESPRESSO has no single global axis: LSDA (`nspin = 2`) moments are placed along z, while non-collinear (`nspin = 4`) per-site vectors are used as printed — set `report` in `&system` so pw.x prints them, otherwise only the magnitude is available.

The collapsible **Spin Reference Frame** section overrides how the raw components are interpreted:

- **Quantization axis from file** — re-project from the axis the file was written with (the default; the detected axis is shown beneath the dropdown).
- **Cartesian (raw x y z)** — treat the components as already global Cartesian.
- **Crystal axes (a b c)** — interpret the components along the crystal axes.
- **Custom quantization axis…** — type an axis in Cartesian coordinates (e.g. `0 0 1`) and press **Apply**.

The raw components are kept untouched, so switching frames is lossless.

## Visual Rotation (all spins)

For collinear or non-spin-orbit data the absolute spin direction is arbitrary. The collapsible **Visual Rotation** section has three angle fields — **X**, **Y**, **Z** in degrees — that rotate every arrow together about the Cartesian axes. This is purely decorative and does not change the underlying moment magnitudes; **Reset** returns to 0°.

## Comparison spins (experimental)

When the app is opened with `?experimental` on the URL, a **Comparison Spins (experimental)** section can load a *second* spin set from a plain text file — one `x y z [scale]` line per atom in atom order (blank lines and `#` comments are skipped; the line count must equal the atom count). It has its own **Show comparison spins** toggle, **Highlight** buttons that make either the structure's spins or the comparison set glow, its own **Arrow Size** and **Color Map**, and shares the scaling, arrowhead length and reference frame with the primary set — handy for comparing, say, a DFT and an experimental magnetic configuration.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd> — toggle **Show Spins** (the master on/off switch, in the Features window) without opening any window.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd> — open the Spins configuration window described above.
- None of the controls inside the window have a dedicated shortcut.

## How to use it

1. Load a structure/trajectory that includes spin data (or load an `INCAR` with `MAGMOM` onto it), or enter spins manually in step 4.
2. Enable **Show Spins** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd>), then open the Spins window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd>); click **Auto** for a sensible arrow length and adjust size, colour and per-species visibility.
3. If the arrows point the wrong way for the convention of the code that wrote the file, pick the right **Spin Reference Frame**.
4. To enter spins by hand, switch **Spin Source** to Manual, type the vectors, and click **Draw** — or **Overwrite Structure** to make them the structure's actual spin data (use **Restore** to undo).
5. Step through or play the trajectory to see the spin configuration evolve.

> **Note:** Forces, spins, and volumetric fields *can* all be shown at once — CrysViz just displays a small warning banner when Forces and Spins are both active as arrows, since it can be hard to tell them apart at a glance. It is a visual heads-up, not an enforced exclusivity. Per-atom arrow editing (hide one arrow, pin its colour) works exactly as for [forces](#vectors/force-vectors).

<img src="spins_panel.png" alt="The Spins window for MnO_AFM2.mcif at its defaults: Global Scaling (Length) 1.00 with log length and Auto, Arrow Size 0.08, Arrowhead Length 0.40, Show spins on periodic copies, the Spin Reference Frame and Visual Rotation sections, Species Visibility, Spin Source and Color Map, the Current Spins/Forces list, Manual Spin Vectors, and Draw, Overwrite Structure and Restore" width="380">

## Walkthrough: the antiferromagnetic order of MnO

The screenshots use a magnetic CIF of MnO in its type-II antiferromagnetic order: a 2 × 2 × 2 conventional rock-salt cell (64 atoms) with ±4.58 μB moments on Mn — close to the 5 μB of a high-spin Mn²⁺ ion — ferromagnetic within each (1 1 1) plane and reversed from one plane to the next.

Sample file: <a href="samples/MnO_AFM2.mcif" download>MnO_AFM2.mcif</a>.

1. Load the `.mcif` as in [Getting Started](#basics/getting-started). The view keeps the zoom of the structure shown before; press **Reset** (the cube button over the view, or <kbd>Shift <span class="key-sep">+</span> R</kbd>) to fit the whole cell. Then press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd> to add the Spins window to the main dock. In this dense cell the bonds would hide the arrows, so in the Features window switch **Show Bonds** ① off. Then switch **Show Spins** ② on (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> S</kbd>). Finally unfold the **Visual** window ③ below the Features window and drag **Atom Size** ④ in its **Sizes** section down to 0.20.

   <img src="wt_spins_1.png" alt="The Features window with Show Bonds switched off (marked 1) and Show Spins switched on (marked 2), the Visual window title (marked 3) and its Atom Size slider at 0.20 (marked 4)" width="404">

   Every Mn atom in the cell now carries a teal arrow, its magnetic moment, centred on the atom; the O atoms have zero moment and no arrow. Atoms on the faces, edges and corners of the cell are drawn once per periodic image, and only one image of each gets an arrow unless **Show spins on periodic copies** is ticked. The default view looks straight down the cube diagonal [1 1 1], so the (1 1 1) planes lie flat in the screen and the moments, which lie within those planes, are seen at full length. At the default **Global Scaling** of 1.00 the arrow shaft is 1 Å long per μB, here 4.58 Å, so the arrows run through their neighbours.

   <img src="wt_spins_2.png" alt="MnO seen along the cube diagonal with teal spin arrows at the default scaling: long arrows running through neighbouring atoms" width="524">

2. In the Spins window, click **Auto** ⑤ next to **Global Scaling (Length)**. The scaling drops to 0.44: the longest shaft is now 0.9 times the distance from a Mn atom to its nearest neighbour, which in MnO is an O atom at 2.22 Å (0.9 × 2.22 Å = 2.0 Å = 0.44 × 4.58 Å), so the arrows no longer run into neighbouring atoms.

   <img src="wt_spins_3.png" alt="The Spins window with Auto marked 5 and Global Scaling at 0.44, Spin Reference Frame marked 7, the Color Map dropdown marked 6, and the Current Spins/Forces list" width="408">

   <img src="wt_spins_4.png" alt="MnO with spin arrows after Auto scaling: each arrow fits between neighbouring atoms" width="524">

3. Set **Color Map** ⑥ to **Plus-Minus Map**, which colours each arrow by the signs of its x, y and z components. The moments of this file point along [1 1 −2] (lime) or the opposite direction [−1 −1 2] (violet). Seen down [1 1 1], the (1 1 1) planes are stacked one behind the other, so neighbouring atoms on screen often belong to different planes, and lime and violet alternate. Each Mn is antiparallel to its six next-nearest Mn neighbours, the ones joined to it by a straight Mn–O–Mn line along a cube axis: the strong 180° superexchange through the O atom that stabilises this order.

   <img src="wt_spins_5.png" alt="MnO spins coloured by the Plus-Minus Map: lime arrows along [1 1 −2] and violet arrows along [−1 −1 2] alternate between atoms of neighbouring planes" width="524">

4. Click **Spin Reference Frame** ⑦ to open it. It shows how the components in the file are read; the default, **Quantization axis from file**, uses the axis detected in the file, here 0.00 0.00 1.00. Choose another entry only if the arrows point the wrong way for the convention of the code that wrote the file (see [Spin Reference Frame](#vectors/spin-vectors) above). **Current Spins/Forces** further down lists the vector of every atom: ±(1.87, 1.87, −3.74) μB for Mn and 0 0 0 for O.

   <img src="wt_spins_6.png" alt="The Spin Reference Frame section opened (marked 7): Quantization axis from file, Detected quantization axis 0.00 0.00 1.00, and an Axis box with Apply" width="408">
