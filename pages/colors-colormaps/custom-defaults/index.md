# Colours & Colour Maps: Custom Default Colours, Radii & Bond Lengths

The **Custom User Settings** window overrides CrysViz's *built-in defaults* — per-element colour, per-element atomic radius, and per-pair bond-distance cutoff — separately from the per-structure styling covered in [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling). Only the elements or pairs actually changed are recorded as overrides; everything else keeps using the app's normal CrysViz/JMol defaults. Overrides apply immediately to whatever is currently loaded (if anything) and are remembered across reloads.

## Configuring overrides

Each of the three maps has its own section, with **Configure via Periodic Table** and **Clear All**:

- **Colors** — click an element tile to open a colour picker; the tile's current fill is whatever scheme (CrysViz or JMol) is active. An override is marked in orange; white/untouched tiles use the default.
- **Radii** — click a tile to type a new atomic radius (Å) directly, preview it, and **Apply**; this also reseeds the default bond-length cutoffs for that element (radii sum × 1.2, capped at 6 Å). An override inverts the tile (white background, black text) so it stands out from the category-coloured border underneath.
- **Bond Distances** — click two element tiles to pick a pair (the same element twice makes a self-bond, e.g. Si-Si), then dial in a min/max distance (Å) for that pair and **Apply**. The overrides are listed below the picker, each with a ✕ to remove it.

Each picker also has a **JSON** tab: every element/pair listed as a directly typable inline value, for editing many numbers at once without hunting through the periodic table.

<img src="custom_user_settings_panel.png" alt="The Custom User Settings window, showing All Settings, Colors, Radii, Bond Distances, and Keyboard Shortcuts sections" width="380">

## Loading and saving

The **All Settings** section combines colours, radii, bond distances, *and* the [keyboard shortcut](#basics/keyboard-shortcuts) customisations into one JSON file — **Download JSON** saves it, **Load JSON** restores it (a file missing some categories just leaves those alone, so older exports still work).

## How to use it

1. Open the **Custom User Settings** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> J</kbd>).
2. Click **Configure via Periodic Table** under **Colors**, **Radii** or **Bond Distances**, and click through elements/pairs to set overrides.
3. Use **Clear All** under a section to drop every override in that category, or **Reset to Defaults** under Keyboard Shortcuts to do the same for shortcut bindings.
4. Use **Download JSON** to back up the full configuration, and **Load JSON** to restore it on another device or after clearing local data.

> **Note:** Bond-distance overrides here are the same live map the [Bonds tab](#colors-colormaps/atom-bond-styling)'s per-pair sliders use — changing one updates the other. While any colour override exists, the Visual window's **Element Color Map** shows **User (custom)**.
