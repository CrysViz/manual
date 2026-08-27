# Basics: The UI Structure

The user interface of `CrysViz` has differemt panels that can either show crystal structure or analysis data, or are used to control the wide range of settings and options. The screenshot below shows the naming structure used in this manual. 

<img src="/pages/basics/ui-structure/UI_explanation.png" alt="CrysViz Panel Structure" width="1200">

## Main Components

- `UI Panel`: Panel on the left side that contains most controls. It hosts the [`file browser`](#loading-structures/file-formats) and, in default configurations, all `Function & Settings panels`.

  `Function & Settings panels`: These panels are used to control most general settings that are not linked to individual atoms or elements, and give access to all functionalities. The individual panels can be rearranged, and undocked, making them floating panels that can be positioned by the user. More details in [Panels, Docking & Layout](#basics/panels-layout).

- `Camera Controls Panel`: This panel allows control over the camera orientation. It can be reset to the (1,1,1) view, aligned to the *cartesian* axis, or along *lattice vectors*. More details in [Camera & Navigation](#visual/camera-navigation).

- `Tools Panel`: Buttons in the tools panel select the *distance* and *angle* measurement tools, as well as the option to *hide* and *restore* atoms. More details in [Distances & Angles](#measurement/distances-angles) and [Hide & Restore Atoms](#measurement/hide-restore-atoms).

- `Structure Info Panel`: The structure information panel controls individual element, `atom`, `bond`, and `polyhedra` settings. It allows control of atom colors, bond lengths, polyhedra appearance, and more. More details in [Colors, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling), [Coordination Polyhedra](#polyhedra/coordination-polyhedra), and (for symmetry-constrained structures) [Wyckoff Mode](#symmetry/wyckoff-mode).

- `Structure Scene`: The structure scene is the area where the main structure is rendered.

- Side Panel The side panel is particularly handy for the different-analysis and plotting modes. It's activated by default for [Bond & Coordination Histograms](#analysis/bond-histograms), [Polyhedra Analysis](#analysis/polyhedra-analysis), [Equation of State Fitting](#analysis/eos-fitting), and [Energy Landscape](#analysis/energy-landscape), and in particular for a cleaner ui on mobile devices.

- `Background Dot`: The background dot allows you to modify the background color *on-the-fly*. It lets you adjust the background to, *e.g.*, match the background of a slide deck. Images can be exported with or without a background — see [Themes & Display](#basics/themes) and [Export & Share Links](#sharing-export/export-share).

- `Axis Gizmo`: The gizmo shows the axes defined by the *lattice vectors*.

## Shortcuts

Every panel in the `UI Panel` dock has its own **Shift+Alt + key** shortcut to open/focus it directly, and camera/measuring/toggle actions have their own tiers too — see [Keyboard Shortcuts](#basics/keyboard-shortcuts) for the full, customizable list, or press <kbd>Shift <span class="key-sep">+</span> H</kbd> any time to bring it up.
