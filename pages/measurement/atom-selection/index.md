# Viewer Tools: Selecting Atoms (Multi-Atom Selection)

Selecting atoms is the entry point to almost everything you do *to* a structure rather than just look at it: recolouring a group of atoms in one go, building a plane from the atoms you pick, inspecting a coordination polyhedron, or feeding a set of atoms into a measurement. CrysViz keeps a single, shared **selection** — an ordered set of atoms — that you build up in the 3D view or in the Structure panel, and that every one of those tools reads from.

## Building a selection

You can select atoms two ways, and they use the **same modifier keys**:

**In the 3D view** — double-click an atom:

- **Double-click** an atom → select just that atom (replaces any previous selection). Double-clicking the only selected atom again deselects it.
- **Shift <span class="key-sep">+</span> double-click** → *add* the atom to the current selection (or remove it if it was already selected).
- **Ctrl / Cmd <span class="key-sep">+</span> double-click** → *toggle* that atom in or out of the selection.

**In the Structure panel** — clicking an atom row uses the identical rules: a plain click replaces, <kbd>Shift</kbd> adds, <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> toggles. So you can pick atoms from the list and from the 3D scene interchangeably, and both stay in sync.

### Marquee (rubber-band) selection

To grab many atoms at once, hold <kbd>Shift</kbd> and **drag a rectangle** across the 3D view (mouse only). Every visible atom whose centre falls inside the rectangle is *added* to the selection. The marquee is a screen-space rectangle, so atoms hidden behind others but inside the box are included too. A plain (non-Shift) drag still orbits the camera as usual, and a Shift-drag over empty space does nothing.

> **Note:** The marquee only selects atoms when no measurement tool is active (the default "none" mode). If you're in **Hide** or **Restore** mode, a Shift-drag hides or restores atoms instead — see [Hide & Restore Atoms](#measurement/hide-restore-atoms).

Once two or more atoms are selected from the 3D view, CrysViz opens the Structure panel and scrolls to the selection bar automatically, so the group tools are right in front of you.

## What you can do with a selection

### Bulk visual styling

As soon as the selection holds more than one atom, a **selection bar** appears at the top of the Structure panel. It is *not* a second per-atom editor — it's the "do this to all of them" surface. It shows:

- A **summary** of what's selected, counted per element — e.g. `4 selected · Ba×2, Cu, Y`.
- A **colour** swatch (shown as a pie dot: a single colour for a uniform selection, coloured wedges when the selection mixes elements) that recolours *every* selected atom at once.
- **Alpha** (opacity) and **Size** sliders that apply live to the whole selection.
- **Reset**, which returns colour, alpha and size of every selected atom to its element defaults, and **Clear**, which deselects everything.

Whether a bulk edit fans out to every periodic image of an atom or touches only the on-screen copies you selected follows the **Link colors of periodic copies** toggle, exactly as the per-atom row editors do.

<img src="multi_atom_selection.png" alt="Multi-atom selection: several atoms selected, with the bulk selection bar (colour, alpha, size) at the top of the Structure panel" width="820">

The selection bar on its own:

<img src="selection_action_bar.png" alt="The selection bar: per-element summary, a pie-dot colour swatch, and Alpha/Size sliders that apply to every selected atom" width="300">

### Feeding other tools

The selection is shared, so several other tools read from it directly:

- **Build a plane from atoms** — select **three or more** atoms and use *Calculate from atoms* in the Planes panel to fit a crystallographic plane through them (see [Miller-Index Planes](#planes/crystal-planes)).
- **Polyhedron Inspector** — selecting a single atom that is a polyhedron's centre populates the Inspector with that polyhedron's metrics (see [Polyhedra Analysis](#analysis/polyhedra-analysis)).
- **Distances & angles** — the measurement tools pick the two or three atoms they need as you click (see [Distances & Angles](#measurement/distances-angles)).

## How to use it

1. Double-click an atom in the 3D view (or click its row in the Structure panel) to start a selection.
2. Hold <kbd>Shift</kbd> and double-click, or <kbd>Shift</kbd>-drag a rectangle, to add more atoms; use <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> to toggle individual atoms.
3. Use the selection bar at the top of the Structure panel to recolour, fade, or resize the whole group at once — or hand the selection to the Planes panel or Polyhedron Inspector.
4. Click **Clear** in the selection bar (or double-click the last remaining atom) to deselect everything.

> **Tip:** Selected atoms glow in the accent/highlight colour in the 3D view so you can always see what's in the current group. Turning **Link colors of periodic copies** off first lets you recolour just the specific on-screen copies you marquee, leaving their periodic images untouched.
