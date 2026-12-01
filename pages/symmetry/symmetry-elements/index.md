# Symmetry Analysis: Symmetry Elements

The Symmetry window's **Symmetry elements** card draws the symmetry elements of the structure's space group in the unit cell: mirror and glide planes, rotation and screw axes, inversion centres and rotoinversion points, each with the graphical symbol of the *International Tables for Crystallography*, Vol. A. The drawing starts with one element for each part of the full Hermann–Mauguin symbol, so the symbol can be read off the picture. One click then shows everything along a symmetry direction, and looking down that direction turns the 3D scene into the space-group diagram of the Tables.

The elements come from the same Moyo analysis as the rest of the window (see [Symmetry Refinement](#symmetry/symmetry-refinement)), at the window's **Tolerance (Å)**.

## Showing the elements

Click **Show Symmetry Elements**. It runs the analysis at the window's tolerance (**Get Symmetry Info** is not needed first, and its result block is filled in as well) and draws the elements. While they are shown, the button reads **Hide Symmetry Elements** in the theme's accent colour. A line under the controls names what is drawn, for example *Pm-3m (221), conventional cell, tolerance 0.01 Å.*

- **Plane opacity** (0–1, default 0.16) sets how strongly the mirror and glide planes are filled; their outlines stay as they are.
- **Legend in images and videos** puts a key of the symbols drawn on the scene (see *Legend in images and videos* below).

Below come the view buttons and the symbol, the key (**Graphical symbols of symmetry elements**) and the list of single elements (**Pick single elements**), all described below. In the default colours, mirror planes are teal, glide planes green, rotation and screw axes magenta, and inversion centres and rotoinversion points amber.

<img src="symel_card.png" alt="The Symmetry elements card for Cu₃Au, Pm-3m: Hide Symmetry Elements, the Plane opacity slider, Legend in images and videos ticked, the line Pm-3m (221), conventional cell, tolerance 0.01 Å, the buttons Representatives, Everything and Checked, the symbol P 4/m -3 2/m as three parts with the directions [001], [111] and [1-10], and the open key with ticked symbols m, g, 4, 3, 3₁, 3₂, 2, 2₁, -1, -3 and -4, each with its glyph, name and count" width="362">

## Which cell the elements are drawn in

The glide letters and the symmetry directions of the Tables refer to the **conventional cell**, so the elements are drawn in it.

- A structure that already is a conventional cell of its group is drawn in straight away. If it is a conventional cell but not Moyo's symmetrised standard cell (atoms a little off their sites, the cell turned, *a* and *b* swapped), the card says *Drawn in this cell, a conventional cell of …* and offers **Make the conventional cell**, which adds the symmetrised standard cell as a new structure.
- Any other cell (a supercell, a primitive cell of a centred lattice, a cell in rhombohedral axes, the conventional cell with its axes in another order or its origin elsewhere) brings up the question *Draw the symmetry elements in which cell?*, which says what the cell is, for example *a 2×1×1 supercell of the conventional cell*. The answer is remembered for that structure for the session (**Cancel** is not):
  - **Draw in this cell** draws the elements in the cell on screen, with no new structure; a supercell gets every copy of each element in it. Directions and positions in the card are then in that cell's axes, and a note says in which axes the glide letters are read. A cell whose lattice cannot hold all of the crystal's symmetry, such as a 2×1×1 supercell of a tetragonal crystal, gets the note *This cell has less symmetry than the crystal: only 8 of the 16 rotations of P4₂/mnm fit its lattice, so the 4₂ of [001], … cannot be drawn in it.*, the parts of the symbol it lacks are marked, and a **Make the conventional cell** button draws them all after all.
  - **Make the conventional cell (new row)** symmetrises the structure, as **Conv. Cell** does, adds it as a new `sym_conv_<name>` row and draws the elements in it.
  - **Cancel** draws nothing.

<img src="symel_dialog.png" alt="The question Draw the symmetry elements in which cell? for a primitive cell of rock salt: This structure is a primitive cell of the centred lattice, with the choices Draw in this cell, Make the conventional cell (new row) and Cancel" width="478">

A relaxed or rounded structure (atoms a little off their sites, coordinates given to four decimals) is drawn with the exact elements of its symmetrised structure, and the card says so: *Slightly off its exact symmetry (relaxed or rounded): the elements are drawn for the symmetrised structure, within the tolerance 0.01 Å.* Hovering the note gives how far off it is. With the Wyckoff editor on, the row that **Make the conventional cell** adds is locked too, at the same tolerance (see [Wyckoff Mode](#symmetry/wyckoff-mode)).

## What is drawn: Representatives, a direction, Everything, Checked

A cell holds far more elements than can be read at once (a cubic cell, hundreds), so the card offers four views. Three are the buttons **Representatives**, **Everything** and **Checked**; the fourth is a click on a part of the symbol.

### Representatives

Showing the elements starts with **Representatives**: one element for each part of the space group's *full* Hermann–Mauguin symbol, the copy nearest the cell centre. The full symbol writes, for each symmetry direction of the crystal system, the axis along it and the plane normal to it. Pm-3m in full is P 4/m -3 2/m, so the representatives of a cubic perovskite or of Cu₃Au are a fourfold axis along [001] with the mirror normal to it, the `-3` point at the cell centre with its threefold axis along [111], and a twofold axis along [1-10] with the mirror normal to it, all through the middle of the cell.

The card shows the symbol part by part, each with its direction, after the lattice letter (its tooltip names the lattice). A part's tooltip lists what it names, for example *4₂/m: 4₂ ∥ [001], m ⊥ [001].* The symmetry directions are those of the International Tables (Vol. A, Table 2.1.3.1):

| Crystal system | Directions of the symbol's parts |
| --- | --- |
| Monoclinic | [100] [010] [001] (P2₁/c is P 1 2₁/c 1; a `1` means nothing along that direction) |
| Orthorhombic | [100] [010] [001] |
| Tetragonal | [001] [100] [1-10] |
| Trigonal, hexagonal | [001] [100] [1-10] (an R group in hexagonal axes has the first two) |
| Cubic | [001] [111] [1-10] |

P-1 draws its inversion centre nearest the middle of the cell; P1 has nothing to draw, and the card says *nothing to draw — no symmetry element besides the identity and the lattice translations.*

The picture shows the representatives of Cu₃Au (sample file <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>) with the atoms drawn small (**Atom Size** in the Visual window), the bonds off and **Legend in images and videos** ticked.

<img src="symel_cubic.png" alt="The representatives of Pm-3m in the Cu₃Au cell, atoms drawn small: a fourfold axis along c with square symbols at the top and bottom faces and the horizontal mirror through the centre, the threefold axis along the body diagonal with triangles at the corners and the -3 symbol at the centre, a twofold axis along [1-10] with lens symbols and the vertical diagonal mirror; on the right the legend Symmetry elements, Pm-3m listing m, 4, 3, 2 and -3" width="814">

### Along a direction, and View down

Click a part of the symbol to draw everything along its direction instead: the axes along it and the planes that contain it, every copy in the cell. The planes normal to it, the axes across it and the inversion centres are left out, and the card says how many, for example *Not drawn here: 2 planes and 16 axes across it, and the inversion centres.* Hovering a part previews exactly what clicking it would draw, lit over the current picture with the rest faded (not on the part already pressed). Clicking the pressed part again, or **Representatives**, goes back.

**View down** followed by the direction (e.g. **View down [001]**) turns the camera to look straight down that direction, keeping the zoom, with the Cartesian *z* axis upright on screen (or *y*, when looking down *z* or close to it). Looking down, the axes are seen as their symbols and the planes as lines in the Tables' styles: the picture is the space-group diagram of the International Tables (see the walkthrough below).

### Everything

**Everything** draws every element in the cell. An element on a face or an edge of the cell is drawn on every face and edge it meets (an axis on a cell edge appears on all four parallel edges). In a busy cell, where a family has more than 60 elements (as in most cubic groups and in some others), Everything starts without the screw axes and the `-4` points, except those the full symbol names (P6₃/mmc keeps its 6₃, Fd-3m its 4₁), and the card says so, for Pm-3m *Every element in the cell, but a busy cell starts without its 3₁, 3₂, 2₁, -4: tick them in the key.* One tick in the key brings them back. The Representatives and direction views always draw them.

### Checked

**Checked** draws only the elements checked in **Pick single elements** (below), every copy in the cell; it is greyed out until something is checked and then shows the number, e.g. **Checked (2)**. In the Representatives and direction views, checked elements are drawn as well, so checking also adds to those pictures.

## Reading the symbols

The symbols are those of the International Tables (Vol. A, 2.1.2), set in 3D. An axis carries its symbol where it leaves the cell, facing along the axis. A plane's outline is styled edge by edge: each edge is drawn as the Tables draw the plane seen edge-on with that edge across the view, so looking down a cell axis gives the lines of the Tables' diagram for that projection.

| Element | Symbol in CrysViz |
| --- | --- |
| Mirror plane `m` | translucent plane with a solid outline |
| Glide plane `a`, `b`, `c` | translucent plane in the glide colour with its letter by its lowest edge; outline dashed where the glide runs along the edge, dotted where it runs along the line of sight |
| Diagonal glide plane `n` | outline dash-dot (the glide has a part along the edge and a part along the line of sight) |
| "Diamond" glide plane `d` | outline dash-dot with arrows, pointing the way whose part along the line of sight is positive (both ways where the cell leaves the sense open) |
| Double glide plane `e` | outline dash-dot-dot; its tooltip gives both glides |
| General glide plane `g`, `g₁`, `g₂` | outline dashed or dotted by the parts of its glide vector |
| Rotation axis 2, 3, 4, 6 | line through the cell; a lens, triangle, square or hexagon where it leaves the cell |
| Screw axis nₘ | the same polygon with n/gcd(n, m) barbs and the digit m at its lower right: 2₁ two barbs, 3₁ and 3₂ three, 4₁ and 4₃ four, 4₂ two, 6₁ and 6₅ six, 6₂ and 6₄ three, 6₃ two |
| Inversion centre `-1` | small open circle |
| Rotoinversion `-3` | filled triangle with an open circle in it |
| Rotoinversion `-4` | open square holding a filled lens from corner to corner |
| Rotoinversion `-6` | open hexagon holding a filled triangle on alternate corners |

A screw axis nₘ turns by 360°/n and moves m/n of the lattice repeat along the axis. Its barbs sweep anticlockwise for a right-handed screw (3₁, 4₁, 6₁, 6₂) and clockwise for a left-handed one (3₂, 4₃, 6₄, 6₅), seen from either end of the axis; 2₁, 4₂ and 6₃, which have no hand, are drawn sweeping clockwise. With **View down** the digit stands upright. A `-3` point is always an inversion centre too and is listed and drawn once, as the `-3`; where a `-6` sits on the same point (a 6/m site), the point is listed and drawn as its `-6` and its `-1`.

The glide letters follow the glide vector as the Tables define it:

- `a`, `b`, `c`: half a cell edge.
- `n` and `d`: for a plane normal to a cell axis, half and a quarter of the face diagonal. For a diagonal plane such as *x*, *x*, *z*, they stand only for half and a quarter of the body diagonal, ½(**a**+**b**+**c**); the ½(**a**+**b**) glide on such a plane is a `g`, as in P4bm.
- `e`: a plane carrying two glides at once, such as ½**a** and ½**b** in Cmce.
- `g`: any other glide. In the cubic groups the planes normal to ⟨110⟩ carry the extended-symbol letters of the Tables (Vol. A, Table 4.3.2.1): `g` for (½,½,0) in P-43m, Pm-3m and Pn-3m; `g₂` for (¼,¼,½) in F-43m, Fm-3m and Fd-3m; `g₁` for (¼,¼,0) in F-43c, Fm-3c and Fd-3c. In the 3D view, the key, the legend and SVG exports the digit is set low beside the g.
- A plane carries one letter, its most specific: the (½,½,0) glide of F-43m, Fm-3m and Fd-3m lies on their mirrors (it is a lattice vector of F), so those planes read `m`.
- In hexagonal and trigonal groups the planes that contain the threefold axis are lettered as in the Tables' extended symbols, read in the C-centred orthohexagonal cell, so every plane of an equivalent set carries the same letter (P31m `a`, P3m1 `b`, R-3c `n`). In rhombohedral axes `a` and `b` are the plain ½**a** and ½**b** of that cell.

## Graphical symbols of symmetry elements

The key (the Tables' own term) lists, family by family, each symbol of the group with a tick, its glyph as drawn in the scene, a short name and how many of its elements the current view draws out of those in the cell (e.g. `1/4`). The full meaning is in the tooltip, for example *2₁ — twofold screw axis: turn 180° and move ½ along the axis*, and hovering a line picks its elements out in 3D. Unticking a symbol hides that kind in every view; a family's tick switches all its symbols at once and shows a dash while only some are on. **How to read screw axes and plane outlines**, at the end of the key, states the two rules above. The key is open the first time and stays as it is left.

## Pick single elements

**Pick single elements** (closed until opened; its title counts the planes, axes and points) lists the elements one line per symbol and direction, as the Tables name them, for example `n ⊥ [100] x = ¼ ¾` or `-1 (0, 0, 0) (0, 0, ½) …`, with each position in the cell as a small button. Each family's heading says how many positions are listed and how many are drawn.

- Hovering a line or a position picks it out in the 3D view, with the rest faded; clicking a line keeps it lit.
- A position's tooltip gives the element in full, how many copies of it the cell holds (an element on a cell face is drawn on both faces), a glide's vector and the symmetry operations it carries, e.g. *g ⊥ [1-10] at x-y=-½ (2 copies in the cell)*, *glide (1/2, 1/2, 0)*, *y,x+1,z*.
- Clicking a position checks it; the tick box at the start of a line checks all its positions. **Checked** then draws just those, for example one 4₂ axis and one mirror for a figure. A line under the intro counts them (*2 checked*), and **Clear** unchecks them all. The key's ticks still apply on top.

Checks carry over to a new tolerance where the same element is still there, and are dropped when another structure is selected.

## Legend in images and videos

**Legend in images and videos** (off until switched on, and remembered) puts a small legend on the 3D view, headed *Symmetry elements, …* with the space group, with one line per symbol drawn: glyph, symbol and a few words. It lists only what is drawn, so the key's ticks, the view and the checks change it.

- Drag it to where it should sit; drag its corner handle (shown on hover) to resize it.
- A long press opens its menu: **Transparent background**, **Reset size**, **Reset position**, **Lock** (no dragging or resizing until **Unlock**) and **Close**.
- PNG, SVG and video exports draw the legend where it sits and at its size; in an SVG it is made of editable shapes and text.

## When the structure changes

The elements belong to the structure, the tolerance and the atoms they were found for.

- A new **Tolerance (Å)** recomputes them, keeping the view (a direction view if the new symbol has that direction), the key's ticks and the checked elements, also when the new tolerance gives another group.
- Selecting another structure or changing the cell removes them, and the button reads **Show Symmetry Elements** again; a new structure starts at **Representatives**. The cell strain of the Wyckoff editor, which keeps the symmetry, is followed.
- When atoms are moved, deleted, added, hidden or shown while the cell stays the same (in Modify Structure, in Hide mode, on a trajectory frame with the same cell, during an MD run or a relaxation), the elements are hidden, in the view, the legend and every export, and the card says *The atoms changed since the symmetry was found, so the symmetry elements are hidden.* with a **Recompute** button, which runs the analysis again for the atoms as they are and keeps the ticks and checks where it can. Nothing is recomputed by itself. If the atoms come back exactly to where they were (an undo, or a trajectory back on the analysed frame), the elements are drawn again without a click. Edits in the Wyckoff editor keep the symmetry and are followed.

The SVG export draws the elements as vector shapes; the ray and path tracers leave them out.

## How to use it

1. Load a structure and open the Symmetry window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>).
2. Click **Show Symmetry Elements**; if the structure is not a conventional cell, choose **Draw in this cell** or **Make the conventional cell (new row)**.
3. Read the representatives against the full symbol. Click a part of the symbol for everything along its direction, and **View down** for the Tables' diagram.
4. Untick kinds in **Graphical symbols of symmetry elements**, check single elements and use **Checked** for a figure, and tick **Legend in images and videos** before exporting.
5. Click **Hide Symmetry Elements** to remove them.

## Walkthrough: read the space-group diagram of rutile

Rutile TiO₂ (*P*4₂/*mnm*, No. 136) has, in a cell of six atoms, mirror planes, *n* and *g* glide planes, a 4₂ screw axis, twofold rotation and 2₁ screw axes, inversion centres and `-4` points. The sample file is the conventional cell with Ti at the origin.

Sample file: <a href="samples/TiO2_rutile.vasp" download>TiO2_rutile.vasp</a>.

In the pictures the atoms are drawn small (**Atom Size** 0.07 in the Visual window) and **Show Bonds** is off in the Features window, so that no atom hides an element.

1. Load the structure, open the **Symmetry** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd>) and click **Show Symmetry Elements** ① in the **Symmetry elements** card. The cell is already the conventional cell, so nothing is asked; the button now reads **Hide Symmetry Elements**, and the card names what is drawn: *P4₂/mnm (136), conventional cell, tolerance 0.01 Å.* The view starts at **Representatives**. In full the symbol is P 4₂/m 2₁/n 2/m, and the scene holds one element for each part, each the copy nearest the cell centre: a 4₂ screw axis along [001] with the mirror normal to it at *z* = ½ (the horizontal plane), a 2₁ screw axis along [100] with an *n*-glide plane normal to it (lettered *n* at its lower edge), and a twofold axis along [1-10] through the centre with the diagonal mirror normal to it. (In the picture the key, **Graphical symbols of symmetry elements**, and **Pick single elements** are folded.)

   <img src="wt_symel_1.png" alt="The Symmetry elements card with Hide Symmetry Elements marked 1, the line P4₂/mnm (136), conventional cell, tolerance 0.01 Å, Representatives pressed and the symbol parts 4₂/m [001], 2₁/n [100] and 2/m [1-10]; beside it the rutile cell with one 4₂ axis, the horizontal mirror, a 2₁ axis with the n-glide plane normal to it, and a twofold axis along [1-10] with the vertical diagonal mirror" width="871">

2. Click the part **4₂/m** ② (its direction, [001], is written under it). Now everything along [001] is drawn, every copy in the cell: the four 4₂ axes on the cell faces (at *x*, *y* = 0, ½ and ½, 0) with the `-4` points on them at *z* = ¼ and ¾ (amber), the twofold axes on the cell edges and through the centre, and every plane that contains [001]: the diagonal mirrors, the *g* glide planes between them and the *n* glide planes at *x* = ¼, ¾ and *y* = ¼, ¾. The note says what this view leaves out: *Not drawn here: 2 planes and 16 axes across it, and the inversion centres* — the mirrors normal to [001] and the twofold and 2₁ axes lying across it.

   <img src="wt_symel_2.png" alt="The card with the part 4₂/m [001] pressed and marked 2, the note Along [001]: the axes along it and the planes that contain it, every copy in the cell, Not drawn here: 2 planes and 16 axes across it, and the inversion centres, and the button View down [001]; beside it the rutile cell with the 4₂ axes on its faces, amber -4 symbols on them, the twofold axes and the mirror and glide planes containing c" width="860">

3. Click **View down [001]** ③, and open **Graphical symbols of symmetry elements** if it is folded. The camera now looks down *c*, and the picture reads like the diagram of *P*4₂/*mnm* in the International Tables:
   - the solid lines along the two diagonals of the cell are the mirror planes normal to [1-10] and [110];
   - the dashed lines through the edge midpoints, parallel to them, are the *g* glide planes: their glide, ½(**a**+**b**) or ½(**a**−**b**), runs along the line;
   - the dash-dot lines at *x* = ¼, ¾ and *y* = ¼, ¾ are the *n* glide planes, whose glide has a part along the line and ½**c** along the line of sight;
   - the squares with two barbs and the digit 2 at (0, ½) and (½, 0) are the 4₂ axes, and the lenses at the corners and the centre the twofold axes.

   The `-4` points on the 4₂ axes lie under the 4₂ symbols in this view; hovering `-4` in the key finds them. The key's counts follow the view: the twofold axes read `5/11` (the axis on the cell edges, drawn on all four of them, and the one through the centre; the others lie across [001]), and the inversion centres `0/27`.

   <img src="wt_symel_3.png" alt="The card with View down [001] marked 3 and the open key: m mirror plane 2/5, n diagonal glide plane 4/4, g general glide plane 4/4, 4₂ fourfold screw axis 4/4, 2 twofold rotation axis 5/11, 2₁ twofold screw axis 0/20, -1 inversion centre 0/27, -4 fourfold rotoinversion 8/8; beside it the rutile cell seen down c as the space-group diagram: solid diagonal mirrors, dashed g glide lines, dash-dot n glide lines at a quarter and three quarters, 4₂ symbols at the edge midpoints and twofold lenses at the corners and the centre" width="1003">

4. For a figure with only some of the elements, fold the key and open **Pick single elements**. Click the position **½, 0** on the line **4₂ ∥ [001] x, y =** ④ and the position **½** on the line **m ⊥ [001] z =** ⑤, then **Checked (2)** ⑥. Only these two are drawn now: the 4₂ axis on both cell faces it lies on, *y* = 0 and *y* = 1, and the mirror normal to it at *z* = ½, the 4₂/m of the symbol. Turn the view as needed, tick **Legend in images and videos** for a key in the exported picture, and click **Clear** to uncheck them.

   <img src="wt_symel_4.png" alt="The card with Checked (2) pressed and marked 6, and Pick single elements open with 2 checked: the position ½ on the line m ⊥ [001] z = marked 5 and the position ½, 0 on the line 4₂ ∥ [001] x, y = marked 4; beside it the rutile cell with only the 4₂ axis on two opposite faces and the horizontal mirror at z = ½" width="937">

In short: the representatives show what each part of the full symbol stands for, a click on a part with **View down** gives the diagram of the Tables, and **Checked** keeps only what a figure needs.
