# Basics: The UI Structure

The user interface of `CrysViz` is made of **windows** — each feature lives in its own window with a title bar — arranged around the 3D **structure scene**. Windows can be docked in the left column, floated over the scene, or placed as tabs in the wide side dock on the right (see [Windows, Docking & Layout](#basics/panels-layout)). The screenshot below labels the parts of the default layout with the names used throughout this manual.

<img src="/pages/basics/ui-structure/UI_explanation.png" alt="The CrysViz window with its main parts labelled: left panel with the theme switch, the search field and Add panels, the Files window and the main dock; View and Measure windows, structure scene, Structure window, axes gizmo and side dock" width="1200">

## Main components

- **Left panel**: the column on the left. At its top sit the CrysViz logo (click it for the About dialog with version, licence and privacy information), the **About** ⓘ and **Keyboard shortcuts** ⌨ buttons, the theme switch, and the [functionality search](#basics/functionality-search) field (<kbd>Ctrl <span class="key-sep">+</span> F</kbd> / <kbd>⌘ <span class="key-sep">+</span> F</kbd>), which finds any window, button or setting, and under it the **＋ Add panels** and **Reset to Essentials** buttons. Below them is the **main dock**, which on a first visit holds the [Files window](#loading-structures/files-window), the essential Features, Visual and Cell & Supercell windows, and Settings — Files and Features open, the others folded. Every other feature window — Trajectory, Atomistic, Structure Overlay & Comparison, Forces, Spins, Volumetric Field, Crystal Planes, Bonds, Symmetry, Focus Regions, Polyhedra, Lattice Analysis, EOS Fitting, Energy Landscape, Phonons and Custom User Settings — is added with **＋ Add panels** (see [Adding Panels & Functionalities](#basics/adding-panels)). Windows that need data the current structure doesn't have (a trajectory, a field, phonon data) are greyed out until it does.

- **☰ button** (top-left corner): hides or shows the whole left panel so the scene gets the full width. On narrow windows the left panel becomes a slide-in sheet opened by the same button.

- **View window**: the floating toolbar at the top-left of the scene. It snaps the camera to the *Cartesian* axes or the *lattice vectors*, resets the view to the standard (1,1,1) orientation, and holds the camera lock. More details in [Camera & Navigation](#visual/camera-navigation).

- **Measure window**: the floating toolbar at the top-right of the scene with the *distance* and *angle* measuring tools, *clear all*, and *hide* / *restore* atoms. More details in [Distances & Angles](#measurement/distances-angles) and [Hide & Restore Atoms](#measurement/hide-restore-atoms).

- **Structure window**: the floating box at the bottom-right showing the chemical formula. Click it to expand the composition breakdown with **Atoms**, **Bonds** and **Poly** tabs (the Atoms tab becomes **Wyckoff** while symmetry is locked) for per-element, per-atom, per-bond and per-polyhedron styling, and the ✎ button that opens the structure editor. More details in [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling), [The Polyhedra List](#polyhedra/polyhedra-list), and [Wyckoff Mode](#symmetry/wyckoff-mode).

- **Structure scene**: the area where the structure is rendered. Drag to rotate, right-drag to pan, scroll to zoom; drop files anywhere on it to load them.

- **Side dock**: a wide pane on the right (or bottom) of the scene that hosts plot and analysis windows as tabs — Lattice Plots, EOS Fit, Landscape Plots, Phonon Plots, and the histogram/inspector windows opened from the Bonds, Polyhedra and Forces windows, and the Selection Inspector. It appears when the first such window opens and can be resized, moved to the bottom, or collapsed to pull-tabs.

- **Background dot**: an optional on-canvas colour dot for changing the scene background *on the fly*, for example to match the background of a slide deck. It is off by default; switch it on with **Background picker on canvas** in the Visual window's **Scene** section. Images can be exported with or without a background — see [Themes & Display](#basics/themes) and [Export & Share Links](#sharing-export/export-share).

- **Axes gizmo**: the small a/b/c arrows at the bottom-left showing the directions of the *lattice vectors*, with a legend box. It can be dragged, resized by its corner handle, and long-pressed for a small menu (**Integrate Labels** puts the letters on the arrow tips, **Reset**, **Lock**). **Show Cell Axes** in the Visual window hides it.

- **Composition legend**: an optional movable legend of the species colours, toggled with the ❖ button in the Structure window's header and included in image exports.

## Info buttons

Every window has an **i** button in its title bar that opens a short in-app description of that window. The Settings window's **i** opens the storage and privacy statement.

## Shortcuts

<kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) opens the [functionality search](#basics/functionality-search). Most windows in the main dock have their own **Shift+Alt + key** shortcut to open and focus it directly, and camera, measuring and toggle actions have their own tiers too — see [Keyboard Shortcuts](#basics/keyboard-shortcuts) for the full, customisable list, or press <kbd>Shift <span class="key-sep">+</span> H</kbd> any time to bring it up.
