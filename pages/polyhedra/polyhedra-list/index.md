# Polyhedra: The Polyhedra List

Once polyhedra are enabled, the Structure window's **Poly** tab styles and manages them the same way the Atoms and Bonds tabs do for atoms and bonds: for a whole centre element at once, by category, or one polyhedron at a time. (The statistics and inspector windows are opened from the Polyhedra dock window instead — see [Polyhedra Analysis](#analysis/polyhedra-analysis).)

## Element rows

Polyhedra are automatically grouped into categories by composition — a centred polyhedron might be grouped as `CuO6`, an uncentred cage as something like `B6 cage · CN 6` (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra) for how both are found). The tab lists the categories under one row per centre element — **Ca**, **Ti**, **Fe** and so on — and one **Cages** row that holds every cage category. Each element row has:

- A switch that shows or hides all of its categories.
- A colour dot, a pie of its polyhedra's colours, that opens an editor beneath the row: fill colour and **Alpha**, an **Edge** colour and **Edge alpha**, **Reset** and **Apply**. A colour or alpha set here applies to every category of the element at once.
- The element symbol (or **Cages**) and **▶**: a click on either opens or closes the categories beneath it. An element with a single category starts open.
- The count, e.g. *81 polyhedra, 4 types*.

What is set on an element row belongs to the element, not only to the categories on screen: it holds on every frame of a trajectory, relaxation or MD run, also for categories that first turn up on a later frame. In the synthetic test trajectory of the picture below, with **Ca** switched off on the first frame, the `CaO11` polyhedron that turns up on frame 90 is hidden too.

A category's own switch, colour or alpha overrides its element's. To show one category of a hidden element, switch that category on; to hide one category of a shown element, switch it off. The element's switch then reads half-way, neither on nor off; a click on it shows all of its categories again, and a second click hides them all. In the same way a colour given to one category wins over its element's colour, until the element's colour is set again. The element's **Reset** clears its own style and those of all its categories, on the whole trajectory; individual polyhedra keep theirs. **Apply** closes the editor.

<img src="poly_tab.png" alt="The Structure window's Poly tab for the last frame of a synthetic MD-like CaTiO3 trajectory (Ca72Ti72O216, 360 atoms): the Ca row (81 polyhedra, 4 types) opened, its switch half-way, with the categories CaO10 7 (4.4%), CaO9 59 (37.3%) and CaO8 11 (7.0%) switched off and CaO7 4 (2.5%) switched on; below it the closed Ti row (77 polyhedra, 1 type)" width="334">

In the picture, the last frame of a synthetic MD-like CaTiO₃ test trajectory (`CaTiO3_tilts_md_like.xyz`, made by `examples/md_like/make_md_like.py` in the CrysViz repository): with thermal noise on the atoms, the Ca polyhedra of this frame have 7 to 10 O corners, so **Ca** holds four categories. **Ca** was switched off and `CaO7` on, which leaves only the most under-coordinated Ca sites on screen, next to the `TiO6` octahedra. On other frames of the same run `CaO6` and `CaO11` turn up as well, and they stay hidden with **Ca**.

## Categories

Each category row has:

