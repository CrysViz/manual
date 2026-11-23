# Visual: Display Settings

Two windows decide *what* is drawn and *how big*: the **Features** window holds the master switches for every kind of object in the scene, and the **Visual** window's **Sizes** and **Scene** sections set atom, bond and line sizes and the scene furniture around the structure. (The Visual window's other two sections, **Rendering** — with its **Colors** sub-section, see [Colour Maps & Colour Bars](#colors-colormaps/colormaps) — and **Camera**, are covered in [Rendering & Display Quality](#visual/rendering-quality) and [Camera & Navigation](#visual/camera-navigation).)

## The Features window

The **Features** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> U</kbd>, open in the left dock by default) is a column of switches, with two polyhedra settings among them, from top to bottom:

| Switch | Default | What it shows |
| --- | --- | --- |
| **Shared view for all structures** | on | Whether the switches below apply to every structure (see below) |
| **Show Atoms** | on | The atoms |
| **Show Bonds** | on | The bonds; also enables the [Bonds](#analysis/bond-histograms) window |
| **Show Charges** | off | Formal-charge badges (`3+`, `2−`) next to atoms with an oxidation state; the same switch as **Aˣ⁺** in the Structure window (see [Atom labels and charges](#colors-colormaps/atom-bond-styling)) |
| **Neighbour Bonds** | off | Atoms just outside the cell that are bonded to atoms inside it |
| **Complete Rings & Fragments** | off | Whole molecules and small rings that a cell face cuts — see [Bonds](#colors-colormaps/atom-bond-styling) |
| **Show Forces** | off | Force arrows — see [Force Vectors](#vectors/force-vectors) |
| **Show Spins** | off | Spin arrows — see [Spin Vectors](#vectors/spin-vectors) |
| **Show Polyhedra** | off | Coordination polyhedra — see [Coordination Polyhedra](#polyhedra/coordination-polyhedra) |
| **Polyhedra Search** | **Auto** | Not a switch: **Fast**, **Auto** or **Advanced** polyhedra search, with the search in effect written under the buttons (e.g. *auto → advanced (28 atoms; Fast from 2 000)*) — see [Coordination Polyhedra](#polyhedra/coordination-polyhedra) |
| **Bond breaking tolerance** | 10 % | Not a switch: how much longer than its cutoff a bond, and the polyhedron corner on it, may get during playback, relaxations and MD before it breaks (0–30 %) — see [Trajectory Player](#trajectories/trajectory-player) |
| **Complete Polyhedra** | off | Extra atoms that complete polyhedra cut by the cell boundary |
| **Show Volumetric Field** | on | The isosurface of a loaded field — see [Charge Density](#fields/charge-density) |
| **Show Planes** | on | Crystal planes — see [Crystal Planes](#visual/crystal-planes) |
| **Show CIF Errors** | on | The errors (standard uncertainties) of a CIF on measured lengths and angles, e.g. `2.3456(12) Å` — see [Errors from CIF Files](#measurement/cif-errors) |

Switching a feature on also opens its configuration window (Forces, Spins, Polyhedra, Volumetric Field, Crystal Planes); switching it off greys that window out until the feature is switched on again.

**Shared view for all structures** is a lock. While it is **on** (the default), the switches are one set shared by every structure in the [Files window](#loading-structures/files-window). Turned **off**, each structure remembers its own switches, so polyhedra can be shown for one phase and not for another, say; switching rows then restores that row's settings. Turning the lock back on asks for confirmation, because every structure then adopts the current switches. The camera has a matching lock in the View window (see [Camera & Navigation](#visual/camera-navigation)).

<img src="features_window.png" alt="The Features window with its master switches, Polyhedra Search set to Auto (auto → advanced (28 atoms; Fast from 2 000)) and the Bond breaking tolerance of 10 % with its help text" width="382">

## The Visual window: Sizes

- **Atom Size** — the global atom radius scale (default 0.40). The slider is finer at small values and reaches from tiny "ball-and-stick" atoms up to large space-filling spheres. Individual elements and atoms can be scaled further in the Structure window (see [Colours, Bonds & Atom Styling](#colors-colormaps/atom-bond-styling)).
- **Bond Diameter** — the global bond thickness (default 0.10).
- **Polyhedra Edge Width** — the thickness of polyhedron edges, 0–10 (default 1; 0 hides the edges). It applies in every render style.

## The Visual window: Scene

- **Show Unit Cell** with **Cell Line Width** — the outline of the unit cell and the thickness of its lines (default 0.015). The outline colour flips automatically between dark and light to stay readable against the background.
- **Show Cell Axes** with **Axes Line Width** — the a/b/c axes gizmo in the lower left corner (with its legend) and the thickness of its arrows (default 0.015).
- **Background picker on canvas** and the round **background swatch** — set the scene background colour; see [Themes & Display](#basics/themes).
- **Measurement tool labels** — adds text labels under the icon buttons of the Measure toolbar.
- **Icon-only toolbars** — folds the Measure and View toolbars into round icons at any window size, for a clean scene in screenshots or on small screens.

<img src="visual_sizes_scene.png" alt="The Visual window's Sizes and Scene sections" width="380">

Periodic images and the display boundary of the cell are set in the [Cell & Supercell](#loading-structures/cell-supercell) window (**Show Periodic Images**, **Active Cell Boundary**).

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> U</kbd> — open the Features window; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd> — open the Visual window.
- <kbd>Shift <span class="key-sep">+</span> Space</kbd> plus a letter flips a Features switch without opening the window: **A** atoms, **B** bonds, **N** neighbour bonds, **R** complete rings & fragments, **F** forces, **S** spins, **P** polyhedra, **C** complete polyhedra, **D** volumetric field, **L** planes. See [Keyboard Shortcuts](#basics/keyboard-shortcuts).
- Show Charges, Show CIF Errors, the lock, and the Sizes/Scene controls have no shortcut of their own.

## How to use it

1. Open the **Features** window and switch on what should be shown — for example **Show Polyhedra** and **Complete Polyhedra** for a framework structure.
2. Open the **Visual** window and adjust **Atom Size** and **Bond Diameter** until the structure reads well; hide the cell or the axes in **Scene** for a clean figure.
3. To compare several structures with different needs, switch **Shared view for all structures** off so each one keeps its own switches.
