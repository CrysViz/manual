# Basics: Functionality Search

One search box reaches every functionality in CrysViz: every window, every button, toggle, slider, menu entry and setting — including those in panels that were never opened or have not been added to the main dock — plus the keyboard-shortcut commands and what is in the loaded structure. It also does two things directly: it builds supercells and switches toggles on or off. Neither the place of a control nor CrysViz's own name for it has to be known.

## Opening the search

Press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd> on a Mac), or click the search field at the top of the left panel.

<img src="sidebar_search_field.png" alt="The search field at the top of the left panel" width="400">

Type a few letters, then pick a result with the arrow keys and <kbd>Enter</kbd> (or click it). The footer of the search window repeats the keys and the two direct actions: **… on / off switch a toggle** and **222 build a supercell**.

A card marked **New**, **Search everything**, beside the search field points the search out on each visit; ticking **Don't show this again** before closing it keeps it away.

## What it finds

- **Windows** — every window, whether it's in the main dock or not.
- **Controls** — every labelled button, toggle, slider, drop-down and menu entry inside the windows, including windows that were never opened or have not been added. Each result shows where it lives, e.g. *Files › Download* or *Atomistic › MD*.
- **Actions** — the [keyboard-shortcut](#basics/keyboard-shortcuts) commands, with their shortcut shown next to them, and a few app actions: light and dark mode, the colour palette, **Add panels**, **Reset to Essentials**, the **Selection Inspector**, About, **Examples** (the [examples gallery](#loading-structures/examples)), and **Recenter view** and **Recenter and fit** (*recenter* finds them), which bring the structure back to the middle of the view without turning it — the same as a long press on **Reset view** in the View window (see [Camera & Navigation](#visual/camera-navigation)).
- **What's in the structure** — its elements (*C*, or *carbon*), single atoms (*N5*), bond pairs (*C-N*, in either order), polyhedra categories and Wyckoff sites, found by their name: a plain *atoms* or *bonds* doesn't list them all. Choosing one opens the Structure window on the right tab at that row; choosing an atom also selects it, exactly like double-clicking it in the scene.
- **The colour dots** — *Element colors*, *Bond pair colors* and *Polyhedra colors* open the Structure window on the Atoms, Bonds or Poly tab and light up every colour dot in orange; clicking a dot changes that element's, pair's or category's colour.
- **Supercells** and **switches** — typed supercell factors and toggle names ending in *on* or *off* turn into results that act at once (below).

<img src="search_controls.png" alt="Searching for 'bond': a window, sliders, tabs, buttons and toggles, with their keyboard shortcuts" width="640">

<img src="search_structure.png" alt="Searching for 'c' in C₃N₄: the element C (Carbon, 42.9%), its bond pairs C-C (0 bonds) and C-N (50 bonds), the Colour palette action, then its atoms C1, C2, C3 with their fractional coordinates" width="640">

## Building a supercell from the search

Typing the three factors of a supercell puts **Build a 2×2×2 supercell** first in the list, with the atom count before and after (*Cell & Supercell · 28 atoms → 224 atoms* for C₃N₄); <kbd>Enter</kbd> builds it from the selected structure, as **Apply** in the [Cell & Supercell](#loading-structures/cell-supercell) window would, and the window's factor fields show the new supercell. The factors can be written in several ways:

- three digits, one factor each: `222`, `232`;
- three numbers separated by `x`, `×`, `*`, commas or spaces: `2x2x1`, `2 3 2`, `10x1x1`;
- either form with the word *supercell* (or *sc*) before or after it: `supercell 333`, `sc 2x2x1`, `222 supercell`.

There are always three factors, each from 1 to 50; a single number such as `2` is not taken as a supercell. `111` offers **Back to the 1×1×1 cell**. When the structure already has the asked size, the result says so (*it is 2×2×2 now*). A short green note over the 3D view confirms the result: *✓ 2×2×2 supercell built (224 atoms)*.

<img src="search_supercell.png" alt="Searching for '222': Build a 2×2×2 supercell, Cell & Supercell · 28 atoms → 224 atoms, above the footer with the hints … on / off switch a toggle and 222 build a supercell" width="640">

## Switching toggles from the search

A search that ends in *on* or *off* — `bonds off`, `polyhedra on`, `show charges: on` — or starts with *turn on*/*turn off* (or *switch on*/*switch off*) — `turn off bonds` — lists the matching on/off toggles first, as results such as **Show Bonds → off**. Each one says what the toggle is now (*on now*, *already off*), or *opens its window first* when the toggle sits in a window that was never opened. Choosing a result switches the toggle straight away, without going to it, and a short green note over the 3D view confirms it: *✓ Bonds switched off*. The words have to name the toggle itself; its window's name alone does not count. Two-sided switches such as **Perspective | Parallel** have no on and off and are left out.

<img src="search_switch.png" alt="Searching for 'bonds off': the switches Show Bonds → off (Features · on now), Neighbour Bonds → off (already off) and Show Comparison Bonds → off (opens its window first), then the Show Bonds toggle and the Bonds window" width="640">

<img src="search_switch_done.png" alt="The green note ✓ Bonds switched off at the top of the 3D view, over the C₃N₄ structure drawn without bonds" width="979">

## Panels not in the dock are added automatically

A panel does not have to be added before searching for it. Results from a panel that isn't in the main dock are marked **Not in sidebar · ↵ adds it**: choosing one adds the panel to the main dock, in its usual place, and goes straight to the control. The panel then stays in the main dock like one added by hand; **Remove from sidebar** in its **≡** menu or in the **＋ Add panels** dialog removes it again (see [Adding Panels & Functionalities](#basics/adding-panels)).

## Choosing a result goes there

CrysViz opens the window, switches to the right tab (e.g. *MD* in the Atomistic window), unfolds the menu the control sits in (e.g. the *Download* menu), scrolls to it and outlines it briefly in orange. A hidden left panel is shown first; the Measure, View and Structure windows keep their hidden title bars. **No data here** marks a window the selected structure has no data for, such as Trajectory for a single structure.

## No need to know the name

The search is forgiving:

- **Typos** — *phonom* finds Phonons.
- **Partial words and initials** — *supe* finds Supercell, *rbl* finds Reset Bond Lengths.
- **Word forms and spelling** — plurals, *-ation*/*-ise*/*-ize*, British or American spelling: *optimisation*, *optimizing* and *optimise* all find the same things; *relaxing* finds Relax.
- **Other names for the same thing** — CrysViz's own name for something is not needed. The search knows the scientific terms, other programs' names and file names, and plain descriptions of a task — over 900 phrases — and shows which one matched (as *≈ lattice vibrations*). Where a phrase means one particular setting, it goes straight to it:

| Typed | Found |
|---|---|
| lattice vibrations, phonon dispersion, imaginary modes, phonopy, band.yaml | Phonons |
| relaxation, geometry optimisation, BFGS, molecular dynamics, NVT, machine-learning potential | Atomistic |
| force convergence, fmax, EDIFFG | Atomistic › force tol |
| time step, POTIM | Atomistic › MD › timestep |
| equation of state, bulk modulus, Birch–Murnaghan | EOS Fitting |
| space group, Bravais lattice, Hermann–Mauguin | Symmetry |
| primitive cell, asymmetric unit | Symmetry › Prim. Cell, Show Asymmetric Unit |
| charge density, isosurface, CHGCAR, ELF, WAVECAR | Volumetric Field |
| magnetic moments, antiferromagnetic, SAXIS | Spins |
| make supercell, repeat cell, transformation matrix, partial occupancies | Cell & Supercell |
| add vacuum, slab model | Cell & Supercell › Apply Vacuum |
| octahedral tilting, corner sharing, coordination polyhedra | Polyhedra |
| RDF, bond length distribution | Bonds › Histograms › Open |
| plane through atoms | Crystal Planes › Create from selection |
| thermal expansion, cell evolution | Lattice Analysis |
| screenshot, export image, publication figure | Files › Download › Image |
| bond angle, measure distance | Measure › Angle, Distance |
| view along c, top view | View › View C axis, View Z axis |
| ray tracing, cel shading, background colour | Visual |

Supercell factors such as `2x2x2` build the supercell directly (see above); the Cell & Supercell window follows as the next result.

<img src="search_known_term.png" alt="Searching for 'lattice vibrations' finds the Phonons window" width="640">

- **Broad words lead with the likely choice** — a short word like *colour* matches dozens of controls, so a few such words list the controls people most often mean first, even while they are still being typed (*colo…*):
  - *colour* — the Structure window's Element colors and Bond pair colors (the colour dots), then Atom colors, Bond colors and the Element Color Map in the Visual window;
  - *atom* — Show Atoms, the Structure window's Atoms tab, Atom colors, Atom Size;
  - *size* — Atom Size and Bond Diameter; *export* — the Download menu and its Image entry; *reset* — Reset view and Reset UI.

  Everything else that matches follows below.

<img src="search_colour.png" alt="Searching for 'colour': the Structure window's colour dots first, then the Visual window's colour menus" width="640">

> **Tip:** A term that should work but doesn't? The search vocabulary lives in one file of the CrysViz source code, `docs/ui/search/concepts.js`, and new phrases are quick to add.

## How to use it

1. Press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> / <kbd>⌘ <span class="key-sep">+</span> F</kbd> and type what to look for — a window, a button, a setting, an element, or simply the task.
2. Use <kbd>↑</kbd> / <kbd>↓</kbd> to pick a result and <kbd>Enter</kbd> to go there — if its panel isn't in the main dock yet, it is added. <kbd>Esc</kbd> closes the search.
3. For a supercell, type its factors (`222`) and press <kbd>Enter</kbd>; to switch a toggle, type its name with *on* or *off* (`bonds off`) and press <kbd>Enter</kbd>.

> **Shortcut:** <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) opens the search. Pressing it again while the search is open gives the browser's own find-in-page.
