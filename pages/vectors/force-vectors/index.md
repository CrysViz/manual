# Vectors: Force Vectors

When a loaded file includes force data (for example a VASP `OUTCAR` or a Quantum Espresso `vc-relax` output), CrysViz can draw an arrow per atom showing the force acting on it. Force visualisation can be toggled in the `Features Panel`; Setting for the arrows are chosen in the `Forces panel`:

- **Global Scaling (Length)**: a 0.1–10× multiplier on arrow length; it's a pure visual scale and never affects colors.
- **Log length**: switches arrow length from a linear mapping to a fixed log-compressed range, so both very small and very large forces stay visible on screen. 
- **Arrow Size**: 0.01–0.15, controls the shaft thickness (the arrowhead scales proportionally).
- **Species Visibility**: a per-element toggle grid; uncheck an element to hide its force arrows entirely.
- **Color Map**: There is a range of color maps available:  `None (Default)` used the feault color teal, `Direction Map` (colors by |x|,|y|,|z| of the normalized direction), `Plus-Minus Map` (colors by signed axis contribution, which is useful for visualisation of anti-ferromagnetic materials), or one of the scientific colormaps also used for [bond/force coloring elsewhere](#colors-colormaps/colormaps): Heat Map (default), Batlow, Hawaii, Managua, Viridis, Plasma, Spectral R, Jet.

For scalar colormaps only (hidden for None/Direction/Plus-Minus)

- **Log Scale**: . Logarithmic value to color mapping.

-  **Auto Range**:  recompute the color range from the structure's actual force magnitudes. 

  

  The **Color bar** can be dragged out of the panel into  the scene, with its own orientation/flip/legend-text options in the burger menu.

A force arrow never shrinks to invisible for a nonzero force — even a tiny residual is mapped into a minimum visible length, unlike spin vectors (see [Spin Vectors](#vectors/spin-vectors)), where a small-enough spin isn't drawn at all.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd> : toggle **Show Forces** (the master on/off switch, in the Features panel) without opening any panel.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd> : open the Forces configuration panel described above.

## How to use it

1. Load a structure/trajectory that contains force data.
2. Enable **Show Forces** (<kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd>), then open the Forces panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd>) to adjust scale, size, color, and per-species visibility.
3. Step through the trajectory to see how forces evolve, or watch it play automatically.

> **Note:** Forces, spins, and volumetric fields *can* all be shown at once — CrysViz just displays a small warning banner when Forces and Spins are both active as arrows, since it can be hard to tell them apart at a glance. It's a visual heads-up, not an enforced exclusivity.

<img src="forces_panel.png" alt="The Forces panel" width="380">
