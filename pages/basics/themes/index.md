# Basics: Themes & Display

## Theme

The theme switch sits at the top of the left panel, next to the logo. It has two parts:

- A **mode** row with three buttons — **A** (Auto, follows the OS/browser light-dark preference; the default), a **sun** (Light) and a **moon** (Dark).
- A **▾ palette menu** listing the installed colour palettes: **Default**, **Fluorite** and **Azurite**. Each palette has its own light and dark variant, so the mode row and the palette combine.

Picking Light or Dark stops the theme from following the OS setting until Auto is selected again. Both the palette and the mode are remembered between visits. The logo switches to a dark-lettered variant on light palettes.

<img src="themes_control.png" alt="The theme switch: Auto / Light / Dark and the palette menu" width="500">

## Scene background

Independent of the theme, the 3D viewport's background colour can be set directly from the **Scene** section of the Visual window: click the round background swatch, or switch on **Background picker on canvas** to get a draggable colour dot in the scene itself. The picker previews live and has **Apply** and **Reset** (back to the current theme's default background). The on-canvas dot can be dragged around, resized by its corner handle, and long-pressed for a small menu (**Reset Layout**, **Lock**). CrysViz automatically adjusts the unit-cell outline colour for contrast whenever the background changes, so the lattice stays readable against light or dark backgrounds alike.

## UI text size

The Settings window has an **Overall font scale** slider (0.7–1.6) that scales the app's window text up or down — handy on very small or very large screens. This adjusts CrysViz's own window text; the size of measurement labels drawn inside the 3D scene has its own slider in the Settings window's **Measurements** section.

## How to use it

1. Use the theme switch at the top of the left panel to pick Auto, Light or Dark, and the ▾ menu to pick a palette.
2. Open the Visual window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) and use the **Scene** section to set a custom scene background colour, independent of the theme.
3. Open the Settings window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd>) to adjust the overall UI font scale.

## Walkthrough: try the palettes

The look of CrysViz has two independent settings: the **mode** (light or dark) and the **palette** (the colour scheme). Every palette has a light and a dark variant, so any palette can be combined with either mode.

1. In the theme switch at the top of the left panel, click the **sun** ① for Light mode (the **moon** next to it gives Dark mode). While **A** (Auto) is selected, CrysViz follows the system's light/dark setting, and a grey circle behind the sun or moon shows which of the two it is following. Clicking the sun or moon overrides the system setting until **A** is clicked again.
2. Click **▾** ② to open the palette menu and choose **Fluorite** ③. The highlighted entry is the palette in use, **Default** at first.

   <img src="wt_themes_1.png" alt="The theme switch with the sun (Light) selected and marked 1, the ▾ palette button marked 2, and the open palette menu: Default (highlighted), Fluorite (marked 3) and Azurite" width="241">

3. Compare the combinations in the picture below. In the **Default** palette the windows stay dark in both modes and only the scene background changes, from white (Light) to black (Dark). **Fluorite** and **Azurite** restyle the windows too: Fluorite Light has cream windows with pale green and lavender controls on a beige scene, and Azurite Dark has navy windows on a dark navy scene. CrysViz remembers the mode and palette for the next visit.

   <img src="wt_themes_2.png" alt="The same C₃N₄ view in four themes: Default Light and Default Dark (top), Fluorite Light and Azurite Dark (bottom)" width="760">

To give the scene a custom background colour, whatever the palette, use the **Scene** section of the Visual window, described under *Scene background* above.

> **Shortcut:** The theme switch itself has no dedicated keyboard shortcut — click it directly.
