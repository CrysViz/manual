# Symmetry Analysis: Wyckoff Mode

Wyckoff mode keeps structure edits consistent with the structure's symmetry: instead of editing individual atoms independently, you edit whole **Wyckoff orbits** — the sets of atoms the space group relates to each other by symmetry — and every symmetry-equivalent copy updates together.

## Background: orbits, multiplicity, site symmetry and degrees of freedom

If you've only ever thought of a crystal as a list of atoms, Wyckoff mode introduces a more compact, symmetry-aware picture. A few terms make the rest of this page (and the labels in the app) readable:

- **Wyckoff orbit** — take one atom and apply *every* symmetry operation of the space group to it. The complete set of positions you generate is that atom's orbit. All the atoms in one orbit are, by definition, crystallographically identical: same element, same local environment, same everything. In the conventional cell the two Na atoms of rock salt are one orbit; the two Cl atoms are another.
- **Multiplicity and Wyckoff letter** — the number of atoms in the orbit (its multiplicity) and a letter naming the position, written together as e.g. `4a`, `8c`, `2b`. The letter is assigned by convention (`a` is the highest-symmetry site) and the number tells you how many equivalent atoms sit there.
- **Site symmetry** — the subgroup of operations that leave *that one atom* exactly where it is (its point group in Hermann–Mauguin notation, e.g. `m-3m`, `.2.`, `1`). High site symmetry means the atom sits on a special point — an inversion centre, a rotation axis, a mirror plane.
- **Degrees of freedom (DOF)** — how many coordinates of the representative atom you're actually free to change without lowering the symmetry: `0`, `1`, `2`, or `3`. CrysViz computes this from the site symmetry (a position pinned by many operations has few or no free directions) and shows it on each orbit row (e.g. `2 DOF`, or `fixed` for `0`).

CrysViz works out the orbits by running a symmetry analysis, grouping atoms that map onto each other, and picking one **representative atom** per orbit — the one you edit. It also records, per orbit, exactly which directions in fractional space are "free," so your edits can be projected onto them (see below).

## Turning it on

Click **Enable Wyckoff Editor** in the Symmetry panel (the button becomes **Disable Wyckoff Editor** while active). This runs a symmetry analysis and groups every atom into orbits: atoms sharing a Wyckoff position, site symmetry, and multiplicity.

## What changes once it's active

- The **Structure** panel's Atoms tab is replaced by a **Wyckoff** tab. Instead of one row per atom, you get one row per orbit, labelled with the element, an index, and the Wyckoff multiplicity/letter (e.g. `Na1 4a`), plus meta text showing the site symmetry and how many degrees of freedom that position has (e.g. `2 DOF`, or `fixed` for a position pinned by symmetry, like an inversion center).
- The composition header shows a **Symmetry Locked · Wyckoff Mode Active** badge.
- The **+** (add atom) button is hidden — adding free-form atoms while symmetry-constrained editing is active isn't supported.

## Editing under symmetry constraints

Each orbit's representative atom has a position editor, same as a normal atom row — except:

- If the site is **fixed** (zero degrees of freedom, e.g. sitting exactly on an inversion center), the position editor is disabled entirely; that atom simply can't move without breaking the symmetry.
- Otherwise, any position you enter is automatically **projected onto only the directions the site symmetry allows**. If the site has 1 DOF, the atom can slide along a single symmetry-allowed line (think of an atom on a 3-fold axis, free only along `z`); with 2 DOF it can move within a plane. Type a coordinate that would push it off that line or plane and CrysViz snaps it back to the nearest allowed point — you can't accidentally break the symmetry.
- Applying an edit to the representative atom propagates it to every other atom in the same orbit, using the space group's symmetry operations, so the whole crystal stays symmetric after the edit. Move the representative and its 3, 5, or 47 symmetry-equivalent partners all move in lock-step.

**A worked example.** In a perovskite `ABX₃` (space group `Pm-3m`), the `B` cation sits at `1b` with site symmetry `m-3m` — **0 DOF**, so its editor is disabled: it is locked to the cell centre by symmetry. The `X` (oxygen) sits at `3c` with **0 DOF** as well in the ideal cubic cell. Reduce the symmetry (e.g. a tetragonal distortion) and the same oxygen may gain a degree of freedom, at which point its editor unlocks along exactly the one direction the lower symmetry now permits. This is the whole point of the mode: the number and direction of the freedoms you get are dictated by the detected space group, not by you.

## How to use it

1. Run symmetry refinement first (see [Symmetry Refinement](#symmetry/symmetry-refinement)) so CrysViz knows the space group.
2. Click **Enable Wyckoff Editor**.
3. Open the Structure panel's **Wyckoff** tab and expand an orbit to edit its representative atom's position — changes apply to the whole symmetry-equivalent set automatically.
4. Click **Disable Wyckoff Editor** to return to normal per-atom editing.

> **Note:** This mode affects how you *edit* a structure. Full symmetry-constrained relaxation/MD (mentioned in the app's roadmap) is still in progress.

> **Shortcuts:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> opens the Symmetry panel; once Wyckoff mode is active, <kbd>Space <span class="key-sep">+</span> A</kbd> (normally "Structure: Atoms") opens the same tab slot, now relabeled **Wyckoff**.

<img src="wyckoff_builder.png" alt="The Symmetry (Wyckoff) builder: a space group plus a Wyckoff site table" width="720">
