# Colours & Colour Maps: Colour Maps & Colour Bars

Beyond plain per-element colours, CrysViz can colour atoms and bonds by a numeric quantity — force magnitude or bond length — using the same set of scientific colour maps used everywhere else in the app (force arrows, field cross-sections on crystal planes). This page covers that shared colouring system; per-element and per-atom colour editing is covered in [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling).

## Available colour maps

- **Heatmap** (default)
- **Batlow**, **Hawaii**, **Managua** — perceptually-uniform, colour-blind-friendly scientific colour maps
- **Viridis**, **Plasma** — perceptually-uniform colour maps
- **Spectral R**
- **Jet**

The same eight options are offered wherever a numeric value needs colouring: atoms by force, bonds by length, polyhedra by a property such as their distortion or tilt (with an **Automatic** choice in front, see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)), and field cross-sections on a [crystal plane](#visual/crystal-planes). (Isosurfaces of volumetric fields use plain positive/negative colours instead — see [Charge Density](#fields/charge-density).)

## Atoms and Bonds mode

In the Visual window's **Colors** section (inside **Rendering**):

- **Atoms** — `Element` (the default per-species/per-atom colours) or `Force` (colours every atom by its force-vector magnitude, if force data is loaded; without force data CrysViz says so and stays on element colours). In `Element` mode an **Element Color Map** dropdown picks the base scheme — **CrysViz Default** or **JMol-like** — and reads **User (custom)** while any [Custom User Settings](#colors-colormaps/custom-defaults) colour override is active.
- **Bonds** — `Elements` (mirrors each half of a bond to its atom's colour, the default), `White`, `Length` (colours the whole bond by its distance), or `Solid Color` (one fixed colour for every bond).

Switching Atoms to `Force` or Bonds to `Length` reveals a **Color Map** dropdown (pick any of the eight above) plus a colour bar with:

- **Log Scale** — switch the colour mapping from linear to logarithmic, useful when the values span several orders of magnitude. Switching it on while the bar starts at 0 moves the lower limit to just below the smallest value.
- **Auto Range** — fits the min/max to the structure's actual data: the smallest and largest value padded by 20 % of their span, rounded outwards to readable limits (a grid of a tenth of the range: 1.41–1.54 Å rather than 1.412–1.532 Å for the C₃N₄ bonds below). On a log scale the padding is in decades and the limits are 1, 2 or 5 × 10ⁿ, covering at most four decades below the largest value; the same C₃N₄ bonds then get 1–2 Å. The bar's tick labels sit at round values too.
- Editable **Min**/**Max** boxes on the colour bar itself, a drag grip to pull the bar out into the 3D scene, and a menu opened by **long-pressing** the bar (there is no menu button): **Horizontal** / **Vertical**, **Flip Side**, **Log Scale**, **Auto Range**, and, while floating, **Reset Size**, **Dock** and **Lock**. Click the legend text to edit it.

<img src="colormap_panel.png" alt="The Visual window's Colors section with Bonds set to Length, the Viridis colour map, and the colour bar after Auto Range, from 1.41 to 1.54 Å" width="360">

<img src="colormap_bonds_scene.png" alt="C₃N₄ with its C–N bonds coloured by length with the Viridis colour map after Auto Range (1.41–1.54 Å): the shortest bonds, 1.43 Å, dark violet, the longest, 1.52 Å, light green" width="979">

In this C₃N₄ example (<a href="samples/C3N4.vasp" download>C3N4.vasp</a>) every bond is a C–N bond between 1.43 and 1.52 Å, so with the default range of 1.1–4.5 Å they would all get nearly the same dark violet; **Auto Range** narrows the bar to 1.41–1.54 Å and spreads them over the colour map, from dark violet for the shortest bonds (1.429 Å) through blue and teal to light green for the longest (1.515 Å).

## Good to know

- The colour bar can be dragged into a floating position anywhere over the scene, or left docked in its window — handy for including it in a screenshot or presentation.
- Switching back to `Element`/`Elements` mode does not lose the chosen Force/Length colour map — it is just not applied until Force or Length is selected again.
- Force and Length colouring stay **live while a trajectory plays** or an MD run streams, with the range set on the bar: every frame is recoloured, also when the [Trajectory player](#trajectories/trajectory-player)'s **Render** mode is **Auto**, which moves the atoms in place instead of rebuilding them.
- Floating colour bars are included in image exports exactly as placed on screen.
- Resetting colours (see [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling)) only affects per-element/per-atom overrides, not which mode or colour map is selected here.

## How to use it

1. Open the **Visual** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) and scroll to the **Colors** section.
2. Set **Atoms** to `Force` or **Bonds** to `Length` to switch on numeric colouring.
3. Pick a colour map from the **Color Map** dropdown that appears.
4. Use **Auto Range** to fit the colour bar to the data, or type a custom range into its Min/Max boxes; toggle **Log Scale** if the values are heavily skewed.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd> jumps straight to the Visual window this all lives in.
