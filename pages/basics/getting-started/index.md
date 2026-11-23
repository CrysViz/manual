# Basics: Getting Started

This five-minute tour goes from an empty browser tab to a finished figure and a share link. Open [crysviz.org](https://crysviz.org) (or a self-hosted copy) and follow along; every step links to the page with the full details. The screenshots below were taken with a POSCAR file of the carbon nitride C₃N₄, <a href="samples/C3N4.vasp" download>C3N4.vasp</a> (the oP28-C3N4 structure, C₁₂N₁₆ in the cell, that CrysViz also opens with); any structure works the same way.

The orange outlines in the pictures show where to click, and their numbers match the numbered steps.

## 1. Load a structure

CrysViz opens with an example structure already loaded, so exploring can start right away. To load another structure:

1. Click **📁 Upload** ① in the [Files window](#loading-structures/files-window) at the top left and choose a file — a `POSCAR`, `CIF`, `OUTCAR`, Quantum ESPRESSO output, … Or simply drag the file onto the 3D view.
2. The file appears as a new row ② in the Files window — here below *oP28-C3N4*, the example CrysViz opened with — and is drawn in the scene. The highlighted row is the structure on screen; click another row to switch. **Traj.** counts the frames in the file: 1 for a single structure, more for a relaxation or MD run, which can then be played back.

<img src="gs_1_load.png" alt="The Files window: the Upload button marked 1, and the new C3N4.vasp row marked 2 below the oP28-C3N4 row" width="394">

Nothing is uploaded anywhere: the file is read in the browser, and its format is recognised from its contents. No file at hand? Click **Paste Text** and paste an Alexandria ID (`agm…`) or an OPTIMADE structure URL (see [Online Databases](#loading-structures/online-databases)).

## 2. Look around

**Drag** to rotate, **right-drag** to pan and **scroll** to zoom (or use one and two fingers on a touch screen). To look along a crystal axis:

1. Click **c** ① in the View toolbar at the top left of the scene. The view turns to look straight down the *c* axis, so atoms stacked along *c* hide each other and the scene shows the *a*–*b* face of the cell. For C₃N₄ it is a rectangle, *a* = 7.86 Å across and *b* = 9.12 Å up, while *c* = 2.42 Å is short (the **Parameters** section of the Files window lists these values). In this projection the brown C and pale blue N atoms form six-membered rings and large twelve-membered rings, open channels that run through the crystal along *c*. **a** and **b** work the same way.
2. Click the cube ② to go back to the default view.

<img src="gs_2_view_c.png" alt="The View toolbar with c marked 1 and the cube (reset view) marked 2, and the C₃N₄ cell seen straight down the c axis: a rectangle with six- and twelve-membered rings of C and N atoms" width="560">

Keyboard: <kbd>Shift <span class="key-sep">+</span> A</kbd> / <kbd>B</kbd> / <kbd>C</kbd> look along *a*, *b* or *c*, and <kbd>Shift <span class="key-sep">+</span> R</kbd> resets the view. The **Features** window switches atoms, bonds, polyhedra and more on and off; the **Visual** window sets atom and bond sizes (see [Display Settings](#visual/display-settings)).

## 3. Style it

1. Click the formula box ① at the bottom right of the scene — here *C₁₂N₁₆ (28 Atoms)*. It opens the **Structure** window.
2. Click the colour dot ② of an element, here N. Its colour editor opens: pick a colour in the colour field, or type an RGB or HEX value (here `#2060E0`, a strong blue). **Alpha** (transparency) and **Size** are just below. Every N atom changes straight away, because the dot styles the whole element. A striking colour shows where an element sits in the structure: here every bond turns half brown, half blue, so each bond joins a C atom to an N atom and C and N alternate round every ring (the **Bonds** tab lists 50 C–N bonds, no C–C or N–N).
3. Click **Apply** ③ to close the editor. **Reset** restores the default colour, alpha and size.

<img src="gs_3_colour.png" alt="The Structure window opened from the formula box (marked 1), the N colour dot (marked 2) with its colour editor set to blue, and Apply (marked 3); every N atom in the scene is blue" width="600">

To style a single atom instead, expand the element with **▶** and use that atom's row. The **Bonds** tab sets which distances count as bonds. See [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling).

## 4. Measure something

1. Click the distance tool ① in the Measure toolbar at the top right of the scene (or press <kbd>Space <span class="key-sep">+</span> D</kbd>). The button stays highlighted while the tool is on.

   <img src="gs_4_tool.png" alt="The Measure toolbar with the distance tool marked 1" width="244">

2. Click a first atom ②, then a second atom ③. A dashed line joins them, with the distance on a label. Here ② is atom 24, an N atom at fractional position (0.800, 0.254, 0), and ③ its periodic copy one cell length along *c*, at (0.800, 0.254, 1); the **Parameters** section of the Files window lists all positions. The label reads 2.416 Å, exactly the lattice parameter *c*, because ③ is the same atom shifted by one cell edge. No atom sits between them and no bond runs along *c* (2.416 Å is far longer than the 1.70 Å N–N bond cut-off in the **Bonds** tab), so nothing hides the line.

   <img src="gs_4_measure.png" alt="An N atom marked 2 and its periodic copy along c marked 3, joined by a dashed measurement line labelled 2.416 Å, with no bond between them" width="433">

3. Click the distance tool again to stop measuring. The measurement stays in the scene: hover over its label and click **×** to remove it, or click the bin icon in the Measure toolbar to remove all measurements.

The angle tool, next to the distance tool (<kbd>Space <span class="key-sep">+</span> G</kbd>), works the same way with three atoms; the second atom clicked is the vertex. See [Distances & Angles](#measurement/distances-angles).

## 5. Analyse

The main dock starts with the essential windows only; the search adds any other window when it is needed. For example, to find the space group:

1. Click the search field at the top of the left panel (or press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> / <kbd>⌘ <span class="key-sep">+</span> F</kbd>) and type *symmetry* ①.
2. Choose the **Symmetry** panel ② — click it or press <kbd>Enter</kbd>. *Not in sidebar · ↵ adds it* means the window is added to the main dock and opened.

   <img src="gs_5_search.png" alt="The search with symmetry typed (marked 1) and the Symmetry panel as the first result (marked 2), labelled Not in sidebar, adds it" width="560">

3. In the Symmetry window, click **Get Symmetry Info** ③. The space group appears below it — *Pnnm*, number 58, for C₃N₄ — with its Hall symbol and protostructure label. *Pnnm* is orthorhombic: the three cell edges are at right angles but all of different length (*a* = 7.86, *b* = 9.12, *c* = 2.42 Å). After *P* (primitive cell), the letters give the symmetry plane perpendicular to *a*, *b* and *c* in turn: *n* is a glide plane (a reflection followed by a diagonal shift of half a cell), *m* a mirror. The protostructure label *A3B4_oP28_58_3g_4g* says that the 28 atoms sit on 3 C and 4 N sites of Wyckoff type *g*, which lie on the mirror planes *z* = 0 and ½ ([Wyckoff Mode](#symmetry/wyckoff-mode)). **Tolerance (Å)** sets how far atoms may sit from ideal positions and still count as symmetric; raise it for slightly distorted structures.

   <img src="gs_5_symmetry.png" alt="The Symmetry window with Get Symmetry Info marked 3 and the result: Pnnm, Hall -P 2 2n, number 58, and the protostructure label A3B4_oP28_58_3g_4g:C-N" width="392">

Every window can also be browsed with **＋ Add panels** under the search field ([Adding Panels & Functionalities](#basics/adding-panels), [Functionality Search](#basics/functionality-search), [Symmetry Refinement](#symmetry/symmetry-refinement)). If the file is a relaxation or MD run, the **Trajectory** window plays it back ([Trajectory Player](#trajectories/trajectory-player)). To relax the structure directly in CrysViz, search for *Atomistic*, keep the **NEP** potential and click **Relax** ([Relaxation & Molecular Dynamics](#backend/relaxation-md)).

## 6. Export and share

1. Click **Download ▾** ① in the Files window.
2. Choose **Image…** ② for a picture of the view. (**CrysViz** saves the whole session — every frame, the styling, the camera — to open again later; the other entries save the structure as a file.)

   <img src="gs_6_download_menu.png" alt="The Files window with Download marked 1, its menu open with Image… marked 2, and Share marked 4" width="394">

3. In the **Download image** dialog, pick **PNG (bitmap)** or **SVG (vector, editable)**, set the size, and click **Save** ③ — or **Choose region…** to drag a crop area over the scene first.

   <img src="gs_6_image_dialog.png" alt="The Download image dialog with Format, Width, Height, Aspect ratio, Margin and Transparent background, and Save marked 3" width="420">

4. To share the view, click **Share** ④ next to Download. It creates a link, and a QR code, that opens this view on another device (the current frame; trajectories and fields need a `.crysviz` file).

See [Export & Share Links](#sharing-export/export-share).

## Where next

- Press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) to [search](#basics/functionality-search) for any window, button or setting.
- Press <kbd>Shift <span class="key-sep">+</span> H</kbd> for the list of [keyboard shortcuts](#basics/keyboard-shortcuts).
- Learn how to rearrange the windows in [Windows, Docking & Layout](#basics/panels-layout).
- If something doesn't behave as expected, see [Troubleshooting & FAQ](#basics/troubleshooting).
