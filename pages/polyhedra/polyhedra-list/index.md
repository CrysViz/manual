# Polyhedra: The Polyhedra List

Once polyhedra are enabled, the Structure panel's **Poly** tab lets you manage them the same way you manage atoms and bonds — by category, or one at a time.

## Categories

Polyhedra are automatically grouped into categories by composition — a centered polyhedron might be grouped as `CuO6`, an uncentered cage as something like `O6 cage · CN 6`. Each category row has:

- A visibility checkbox for the whole category.
- A swatch that opens a color editor: fill color, **Alpha**, edge color, edge **Alpha**, and a **Reset** button that clears both the group style and any individual overrides within it.
- A count and percentage of the total.
- A **Keep visible across cut planes** toggle, which marks every atom involved in that category (centers and vertices alike) as immune to any active [cut planes](#planes/cut-planes).

## Individual polyhedra

Expand a category to get one row per polyhedron, each with its own color/alpha editor and click-to-highlight in the 3D view — handy for spot-checking or specially marking a single, particular polyhedron rather than a whole category.

**Link periodic copies** (shared with the Atoms and Bonds tabs) controls whether periodic-image copies of the same physical polyhedron are edited together as one linked group (default) or individually.

## How to use it

1. Open the Structure panel and switch to the **Poly** tab (<kbd>Space <span class="key-sep">+</span> P</kbd> — opens the formula box on this exact tab in one keystroke).
2. Toggle categories on/off, or expand one to edit an individual polyhedron.
3. Use the swatch on a category to recolor a whole family of polyhedra at once.

> **Note:** If polyhedra aren't enabled yet, this tab shows an **Enable polyhedra** shortcut instead of a list.

<img src="polyhedra_panel.png" alt="The Polyhedra panel" width="380">
