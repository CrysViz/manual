# Polyhedra: Coordination Polyhedra

Turn on **Show Polyhedra** in the Features panel and CrysViz automatically builds coordination polyhedra from your existing bond-length cutoffs — no separate center/cutoff configuration required.

## How detection works

- For each candidate center atom, CrysViz gathers nearby atoms and picks the actual coordination shell using a Voronoi-based neighbour test, not just "everything inside the cutoff sphere" — this avoids over- or under-counting neighbours in oddly-shaped local environments.
- A polyhedron needs at least four vertices and a reasonably "solid" shape (not flat or degenerate) to be accepted.
- CrysViz can also detect **cage**-like clusters that don't have a single central atom — closed shells of bonded atoms (think B₁₂ icosahedral cages) — as a separate shape category from centered polyhedra.

## Settings

The Polyhedra panel has three toggles:

- **Use Chemical Filter** (on by default) — restricts polyhedron vertices to atoms *more electronegative* than the center. In practice this means only "anion around cation" shells are drawn (a cation won't get a polyhedron built from neighbouring cations).
- **Detect Cages** (on by default) — enables the extra, slower search for uncentered cage clusters, in addition to centered polyhedra. Turn this off if you only care about classic centered coordination polyhedra and want faster updates.
- **Use WASM** (on by default) — uses a faster WebAssembly compute path (parallelised across Web Workers for large structures); CrysViz automatically falls back to a pure-JS path if needed.

**Complete Polyhedra**, in the Features panel, fills in extra "completion" atoms at cell boundaries so a polyhedron that straddles the edge of the unit cell still renders as a whole shape instead of being visually clipped.

A centered polyhedron takes its face color from its center atom's color by default, so recoloring an atom recolors its polyhedron too; an uncentered cage takes its color from the element of its seed atom.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> — toggle **Show Polyhedra** without opening any panel.
- <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> C</kbd> — toggle **Complete Polyhedra**.
- <kbd>Space <span class="key-sep">+</span> P</kbd> — jump to the Structure panel's Polyhedra (Poly) tab.

## How to use it

1. Load a structure and make sure your bond-length cutoffs look right (polyhedra are built from the same cutoffs bonds use).
2. Enable **Show Polyhedra** in the Features panel (or press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd>).
3. Adjust the Chemical Filter / Detect Cages / Use WASM toggles in the Polyhedra panel as needed.
4. Manage individual polyhedra from the [Polyhedra List](#polyhedra/polyhedra-list) in the Structure panel (<kbd>Space <span class="key-sep">+</span> P</kbd>).

<img src="coordination_polyhedra_scene.png" alt="Coordination polyhedra drawn on YBCO" width="720">

## Try it — the CuO framework of YBCO

1. Load YBCO (or any perovskite-like oxide) and press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> to switch polyhedra on.
2. With **Use Chemical Filter** on, only the metal-centred O shells are drawn — the CuO₅ pyramids and CuO chains stand out immediately.
3. Snap the camera down a lattice vector (<kbd>Shift <span class="key-sep">+</span> B</kbd>) to see how the polyhedra connect into planes and chains, then open the [Polyhedra List](#polyhedra/polyhedra-list) to inspect an individual one.