- A switch for the whole category.
- A colour dot that opens a colour editor: fill colour and **Alpha**, an **Edge** colour and **Edge alpha**, plus **Reset** and **Apply**. While a ray or path tracer renders the scene, the editor also holds a **Material (ray/path tracing)** block for the category (see [Rendering Quality](#visual/rendering-quality)). A category's style applies to every frame of a trajectory, relaxation or MD run, and **Apply** closes the editor. **Reset** removes the category's style (on the whole trajectory) and the individual styles of its polyhedra on this frame; a press-and-hold offers **Reset Trajectory**, which also clears the individual styles on every other frame.
- A count and percentage of the total.
- A **Keep visible across cut planes** toggle, which marks every atom involved in that category (centres and corners alike) as immune to any active [atom filter](#visual/crystal-planes).

With **Complete Polyhedra** on (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)), switching a category or an element off also removes the corner atoms its polyhedra had added outside the cell, and switching it on brings them back.

## Individual polyhedra

Expanding a category (click its name or **▶**) lists one row per polyhedron, such as `FeO4 #3`, each with its own colour/alpha editor (**Edit**) and click-to-highlight in the 3D view — handy for spot-checking or specially marking a single, particular polyhedron rather than a whole category. Unlike the element and category styles, an individual style belongs to one frame: in its editor a click on **Apply** closes it and a press-and-hold copies the colour and alpha to every frame of the trajectory, and **Reset** acts on this frame, or on the whole trajectory with a press-and-hold. An individual style wins over its category's and its element's.

Double-clicking a polyhedron in the scene selects it: it glows, and its row here opens, together with its element row and category. A second double-click on the same polyhedron deselects it. <kbd>Shift</kbd>+double-click adds another polyhedron to the selection and <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+double-click adds or removes one, so a set of polyhedra can be picked by hand and recoloured or saved together from the selection bar at the top of the Structure window (see [Selecting Atoms](#measurement/selecting-atoms)). The double-click picks what is in front: an opaque polyhedron (**Alpha** 1.00) hides everything behind its faces, its centre atom included, and is picked itself; at a lower alpha the atoms and bonds behind a face are picked instead, and the polyhedron only where nothing else is under the pointer.

While the Polyhedra window's **Colour by** is set to a property, the polyhedra show that property's colours instead, the others grey, with edges as its **Edges** setting says (see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)). The alpha and the switches set here still apply, and so do the colours of the polyhedra without a value once **Grey the rest** is off; with **Colour by** **Style** the colours set here come back in full.

**Link colors of periodic copies** (shared with the Atoms and Bonds tabs) controls whether periodic-image copies of the same physical polyhedron are edited together as one linked row (default) or individually.

At the bottom, **Reset Colors** resets every polyhedra colour customisation — of the element rows and the categories on the whole trajectory, of individual polyhedra on this frame (press and hold for every frame) — to the defaults. Alpha, edge alpha and the switches are left as they are.

## How to use it

1. Open the Structure window and switch to the **Poly** tab (<kbd>Space <span class="key-sep">+</span> P</kbd> — opens the formula box on this exact tab in one keystroke).
2. Open an element row with **▶** to see its categories, and expand a category to edit an individual polyhedron.
3. Use an element row's switch and colour dot to show, hide or recolour all of its categories at once, and a category's own switch and colour dot to set that category apart.

> **Note:** While polyhedra are not enabled, this tab says *Polyhedra are not enabled.* and shows an **Enable polyhedra** button instead of a list.

## Walkthrough: the tetrahedra and octahedra of magnetite

Magnetite, Fe₃O₄, is an inverse spinel: in its cubic cell 8 Fe atoms sit in tetrahedra of O atoms and 16 in octahedra. Both kinds have Fe at the centre, so the Poly tab lists them as two categories of one **Fe** row: one click styles all Fe polyhedra, and each category can still be set apart.

Sample file: <a href="samples/Fe3O4_magnetite.vasp" download>Fe3O4_magnetite.vasp</a> (the cubic spinel structure, space group *Fd*3̄*m*, with *a* = 8.396 Å and the O position parameter u = 0.2549 in origin choice 2, values typical of magnetite at room temperature; Fe–O is 1.89 Å in the tetrahedra and 2.06 Å in the octahedra).

1. Load the file and, in the **Features** window, switch **Show Polyhedra** on ①. With 56 atoms, **Auto** runs the Advanced search (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)), and the polyhedra are drawn in the colour of their centre atom, the olive of Fe.

   <img src="wt_polylist_1.png" alt="The Features window with the Show Polyhedra switch turned on and marked 1, the buttons Fast, Auto (highlighted) and Advanced at the end of its line" width="378">

2. Click the formula box ② at the bottom right of the scene, here *Fe₂₄O₃₂ (56 Atoms)*, to open the Structure window, then click its **Poly** tab ③. It holds a single element row, **Fe**, with *39 polyhedra, 2 types*. Click its **▶** ④ to open it: `FeO6`, *31 (79.5%)*, and `FeO4`, *8 (20.5%)*. The cell holds 16 octahedral Fe atoms, but those on the faces and edges of the cell are drawn at each of their periodic images, and each image has its octahedron; the 8 tetrahedral Fe atoms all lie inside the cell.

   <img src="wt_polylist_2.png" alt="The Structure window opened from the formula box (marked 2) on its Poly tab (marked 3); the Fe row reads 39 polyhedra, 2 types, and its caret (marked 4) has opened the categories FeO6, 31 (79.5%), and FeO4, 8 (20.5%)" width="344">

3. Click the colour dot ⑤ of **Fe**. The editor opens under the row. Type `#3B82F6` into **HEX** ⑥ and press <kbd>Enter</kbd>: all 39 polyhedra turn blue at once, octahedra and tetrahedra alike. **Alpha** is 0.50 by default, which is why the Fe atoms inside stay visible. Click **Apply** ⑦, below the edge colour, to close the editor.

   <img src="wt_polylist_3.png" alt="The Fe element row's colour editor with HEX set to #3B82F6 (marked 6) under the Fe colour dot (marked 5), and Apply (marked 7); all Fe polyhedra in the scene are blue" width="910">

4. Now set the tetrahedra apart. Click the colour dot ⑧ of `FeO4`, type `#F59E0B` into its **HEX** ⑨, press <kbd>Enter</kbd> and click **Apply**. The category's colour overrides its element's: the tetrahedra turn amber, while the octahedra stay blue, and the pie of the **Fe** dot shows both colours.

   <img src="wt_polylist_4.png" alt="The FeO4 category's colour editor with HEX set to #F59E0B (marked 9) under the FeO4 colour dot (marked 8); in the scene the FeO4 tetrahedra are amber between the blue octahedra" width="910">

5. Switch off `FeO6` ⑩. The octahedra disappear and the eight tetrahedra are left; the switch of **Fe** now reads half-way, as one of its categories differs from it.

   <img src="wt_polylist_5.png" alt="The Poly tab with the FeO6 switch turned off (marked 10) and the Fe switch half-way; the scene shows only the eight amber FeO4 tetrahedra" width="910">

A click on the **Fe** switch now shows all Fe polyhedra again, and **Reset** in the **Fe** editor returns both categories to their default colour. To restyle a single polyhedron instead, expand its category with **▶** and use that polyhedron's row.
