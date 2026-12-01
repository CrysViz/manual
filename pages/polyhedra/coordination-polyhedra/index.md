# Polyhedra: Coordination Polyhedra

Turning on **Show Polyhedra** in the Features window makes CrysViz build coordination polyhedra from the existing bond-length cutoffs — no separate centre/cutoff configuration is needed. The three buttons on the same line, **Fast**, **Auto** and **Advanced**, choose between the full search and a fast one for large cells (see *Fast, Auto and Advanced* below). The **Polyhedra** window in the left dock (available while Show Polyhedra is on) holds the detection settings, the **Bond breaking tolerance**, the entry points to the [polyhedra analysis windows](#analysis/polyhedra-analysis) and the **Colour** section that colours the polyhedra by a property (see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)). The polyhedra themselves are listed, shown, hidden and recoloured in the Structure window's **Poly** tab (see [The Polyhedra List](#polyhedra/polyhedra-list)).

## How detection works

This section describes the **Advanced** search, the full one. CrysViz finds two kinds of polyhedra: **centred** polyhedra, with an atom at the centre and its neighbours as corners, and **cages**, closed shells of atoms bonded to each other around an empty space.

**Centred polyhedra**

- Every atom drawn in the cell, periodic images included, is a candidate centre (the atoms added by **Complete Polyhedra** are not). Its corners are chosen with a radius-weighted Voronoi test, not just "everything inside the cutoff sphere": a neighbour must share a Voronoi face with the centre that covers at least 10 % of the solid angle of the largest face, so an atom hidden behind a nearer one does not count. A corner must also lie within the bond cutoff of its pair (the same cutoff the bonds use) and pass the chemical filter (see **Use Chemical Filter** below).
- A polyhedron needs at least four corners that are not all in one plane, a reasonably solid (not flat) shape, and its centre must sit clearly inside it.

**Cages**

Cages are found by the Advanced search only. They are found from the empty space in the structure, not from a list of sizes, so a cage can have any number of corners:

- CrysViz looks for the middle of each empty space: a point farther from the nearest atom than all points around it, and at least 0.7 Å from every atom. The atoms around such a void, those not much farther from it than the nearest one, form a shell.
- The shell is a cage when every atom of it has at least three bonds to other atoms of the shell, and at least 60 % of all its bonds lie in the shell; the shell is connected and not flat; and the void lies inside it, with every shell atom on its surface. Only bonds between atoms of the framework count: with **Use Chemical Filter** on, a bond between two nonmetals (or metalloids), or between two metals that do not share a more electronegative nonmetal neighbour; a metal–nonmetal bond is a coordination bond, not a cage bond.
- A cage must be empty. A shell with an atom inside is not a cage but the polyhedron of that atom: in CaB₆ the B₆ octahedra are cages (`B6 cage · CN 6`), while the 24 B atoms around each Ca form the Ca-centred polyhedron `CaB24` — once the B–Ca cutoff reaches the B–Ca distance of about 3.18 Å. The default B–Ca cutoff, 3.12 Å, is just short of it, so with the default cutoffs Ca gets no polyhedron and only the cages are drawn; raising the cutoff to 3.3 Å with the B–Ca range slider in the Structure window's **Bonds** tab adds `CaB24` (sample file: <a href="samples/CaB6.vasp" download>CaB6.vasp</a>, cubic, *a* = 4.145 Å, with the B₆ octahedron on the cell origin).
- With **Show Periodic Images** on (see [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell)), a cage whose centre lies on a face, edge or corner of the cell is drawn at every periodic image of that point, as an atom there would be: with the B₆ octahedron of CaB₆ on the cell origin, all eight corners carry one. With Show Periodic Images off, each cage is drawn once.

<img src="cab6_cages.png" alt="CaB6 with the B–Ca cutoff raised to 3.3 Å: the blue Ca-centred CaB24 polyhedron fills the cell, with Ca–B bonds to its 24 corners, and the eight green B6 octahedra sit on the cell corners as cages; the Structure window's Poly tab lists the element row Ca (1 polyhedron, 1 type) with CaB24, 1 (11.1%), and the Cages row (8 polyhedra, 1 type) with B6 cage · CN 6, 8 (88.9%)" width="900">

**Overlaps.** The candidates are taken largest first (more corners first; for 12 or more corners a cage goes before a centred polyhedron, otherwise a centred polyhedron goes first). A candidate whose centre — the centre atom, or the middle of a cage's void — lies inside a polyhedron already taken is left out as nested. A centre on the surface of another polyhedron does not count as inside, so a polyhedron can have its centre at a corner of its neighbour. A cage also cannot use the centre atom of a polyhedron already taken as one of its corners.

## Fast, Auto and Advanced

The Advanced search costs a fraction of a millisecond per centre atom: nothing for a unit cell, but many seconds for a molecular-dynamics cell of tens of thousands of atoms. Three buttons at the right end of the **Show Polyhedra** line in the Features window therefore offer a second search and a choice between the two. Together they are the **Polyhedra Search**, as the control's tooltip calls it; the [functionality search](#basics/functionality-search) lists them as *Fast polyhedra search*, *Auto polyhedra search* and *Advanced polyhedra search*:

- **Advanced** — the full search described above: the Voronoi selection of the corners, the chemical filter, the cage search and the overlap rule. Its tooltip: *Advanced polyhedra search: coordination shells from the radical Voronoi cell, second-shell cations removed, empty cages found.*
- **Fast** — around every atom, the convex hull of its bonded neighbours: the atoms within the bond cutoff of their pair that pass the chemical filter (with **Use Chemical Filter** on, including its test for a cation seen through a shared anion, see *Settings* below). A polyhedron still needs four corners that are not all in one plane, and the overlap rule still applies, but there is no Voronoi selection, no check that the centre sits inside, and no cage search. These are the polyhedra as OVITO and VESTA draw them, and the time they take grows in proportion to the number of atoms. Its tooltip: *Fast polyhedra search: the hull of each atom’s bonded neighbours (bond lengths and the element rule), no cages. Linear in the number of atoms.*
- **Auto** (the default) — Fast from 2,000 atoms on, Advanced below. The count is that of the cell's own atoms, the number the Files window shows, without periodic images or the atoms that **Complete Polyhedra** adds, so switching images on or off never changes the search.

The control has no status line of its own; its tooltips say which search runs for the selected structure. The tooltip of **Auto** names the threshold and, while Auto is chosen, the search in effect: *Auto: Fast from 2 000 atoms on, Advanced below. Now: advanced (28 atoms)* for C₃N₄, *… Now: fast (2 560 atoms)* for an 8 × 8 × 8 SrTiO₃ supercell. Pointing at the rim of the control, around the buttons, shows the same as *Polyhedra Search — Auto: advanced now (28 atoms; Fast from 2 000)*, or *Polyhedra Search — Fast (2 560 atoms)* when **Fast** is chosen directly (and *Advanced (…)* for **Advanced**). The tooltips follow the structure selected in the Files window, also while polyhedra are off.

<img src="features_polyhedra_rows.png" alt="The Features window's polyhedra rows: Show Polyhedra switched on, with the three buttons Fast, Auto (highlighted) and Advanced at the right end of its line, and Complete Polyhedra switched off below" width="378">

When **Auto** has picked the fast search, a note over the 3D view says so: *Fast polyhedra search (2 560 atoms): bonded neighbours only, no cages — Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced*. There is no note when **Fast** was chosen directly. While the fast search runs, the Polyhedra window says *Fast search runs (Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced): bonded neighbours only, no cages.* and greys out **Detect Cages (slower)**, which only the Advanced search uses (tooltip: *Applies to the Advanced polyhedra search (Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced)*); **Use Chemical Filter** keeps working.

<img src="poly_fast_note.png" alt="The top of the 3D view with the note Fast polyhedra search (2 560 atoms): bonded neighbours only, no cages — Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced, over an 8 × 8 × 8 SrTiO3 supercell with its octahedra" width="979">

<img src="poly_window_fast.png" alt="The Polyhedra window while the fast search runs: Use Chemical Filter on, Detect Cages (slower) greyed out, the note Fast search runs (Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced): bonded neighbours only, no cages, Use WASM (faster) on and the Bond breaking tolerance of 10 % with its help text" width="378">

What Fast gives:

- Where the bond cutoffs already pick the right shell, the same polyhedra as Advanced. SrTiO₃ (the unit cell, and 3 × 3 × 3 and 8 × 8 × 8 supercells) gets `SrO12` and `TiO6` from both searches, and with **Use Chemical Filter** off `SrO12Ti8`, `TiO6Sr8` and `OSr4Ti2` from both.
- No cages, ever. CaB₆ (with the B–Ca cutoff raised as described above) keeps its `CaB24` polyhedron but loses the `B6 cage · CN 6` octahedra. In α-boron the B₁₂ icosahedra are cages (8 `B12 cage · CN 12` in the 12-atom cell with Advanced), and two B atoms are never ligand and centre, so Fast draws no polyhedra at all.
- Where a long cutoff reaches into the second shell, everything within the cutoff, while Advanced chooses the shell from the geometry. Shortening that cutoff in the [Bonds](#analysis/bond-histograms) window helps, or Advanced on a smaller piece of the structure.

For a 40,000-atom SrTiO₃ cell (20 × 20 × 20) Fast found the polyhedra in 0.45 s and Advanced the same 17,261 polyhedra in 11.5 s (on one thread; for 2,560 atoms 0.05 s against 1.5 s). The choice of search is remembered in this browser; it is not part of share links or `.crysviz` sessions.

## Settings

The Polyhedra window has three toggles and, under them, the bond breaking tolerance:

- **Use Chemical Filter** (on by default) — keeps only "anion around cation" polyhedra:
  - a corner must be *more electronegative* than the centre, so a cation never gets a polyhedron of neighbouring cations, and an anion gets no polyhedron of the cations around it;
  - a candidate corner that is bonded to a more electronegative nonmetal or metalloid (O, N, S, a halide, …) sitting clearly nearer to the centre — less than 0.9 times the candidate's distance — is not a corner either: it is a neighbouring cation seen through a shared anion. In SrTiO₃ this leaves `SrO12` and `TiO6`; the Ti atoms behind the O atoms are not corners of the Sr polyhedron. A partner farther out than the candidate never counts (the C of a carbonyl or of a cyanide ligand stays a corner), nor does a metal partner (the metal corners of an alloy stay).

  With the filter off, any atom of another element within the cutoffs can be a corner and any element can be a centre: SrTiO₃ then shows `SrO12Ti8`, `TiO6Sr8` and `OSr4Ti2`, and every bond counts as a cage bond.
- **Detect Cages (slower)** (on by default) — runs the cage search described above, in addition to the centred polyhedra. With it off, only centred polyhedra are built, which is faster. Only the Advanced search has a cage search, so the switch is greyed out while the fast search runs (tooltip: *Applies to the Advanced polyhedra search (Features ▸ Show Polyhedra ▸ Fast | Auto | Advanced)*). Switching it off on a trajectory applies to every frame.
- **Use WASM (faster)** (on by default) — uses a faster WebAssembly compute path (parallelised across Web Workers for large structures); CrysViz automatically falls back to a pure-JS path if needed.
- **Bond breaking tolerance** (10 % by default, 0–30 %) — how much longer than its cutoff a bond, and the polyhedron corner on it, may get while frames play (a trajectory, a relaxation, an MD run) before it breaks; it forms again within the cutoff, and 0 is strict. The help text under the box says so. See [Trajectory Player](#trajectories/trajectory-player) for how it works.

The chemical filter and cage settings are kept per structure; Use WASM and the bond breaking tolerance are global, and the tolerance is remembered in this browser.

**Complete Polyhedra**, in the Features window, adds the atoms that a polyhedron uses as corners but that lie outside the drawn cell, with their bonds, so a polyhedron cut by the cell boundary shows all of its corner atoms. It does so only for the polyhedra that are drawn: with a category or a whole element switched off in the [Poly tab](#polyhedra/polyhedra-list), its corner atoms are not added, and switching it on or off there adds or removes them. (The polyhedra themselves are built from all periodic neighbours either way.) The **Polyhedra Edge Width** slider in the Visual window's **Sizes** section sets the thickness of polyhedra edges (0 = no edges).

A centred polyhedron takes its face colour from its centre atom's colour by default, so recolouring an atom recolours its polyhedron too; a cage takes the colour of the element of its first corner atom in file order. Categories are named by composition: the centre element followed by the corner elements in alphabetical order for a centred polyhedron (`CuO6`, `SrB12C12`), and the corner composition with the number of corners for a cage (`B6 cage · CN 6`). The [Poly tab](#polyhedra/polyhedra-list) lists the categories under their centre element (`CaO8` and `CaO9` under **Ca**), and every cage category under **Cages**.

## Colour and playback

- The **Colour** section at the bottom of the Polyhedra window colours each polyhedron by its bond-length distortion, bond-angle variance, quadratic elongation, volume, tilt or total rotation, with a colour bar, and draws the polyhedra the property does not apply to in grey — see [Colour Polyhedra by a Property](#polyhedra/colour-polyhedra).
- During trajectory playback, relaxations and MD runs the polyhedra move with their atoms; the search runs again only at the regular full rebuilds, and a corner breaks off and returns with its bond, by the **Bond breaking tolerance** — see [Trajectory Player](#trajectories/trajectory-player). What is set for an element or a category in the Poly tab (shown or hidden, colour, alpha) holds on every frame, also for categories that only appear on later frames.

## Good to know

- Polyhedra need one definite species per site: for a structure with fractional occupancies a banner offers **Order structure…** (see [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell)).
- Overlay and comparison structures get no polyhedra; a banner says so while polyhedra are on during an overlay.
- Focus regions fade polyhedra according to their **Polyhedra opacity** rule (see [Focus Regions](#visual/focus-regions)).

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> — toggle **Show Polyhedra** without opening any window.
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> C</kbd> — toggle **Complete Polyhedra**.
- <kbd>Space <span class="key-sep">+</span> P</kbd> — jump to the Structure window's Polyhedra (Poly) tab. The Polyhedra dock window itself has no shortcut.

## How to use it

1. Load a structure and check that the bond-length cutoffs look right (polyhedra are built from the same cutoffs bonds use).
2. Enable **Show Polyhedra** in the Features window (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>).
3. Leave the search on **Auto** (the buttons at the end of the **Show Polyhedra** line), or choose **Advanced** for a large structure whose cages matter, or **Fast** for a small one that should be drawn the way a large one is.
4. Adjust the Chemical Filter / Detect Cages / Use WASM toggles in the Polyhedra window as needed, and the **Bond breaking tolerance** before playing a trajectory or running MD.
5. Show, hide and recolour the polyhedra by element, by category or one at a time in the [Polyhedra List](#polyhedra/polyhedra-list) in the Structure window (<kbd>Space <span class="key-sep">+</span> P</kbd>), and open the statistics windows from the Polyhedra window's **Histograms** section (see [Polyhedra Analysis](#analysis/polyhedra-analysis)).

<img src="coordination_polyhedra_scene.png" alt="The SrB3C3 clathrate with Complete Polyhedra on, viewed down the body diagonal: Sr-centred B12C12 cages sharing their hexagonal faces, with the B and C atoms at their corners" width="975">

## Try it — the cages of the SrB₃C₃ clathrate

Sample file: <a href="samples/SrB3C3_clathrate.vasp" download>SrB3C3_clathrate.vasp</a>.

1. Load the SrB₃C₃ clathrate (Sr₂B₆C₆, 14 atoms; Zhu *et al.*, *Sci. Adv.* **6**, eaay8361 (2020), [doi:10.1126/sciadv.aay8361](https://doi.org/10.1126/sciadv.aay8361)) and press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> to switch polyhedra on.
2. Each Sr atom sits at the centre of a 24-corner B₁₂C₁₂ cage (a truncated octahedron), listed as the category `SrB12C12`. Sr is the least electronegative element here, so with **Use Chemical Filter** on all its B and C neighbours are corners. Each B atom is bonded to four C atoms, which are more electronegative than B, so the B atoms get polyhedra of their own, the `BC4` tetrahedra. The B₁₂C₁₂ cages are not listed as uncentred cages: each holds a Sr atom, so it stays that atom's polyhedron. The [Polyhedra List](#polyhedra/polyhedra-list) shows them under the element rows **Sr** (*9 polyhedra, 1 type*: `SrB12C12`) and **B** (*12 polyhedra, 1 type*: `BC4`).
3. Turn on **Complete Polyhedra** so that the B and C atoms at the corners of the cages outside the cell are drawn too. Then reset the camera (<kbd>Shift <span class="key-sep">+</span> R</kbd>) to look down the body diagonal (1,1,1) and see how the cages share their square and hexagonal faces. Open the [Polyhedra List](#polyhedra/polyhedra-list) to inspect a single cage.
