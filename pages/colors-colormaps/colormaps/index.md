# Colormaps & Color Bars

Beyond plain per-element colors, `CrysViz` allows coloring atoms and bonds by  numeric quantities, e.g., force magnitude or bond length, using the same set of scientific colormaps used everywhere else  (volumetric fields, crystal-plane cross-sections, etc.).Per-element and per-atom color editing is covered in [Colors, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling).

## Available colormaps

- **Heatmap** (default)
- **Batlow**, **Hawaii**, **Managua** — perceptually-uniform, colorblind-friendly scientific colormaps
- **Viridis**, **Plasma** — perceptually-uniform colormaps
- **Spectral R**
- **Jet**

The same eight options are offered wherever a numeric value needs coloring: atoms by force, bonds by length, volumetric fields, and field cross-sections on a [crystal planes](#planes/crystal-planes).

## Atoms and Bonds 

In the Visual panel the section **Colors** allows to choose difference colors maps for atoms and bonds:

- **Atoms**: `Element` (the default per-species/per-atom colors) or `Force` (colors every atom by its force-vector magnitude, if force data is loaded).
- **Bonds**: `Elements` (mirrors each half of a bond to its atom's color, the default), `White`, `Length` (colors the whole bond by its distance), or `Solid Color` (one fixed user selected color for every bond).

Switching Atoms to `Force` or Bonds to `Length` reveals a **Color Map** dropdown  plus a color bar with:

- **Log Scale Option**:  Allows switching the color mapping from linear to logarithmic; useful when  values span multiple orders of magnitude, e.g. for forces.

- **Auto Range**:  Recomputes the min/max from the structure's actual data, padded by +/- 20%.

- The colorbars's  min/max range can be edited on the fly by clikcing on the value and typing a number.  

- The label can similarly be adjusted. 

- The size of the color bar can be adjusted by dragging on the corner marked with a square. This control appears on hover.

- The colorbar can be dragged into the view and has a burger menu for orientation, floating vs. docked.

  

<img src="colormap_panel.png" alt="The Visual panel's Colors section with Bonds set to Length and colored using the Viridis colormap" width="420">

<img src="colormap_bonds_scene.png" alt="Bonds colored by length using the Viridis colormap" width="700">

## Good to know

- Switching back to `Element`/`Elements` mode doesn't lose your Force/Length colormap choice — it's just not applied until you switch back.
- Resetting colors (see [Colors, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling)) only affects per-element/per-atom overrides, not which mode or colormap is selected here.

## How to use it

1. Open the **Visual** panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) and scroll to the **Colors** section.
2. Set **Atoms** to `Force` or **Bonds** to `Length` to switch on numeric coloring.
3. Pick a colormap from the **Color Map** dropdown that appears.
4. Use **Auto Range** to fit the color bar to your data, or drag its handles to set a custom range; toggle **Log Scale** if your values are heavily skewed.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd> jumps straight to the Visual panel this all lives in.
