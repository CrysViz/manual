# Polyhedra: The Polyhedra List

Once polyhedra are enabled, the Structure window's **Poly** tab styles and manages them the same way the Atoms and Bonds tabs do for atoms and bonds — by category, or one at a time. (The statistics and inspector windows are opened from the Polyhedra dock window instead — see [Polyhedra Analysis](#analysis/polyhedra-analysis).)

## Categories

Polyhedra are automatically grouped into categories by composition — a centred polyhedron might be grouped as `CuO6`, an uncentred cage as something like `B6 cage · CN 6` (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra) for how both are found). Each category row has:

- A visibility toggle for the whole category.
- A colour dot that opens a colour editor: fill colour and **Alpha**, an **Edge** colour and **Edge alpha**, plus **Reset** (clears both the group style and any individual overrides within it) and **Apply**. While a ray or path tracer renders the scene, the editor also holds a **Material (ray/path tracing)** block for the category (see [Rendering Quality](#visual/rendering-quality)). As elsewhere in the Structure window, a click acts on this frame and a **press-and-hold** on Apply or Reset extends it to the whole trajectory.
- A count and percentage of the total.
- A **Keep visible across cut planes** toggle, which marks every atom involved in that category (centres and corners alike) as immune to any active [atom filter](#visual/crystal-planes).

## Individual polyhedra

Expanding a category (click its name or **▶**) lists one row per polyhedron, each with its own colour/alpha editor and click-to-highlight in the 3D view — handy for spot-checking or specially marking a single, particular polyhedron rather than a whole category.

Double-clicking a polyhedron in the scene selects it: it glows, and its row here opens; a second double-click on the same polyhedron deselects it. <kbd>Shift</kbd>+double-click adds another polyhedron to the selection and <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+double-click adds or removes one, so a set of polyhedra can be picked by hand and recoloured or saved together from the selection bar at the top of the Structure window (see [Selecting Atoms](#measurement/selecting-atoms)). The double-click picks what is in front: an opaque polyhedron (**Alpha** 1.00) hides everything behind its faces, its centre atom included, and is picked itself; at a lower alpha the atoms and bonds behind a face are picked instead, and the polyhedron only where nothing else is under the pointer.

While the Polyhedra window's **Colour by** is set to a property, the polyhedra show that property's colours instead, the others grey, with edges as its **Edges** setting says (see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)). The alpha set here still applies, and so do the colours of the polyhedra without a value once **Grey the rest** is off; with **Colour by** **Style** the colours set here come back in full.

**Link colors of periodic copies** (shared with the Atoms and Bonds tabs) controls whether periodic-image copies of the same physical polyhedron are edited together as one linked row (default) or individually.

At the bottom, **Reset Colors** resets every polyhedra colour customisation (category and individual) to the element defaults — press and hold for the whole trajectory.

## How to use it

1. Open the Structure window and switch to the **Poly** tab (<kbd>Space <span class="key-sep">+</span> P</kbd> — opens the formula box on this exact tab in one keystroke).
2. Toggle categories on/off, or expand one to edit an individual polyhedron.
3. Use the colour dot on a category to recolour a whole family of polyhedra at once, with separate face and edge colours.

> **Note:** While polyhedra are not enabled, this tab shows an **Enable polyhedra** shortcut instead of a list.

<img src="poly_tab.png" alt="The Structure window's Poly tab for the SrB3C3 clathrate with the categories SrB12C12, 9 (42.9%), and BC4, 12 (57.1%)" width="338">

## Walkthrough: recolour the cages of the SrB₃C₃ clathrate

In this clathrate each Sr atom sits inside a cage of 12 B and 12 C atoms, a truncated octahedron with square and hexagonal faces (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)). The Poly tab groups polyhedra of the same composition into one category, so a single colour change restyles every cage of that kind.

Sample file: <a href="samples/SrB3C3_clathrate.vasp" download>SrB3C3_clathrate.vasp</a>.

1. Load the file and, in the **Features** window, switch **Show Polyhedra** on ①. CrysViz searches for the polyhedra (with 14 atoms, **Polyhedra Search** **Auto** runs the Advanced search, see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)) and draws them, at first in the colour of their centre atom (bright green for Sr, a darker green for B).

   <img src="wt_polylist_1.png" alt="The Features window with the Show Polyhedra switch turned on and marked 1; below it Polyhedra Search on Auto, reading auto → advanced (14 atoms; Fast from 2 000)" width="378">

2. Click the formula box ② at the bottom right of the scene, here *Sr₂C₆B₆ (14 Atoms)*, to open the Structure window, then click its **Poly** tab ③. Each row is a category named after its composition: `SrB12C12` is a Sr centre with 12 B and 12 C corners. *9 (42.9%)* means that 9 of the 21 polyhedra drawn belong to it: one cage around the Sr atom at the centre of the cell and one around each of the eight copies of the Sr atom at the cell corners. The other 12 are the `BC4` tetrahedra, four C atoms around each B atom; the 6 B atoms of the cell lie on its faces, so each is drawn twice. Click the colour dot ④ of `SrB12C12`.

   <img src="wt_polylist_2.png" alt="The Structure window opened from the formula box (marked 2) on its Poly tab (marked 3), with the categories SrB12C12, 9 (42.9%), and BC4, 12 (57.1%); the SrB12C12 colour dot is marked 4" width="345">

3. The colour editor opens under the row. Type `#3B82F6` into **HEX** ⑤ and press <kbd>Enter</kbd>, or pick a colour in the square above it. All nine cages turn blue at once. **Alpha** sets the opacity of the faces; it is 0.50 by default, which is why the Sr atoms inside stay visible. The **Edge** picker and **Edge alpha** below it style the edges of the cages. Click **Apply** ⑥ to close the editor.

   <img src="wt_polylist_3.png" alt="The SrB12C12 colour editor with HEX set to #3B82F6 (marked 5) and Apply (marked 6); the cages in the scene are blue, with the green BC4 tetrahedra between them" width="808">

4. The `BC4` tetrahedra fill the gaps between the cages. For this picture they only clutter the view, so switch off the toggle ⑦ of `BC4`. The tetrahedra disappear from the scene, but the category stays in the list, so it can be switched on again later.

   <img src="wt_polylist_4.png" alt="The Poly tab with the toggle of the BC4 category switched off and marked 7; the scene shows only the blue SrB12C12 cages" width="808">

**Reset Colors** at the bottom of the tab returns every polyhedron to its default colour. To restyle a single cage instead of the whole category, expand the category with **▶** and use that cage's row.
