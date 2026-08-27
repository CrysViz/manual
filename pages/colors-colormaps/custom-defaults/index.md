# Custom Default Colors, Radii & Bond Lengths

The **Custom User Settings** panel overrides CrysViz's *built-in defaults*: per-element color, per-element atomic radius, and per-pair bond-distance cutoff.  This is an additional option separate from the per-structure styling covered in [Colors, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling).

## Configuring overrides

Colors, radii and bond distances have own custom ediors:

- **Colors**: Clicking on an element tile  opens a color picker; the tile's current fill is whatever scheme (CrysViz or JMol) is active. An override is marked in orange; white/untouched tiles use the default.
- **Radii**: Clicking a tile allows to type a new atomic radius (Å) directly; this also seeds default bond-length cutoffs for that element. An override inverts the tile (white background, black text) so it stands out from the category-colored border underneath.
- **Bond Distances**: Clicking  two element tiles allows to pick an element pair (the same element twice makes a self-bond, e.g. Si-Si),  a min/max distance (Å) can then be chosen for this pair.

Each picker also has a **JSON** tab: every element/pair listed can be edited directly inline.

<img src="custom_user_settings_panel.png" alt="The Custom User Settings panel, showing All Settings, Colors, Radii, Bond Distances, and Keyboard Shortcuts sections" width="420">

## Loading and saving

The **All Settings** section combines colors, radii, bond distances, *and*  [keyboard shortcut](#basics/keyboard-shortcuts) customizations into one JSON file. **Download JSON** saves it, **Load JSON** restores it (a file missing some categories just leaves those alone, so older exports still work). 

