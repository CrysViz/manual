# Crystallographic Planes: Cut Planes

The Cut Planes panel is a purely visual clipping tool: define a plane by its normal direction and offset, and CrysViz hides the atoms on one side of it. It's the fastest way to look inside a structure — cutting away a slab so you can see what's behind it.

## Defining a plane

Click **Add Plane**, then set:

- **X, Y, Z** — the plane's normal direction.
- **R** — the plane's offset/distance from the origin.
- **Side** — whether atoms on the **left** or **right** of the plane are hidden.
- **Enabled** — toggles that specific plane on/off without deleting it.

You can add multiple cut planes at once; each is listed and editable independently.

## Exempting atoms from cutting

Cutting is all-or-nothing by plane, but you can exempt specific atoms, elements, bonds, or polyhedra from being clipped at all using the **Keep visible across cut planes** toggle found throughout the Structure panel (on element rows, individual atom rows, bond categories, and polyhedra categories) — useful for keeping a feature of interest visible no matter how you're currently slicing the view.

## How to use it

1. Open the Cut Planes panel and click **Add Plane**.
2. Set the normal (X, Y, Z) and offset (R) to position the plane where you want to cut.
3. Choose which side to hide, and enable the plane.
4. Use the immunity toggles elsewhere in the Structure panel if there's something you want to keep visible regardless of cutting.

> **Note:** For a plane defined by real Miller indices — rather than an arbitrary normal — and for viewing field cross-sections, see [Miller-Index Planes & Field Cross-Sections](#planes/crystal-planes).

> **Shortcuts:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd> opens the Crystal Planes panel directly; <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> L</kbd> toggles **Show Planes** without opening it at all.

<img src="crystal_planes_panel.png" alt="The Crystal Planes panel" width="380">
