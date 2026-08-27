# Analysis: Polyhedra Analysis

The Polyhedra panel's **Histograms** section opens three independent analysis windows, all driven off the same polyhedra computation — each stays open and live-updating across structure switches, independent of whether the main Polyhedra panel itself is open.

## Polyhedra Type Histogram

A bar chart with one bar per polyhedron category (e.g. `SiO4`, `AlO6`, or a cage category like `O6 cage · CN 8` — the same categories used in the [Polyhedra List](#polyhedra/polyhedra-list)). Click a bar to highlight every atom (center and vertices) belonging to that category in the 3D view; click again to clear it.

<img src="polyhedra_type_histogram.png" alt="The Polyhedra Type Histogram: one bar per polyhedron category with its count" width="520">

## Polyhedra Connectivity

Shows how neighboring polyhedra connect to each other, across five sharing categories: **Corner**, **Edge**, and **Face** (real shared vertices), plus two "bond-bridged" categories for polyhedra that share no vertex but are still linked by real bonds — **Bond-bridge** (a direct bond between a vertex of each) and **Trimer-bridge** (the same, via one intermediate atom). A grouped bar chart (by sharing type × polyhedron-pair category) sits above a scrollable list of individual connections. Clicking a bar or a list row highlights the specific link — the shared vertex for corner/edge/face sharing, or the connecting bond(s) for the two bridge categories.

<img src="polyhedra_connectivity.png" alt="The Polyhedra Connectivity window: a grouped bar chart above a list of individual polyhedron-pair connections labelled Corner/Edge/Face" width="520">

## Polyhedron Inspector

Unlike the two histograms, this window is selection-driven: click a polyhedron (or its center atom) in the 3D view to populate it with:

- A summary: category, coordination number, bond-length distortion index, and (for CN4/CN6 centers) bond-angle variance.
- A small interactive 3D mini-view of just that one polyhedron, with every bond length and angle labeled directly on the geometry.
- A **Polyhedron opacity** slider controlling only this mini-view, independent of the main scene's polyhedra opacity.

<img src="polyhedron_inspector.png" alt="The Polyhedron Inspector: a summary of category, coordination number, volume and distortion, above an interactive 3D mini-view with every bond length and angle labelled" width="520">

> **Note:** Opening the Inspector forces **Show Polyhedra** and **Complete Polyhedra** on and locks both toggles in the Features panel for as long as the window stays open — the metrics need the fully completed coordination shell, so an edge polyhedron cut off at the cell boundary can't give a correct reading. Closing the Inspector restores whatever those toggles were set to before.

## How to use it

1. Open the **Polyhedra** panel (<kbd>Space <span class="key-sep">+</span> P</kbd>; requires a structure with polyhedra enabled — see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)).
2. In its **Histograms** section, click **Open** next to **Type**, **Connectivity**, or **Inspector**.
3. For Type/Connectivity, click a bar (or a Connectivity list row) to highlight the corresponding atoms/bonds in the 3D view.
4. For the Inspector, click a polyhedron or its center atom in the 3D view to populate the summary and mini-render; click a different one to switch.

<img src="polyhedra_panel.png" alt="The Polyhedra panel: Type / Inspector / Connectivity / Volume histograms and options" width="380">
