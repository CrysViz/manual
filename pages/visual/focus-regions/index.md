# Visual: Focus Regions

Focus Regions make a selected atom, molecule or defect easy to inspect inside a large structure: everything outside a sphere around the selection is faded, with a soft radial edge, while bonds, hydrogen bonds, forces, spins, phonon displacement arrows, charge badges, polyhedra and the volumetric field all follow the same fade. Regions are non-destructive — their opacity is combined with whatever atom opacity is set, without changing it — and overlapping regions keep the most visible result.

## Creating a region

1. Select the atoms of interest in the 3D view (double-click an atom, <kbd>Shift</kbd>+double-click to add more, or <kbd>Shift</kbd>+drag a rectangle — see [Selecting Atoms](#measurement/selecting-atoms)) or in the Structure window. The Focus Regions window shows the **Current selection**.
2. Click **+ Add from selection**. A region card appears, named after its atoms, with an enable checkbox and a **×** to delete it.

<img src="focus_regions_panel.png" alt="The Focus Regions window with one region card" width="380">

## Region controls

- **Inner region** (on by default) — the sphere in which atoms keep their full visibility. While it is on, the card shows:
  - **Center (fractional)** — the sphere's centre: the centroid of the selected atoms at the moment the region is created. From then on it is a fixed point in fractional coordinates; it does not follow the atoms through trajectory frames or edits. Edit the x/y/z values for fine positioning; **Reset** puts the centre back where the region was created.
  - **Inner radius** — 0–20 Å (default 3.5 Å).
  - **Inner opacity** — 0–100 % (default 100 %).
- **Outer opacity** — the opacity of everything outside the sphere, 0–100 % (default 15 %). Disable the inner region when the selected group itself is the object of interest.
- **Radial gradient** (on for new regions) — softens the edge of the sphere from within: the outer share of the inner radius ramps linearly from the inner opacity down to the outer opacity, reaching it exactly at the inner radius. The **Gradient share of inner radius** slider sets that share, from 0 % (a hard edge) to 100 % (a ramp from the centre); default 50 %.
- **Polyhedra opacity** — whether a polyhedron takes the **Average of atoms** (its atoms' focus opacities) or the **Rule at centroid** (the rule evaluated at its own centroid).
- **Exceptions** — every atom follows the rule, including the ones the region was created from. **Exclude selection** adds the currently selected atoms to an exclusion list that keeps its own opacity; **Clear** empties the list.
- **Select inner atoms** — replaces the current selection with every atom inside the sphere plus the exceptions. The Structure window's **Coordinates** action can then show and copy their fractional and Cartesian coordinates.

## Good to know

- Regions **repeat with the lattice**: distances are measured to the nearest periodic image of the centre, so widening the [Active Cell Boundary](#loading-structures/cell-supercell) shows the same focus around every periodic copy of the selected atoms.
- The volumetric field keeps its Volumetric Field window opacity as the maximum and fades per vertex where the surrounding atoms fade.
- Regions are **remembered per structure**: open the same file again after a browser reload and they come back (the Settings window's **Clear local data** forgets them). They are also included in `.crysviz` files and share links.
- The Focus Regions window has no keyboard shortcut.

## How to use it

1. Select the atoms to focus on in the 3D view.
2. Open the **Focus Regions** window (add it with **＋ Add panels**, or find it with the [functionality search](#basics/functionality-search)) and click **+ Add from selection**.
3. Adjust the **Inner radius** and **Outer opacity** until the surroundings are faint enough; use the gradient slider for a softer edge.
4. Add further regions for other sites, untick a region to switch it off temporarily, or **×** to delete it.

> **Note:** Focus regions are a display effect only — they never change the structure, and exported structure files are unaffected. Exported images show the fade exactly as on screen.

## Walkthrough: focus on a vacancy in silicon

The screenshots use a 3 × 3 × 3 silicon supercell (215 atoms) with one atom removed near the centre: a vacancy that is impossible to spot in the full structure.

Sample file: <a href="samples/Si_vacancy_POSCAR.vasp" download>Si_vacancy_POSCAR.vasp</a>.

1. Load the file and add the Focus Regions window: press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>), type *focus* and press <kbd>Enter</kbd> on the **Focus Regions** panel. The window is added to the main dock and asks for a selection of atoms.

2. Select the four atoms around the vacancy. They lie deep inside the supercell, behind other atoms in every view, so pick them from the atom list instead of the 3D view: press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) again, type `Si105` and press <kbd>Enter</kbd>. This selects Si105 and opens the Structure window at its row. Then hold <kbd>Shift</kbd> and click the rows **Si106** ①, **Si107** ② and **Si108** ③ just below it to add them. Their fractional coordinates, (0.333, 0.333, 0.333), (0.333, 0.500, 0.500), (0.500, 0.333, 0.500) and (0.500, 0.500, 0.333), are the corners of a tetrahedron around the empty site at (5/12, 5/12, 5/12), each 2.35 Å — one Si–Si bond length — from it.

   <img src="wt_focus_1.png" alt="Structure window rows Si105 to Si108 highlighted as selected, with the rows Si106, Si107 and Si108 marked 1, 2 and 3" width="311">

3. The Focus Regions window now lists the four atoms under **Current selection**. Click **+ Add from selection** ④.

   <img src="wt_focus_2.png" alt="The Focus Regions window with Current selection: Si 105, Si 106, Si 107, Si 108 and the + Add from selection button marked 4" width="396">

   A card *Region 1 — Si 105, Si 106, Si 107, Si 108* appears. The region's centre is the centroid of the selected atoms, which for these four is the vacancy site. Everything farther than the **Inner radius** (3.5 Å) fades to the **Outer opacity** (15 %), and the **Radial gradient** ramps the opacity from full at 1.8 Å down to 15 % at 3.5 Å, as the card's hint says, so the four neighbours at 2.35 Å are drawn at about 70 %. In this projection many faded atoms are stacked behind one another and still add up, so the defect hardly stands out yet.

   <img src="wt_focus_3.png" alt="The centre of the silicon supercell with the default region: the four selected atoms are highlighted but the faded atoms around them still look fairly solid" width="390">

4. In the card, drag **Inner radius** ⑤ to 4.5 Å and **Outer opacity** ⑥ to 5 % (after clicking a slider, the arrow keys move it in steps). **Center (fractional)** reads 0.41667 0.41667 0.41667, i.e. 5/12 along each axis: the vacancy site. The sphere now also holds the 12 second neighbours, 3.84 Å from the vacancy; the next shell, at 4.50 Å, stays just outside.

   <img src="wt_focus_4.png" alt="The region card with Center (fractional) 0.41667 0.41667 0.41667, Inner radius 4.5 Å marked 5, Outer opacity 5 % marked 6, the region checkbox marked 7 and Select inner atoms marked 8" width="404">

   The vacancy's surroundings now stand out. The four first neighbours (highlighted, as they are selected) form the tetrahedron seen along its threefold axis: three around the centre and Si105 in the middle, on the line of sight through the empty site. Their bonds lead to the second neighbours, which lie in the outer part of the gradient and are drawn at about a third of full opacity.

   <img src="wt_focus_5.png" alt="The vacancy and its two neighbour shells clearly visible, with the rest of the supercell almost transparent" width="390">

5. Untick the card's checkbox ⑦ to compare with the unfocused view, and tick it again to bring the focus back. Click **Select inner atoms** ⑧ to replace the selection with every atom inside the sphere: the Structure window's selection bar then reads *16 selected · Si×16*, the 4 first and 12 second neighbours of the vacancy.
