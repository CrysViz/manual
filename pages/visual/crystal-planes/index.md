# Visual: Crystal Planes, Atom Filters & Field Cross-Sections

The **Crystal Planes** window defines one or more planes through the structure in Miller indices or Cartesian form, draws them as real surfaces, can hide the atoms on one side of a plane (the fastest way to look inside a structure), and can colour a plane with a cross-section of a loaded volumetric field. Planes are stored per structure, so each file keeps its own list. The window is only available while **Show Planes** (in the Features window) is on.

## Defining a plane

Click **Add Plane** to add a (1 1 1) plane; it appears in the planes table (enable checkbox, (hkl), (xyz | d), Field, Filter, and a **×** to remove it) and its parameters open below. Define it either with:

- **Miller indices** — *h, k, l* (the default), or
- **Cartesian parameters** — a normal direction *x, y, z* and a distance **d** with its own slider. The slider's min/max boxes are set to the range of **d** over which the plane still crosses the displayed cell (for a (1 1 0) plane of the silicon cell below, 0 to 7.6805); they can be edited.

Editing one representation automatically keeps the other in sync, so either can be used, whichever suits the structure. **Show Plane** toggles the selected plane (the same as its row checkbox) without deleting it.

**View** turns the camera to the selected plane: **Along normal** looks straight down its normal, which then points at the viewer (as the View window's **a**, **b** and **c** buttons do for a lattice vector), and **Opposite normal** looks at it from the other side. Only the direction changes; the zoom and the centre of the view stay. The plane is then seen face on — the quickest way to read a cross-section or to look at the atoms lying in a plane.

Two more buttons work from a selection of **three or more atoms** in the 3D view (see [Selecting Atoms](#measurement/selecting-atoms)): **Create from selection** adds a new plane fitted through them, and **Calculate from selection** re-fits the plane currently selected in the table.

## Hiding atoms with a plane (atom filter)

Each plane has an **Atom Filter** with a **Filter/hide atoms** dropdown — **None**, **Along Normal**, or **Opposite Normal** — that hides the atoms (and their bonds) on that side of the plane. An atom is kept or hidden by the side its centre lies on; an atom whose centre lies exactly in the plane is kept and drawn whole. Cutting is all-or-nothing by plane, but specific atoms, elements, bonds, or polyhedra can be exempted from being clipped with the tiny **Keep visible across cut planes** toggle found throughout the Structure window (on element rows, individual atom rows, bond pairs, and polyhedra categories) — useful for keeping a feature of interest visible however the view is sliced. Atoms that a plane hides cannot be picked in the 3D view (see [Selecting Atoms](#measurement/selecting-atoms)).

## Field cross-sections

If the structure has volumetric field data loaded (see [Fields & Isosurfaces](#fields/charge-density)), the **Field & Colormap** section becomes active: pick which **Field** to project onto the plane (any loaded field, including derived fields and loaded WAVECAR bands; **No Field** shows a plain plane), choose a **Colormap** (Heat Map, Batlow, Hawaii, Managua, Viridis, Plasma, Spectral R, Jet — the same eight as everywhere else), set the colour **Range** with the dual-handle slider, switch on **Log Scale**, or click **Auto Range** to fit the range to the field. A floating/dockable colour bar with an editable legend belongs to the selected plane and is included in image exports.

**Resolution** sets how finely the plane samples the field: the number of sample points along the plane's two in-plane axes, **u** and **v**, from 1 to 1024 each. By default the longer side gets 256 points and the shorter one fewer, in proportion, and the boxes show the numbers in use. A typed value is applied on <kbd>Enter</kbd> or when the box is left, and is kept with the plane; a box left empty follows the default again. A finer grid brings out detail of a finely gridded field, at the cost of a slower redraw whenever the plane or its colouring changes; a coarser one shows less detail.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd> — open the Crystal Planes window.
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> L</kbd> — toggle **Show Planes** (the master switch in the Features window) without opening it at all.
- Nothing inside the window has its own shortcut.

## How to use it

1. Load a structure (and optionally a field dataset).
2. Open the Crystal Planes window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd>) and click **Add Plane**.
3. Define the plane by Miller indices, Cartesian parameters, or by selecting atoms and clicking **Create from selection**.
4. Choose an **Atom Filter** side to cut the structure open, or pick a **Field** to draw a cross-section; mark anything that should stay visible with the immunity toggles in the Structure window. Click **Along normal** to look at the plane face on.
5. Add further planes as needed; untick a row to switch a plane off temporarily, **×** to remove it.

<img src="crystal_planes_panel.png" alt="The Crystal Planes window with a (1 1 0) plane of the silicon CHGCAR: Add Plane, the planes table, Create from selection and Calculate from selection; Plane Parameters with Show Plane, View: Along normal and Opposite normal, the Cartesian parameters with the d slider and the Miller indices 1 1 0; the Atom Filter set to None; and Field & Colormap with Field Charge Density, Colormap Viridis, Resolution u 256 and v 241, the Range 2.40e-3 – 0.93, Log Scale, Auto Range and the colour bar" width="380">

## Walkthrough: a charge-density cross-section through silicon

This uses the same model silicon `CHGCAR` as the [Charge Density walkthrough](#fields/charge-density). Any structure works for steps 1, 2, 5 and 6; steps 3 and 4 need a loaded field.

Sample file: <a href="samples/Si_model_CHGCAR" download>Si_model_CHGCAR</a>.

1. Load the `CHGCAR` (as in step 1 of the [Charge Density walkthrough](#fields/charge-density)) and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd>: the Crystal Planes window is added to the main dock and opened. In the Features window, switch **Show Volumetric Field** off ① so the isosurface does not hide the plane — the field stays loaded and can still be drawn on a plane; only the Volumetric Field window greys out. Then click **Add Plane** ② in the Crystal Planes window. A (1 1 1) row appears in the table and its parameters open below: (HKL) holds the Miller indices, (XYZ | D) the plane's unit normal (0.58 0.58 0.58) and its distance from the origin, d = 3.14 Å.

   <img src="wt_planes_1.png" alt="The Features window with Show Volumetric Field switched off (marked 1) and the Crystal Planes window with Add Plane (marked 2) and the new (1 1 1) row in the table, d=3.14" width="396">

2. Under **Miller indices**, change **l** ③ from 1 to `0` and press <kbd>Enter</kbd>. The **Cartesian parameters** above follow: the normal becomes 0.7071 0.7071 0 (the [1 1 0] direction, normalised) and **d** 3.8403 Å, which is *a*/√2 for *a* = 5.431 Å, because a (1 1 0) plane cuts the *a* and *b* axes one lattice parameter from the origin.

   <img src="wt_planes_2.png" alt="Plane Parameters: Cartesian parameters 0.7071, 0.7071, 0.0000 and d 3.8403 with the slider between its bounds 0 and 7.6805, and the Miller indices 1 1 0 with the l field marked 3" width="382">

   In the scene, the grey (1 1 0) plane runs diagonally through the cell and contains whole zig-zag chains of Si–Si bonds.

   <img src="wt_planes_3.png" alt="A grey (1 1 0) plane through the silicon cell, containing zig-zag chains of bonds" width="647">

3. In **Field & Colormap**, set **Field** ④ to **Charge Density** and **Colormap** ⑤ to **Viridis**. The **Range** jumps to the field's minimum and maximum, 2.40e-3 – 0.93 (electrons per Å³), and a colour bar with the same range appears below **Log Scale** and **Auto Range**. The **Resolution** boxes show the default sampling of this plane, u 256 and v 241 points.

   <img src="wt_planes_4.png" alt="The Field and Colormap section with Field set to Charge Density (marked 4), Colormap set to Viridis (marked 5), Resolution u 256 and v 241, the range 2.40e-3 to 0.93, Log Scale (marked 6), Auto Range and the colour bar from 0.002402 to 0.9302" width="370">

   The plane now shows the density in the cut: bright around the atoms and along the bonds of the chains that lie in the plane, dark in the open space between the chains. Covalent bonds pile up charge between neighbouring atoms, so the bright bands follow the Si–Si bonds.

   <img src="wt_planes_5.png" alt="The (1 1 0) plane coloured by charge density on a linear scale, with bright bands along the zig-zag bonds and dark areas between them" width="647">

4. Tick **Log Scale** ⑥. The colour now follows the logarithm of the density, so each power of ten gets the same share of the colour bar, and the region between the chains, a uniform dark purple on the linear scale, shows how the density falls off away from the bonds. The two **Range** handles narrow the range; **Auto Range** fits it to the field again with some margin, rounded to readable limits (here, on the log scale, 1.00e-3 – 2).

   <img src="wt_planes_6.png" alt="The same plane on a logarithmic colour scale: smooth bands from yellow along the bonds to dark purple midway between the chains" width="647">

5. Under **Atom Filter**, set **Filter/hide atoms** ⑦ to **Along Normal**. The atoms on the side the normal points to (away from the origin), which in this view stand in front of the plane, disappear together with their bonds. The filter keeps or hides each atom according to the side its centre lies on. The atoms of the zig-zag chain sit exactly in the plane; they count as kept and are drawn whole.

   <img src="wt_planes_7.png" alt="Plane Parameters with d = 3.8403 and the Miller indices 1 1 0, and under Atom Filter the Filter/hide atoms dropdown set to Along Normal (marked 7)" width="382">

   The atoms behind the plane and the bonded chain in it remain:

   <img src="wt_planes_8.png" alt="The coloured (1 1 0) plane with the atoms on the normal side hidden and the bonded chain in the plane kept whole" width="647">

6. Under **Plane Parameters**, click **Along normal** ⑧. The camera turns to look straight down the normal of the plane, [1 1 0], which now points at the viewer; the zoom stays. The plane is seen face on, as a rectangle *a* = 5.43 Å wide and *a*√2 = 7.68 Å tall. The zig-zag chain of Si–Si bonds that lies in the plane runs down its left edge, the bright bands of charge follow the chain, and the dark valleys lie midway between it and the next chain, at the right edge. **Opposite normal** looks at the plane from the other side, where the atoms behind it stand in front.

   <img src="wt_planes_9.png" alt="Plane Parameters with Show Plane on and the View row, its Along normal button marked 8 and Opposite normal beside it" width="382">

   <img src="wt_planes_10.png" alt="The (1 1 0) plane seen face on along its normal: a tall rectangle coloured by the charge density on a log scale, with the zig-zag chain of bonded Si atoms along its left edge, bright bands following the chain and dark purple valleys towards the right" width="554">

## Try it — look inside a perovskite

1. Load SrTiO₃ (or any perovskite) and add a plane with Miller indices (0 0 1).
2. Set **Filter/hide atoms** to **Along Normal** and slide **d** until half the cell is cut away — the TiO₆ octahedra behind the cut become visible.
3. Switch on polyhedra (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>) and mark the Ti polyhedra category **Keep visible across cut planes** to keep whole octahedra while the rest stays cut.
