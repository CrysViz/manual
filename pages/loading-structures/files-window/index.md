# Loading, Building & Modifying Structures: The Files Window

The **Files** window at the top of the left dock is where everything starts: it loads structures, lists every structure in the session, selects which one is shown, and holds the download and share actions. It is open by default (with its title bar hidden) and can be focused with <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd>.

<img src="files_window.png" alt="The Files window: action row, structure table with the start-up structure oP28-C3N4, the resize bar under the list, and the folded Parameters section" width="380">

## The action row

- **📁 Upload** — opens the system's file dialog. Several files can be picked at once, so a structure and its field or phonopy files can be loaded together.
- **Paste Text** — opens a text box for pasting a POSCAR/CIF/… snippet, an OPTIMADE structure URL, or an Alexandria ID (see [Online Databases](#loading-structures/online-databases)). Pasted text loads as a structure named `pasted`.
- **Download ▾** — a menu of export formats: **POSCAR**, **CIF (P1)**, **CIF (symmetry)**, **CASTEP cell**, **FHI-aims geometry**, **Quantum ESPRESSO…**, **CrysViz**, and **Image…** — see [Export & Share Links](#sharing-export/export-share).
- **Share** — builds a share link of the current view — also in [Export & Share Links](#sharing-export/export-share).

Files can also be **dragged and dropped** onto the Files window or straight onto the 3D view; the drop target shows a dashed highlight frame. CrysViz recognises the format from the file's contents, with the name only as a tie-break (CHGCAR vs ELFCAR) — see [File Formats](#loading-structures/file-formats).

## The structure table

One row per loaded structure. Click a row to show that structure in the 3D view. Dragging a row up or down with the mouse (or a pen) moves it to another place in the list (on a touch screen, dragging scrolls the list instead).

| Column | What it does |
| --- | --- |
| checkbox | Marks the row for multi-structure actions: the **≡** menu, [Structure Overlay & Comparison](#analysis/structure-comparison), [Lattice Analysis](#analysis/lattice-analysis), and the [Selection Inspector](#measurement/selection-inspector)'s **Compare**. |
| **Filename** | The structure's name. Double-click to rename it inline (Enter commits, Escape cancels). Rows created from it later — `relax_…`, `md_…`, `sym_conv_…`, `copy_…` — are named after it. |
| **Traj.** | The number of frames. Anything above 1 is a trajectory and enables the [Trajectory player](#trajectories/trajectory-player). |
| **Step** | The frame currently shown (1-based). Type a number or use the spinner to jump to that frame; the camera recentres. |
| **⧉** | Copy the structure: a popup offers **Copy Current Step**, **Copy All Steps**, or **Copy Range of Steps** (with start/end fields). Ctrl/Cmd-click copies the current step immediately. The copy is inserted after its source as `copy_<n>_<name>` and selected. |
| **×** | Removes the row (no confirmation).<!-- Not yet in CrysViz (frames on disk need more testing): "A trajectory whose frames an MD run kept on disk has its frames file removed with it (see [Trajectory Player](#trajectories/trajectory-player))." --> |

The list grows with its rows up to a set height and then scrolls, with the column titles staying in view. Dragging the bar along its bottom edge changes that height (double-click the bar for the default, 240 px); the height is remembered.

The header has two buttons:

- **≡** opens the **selection menu**: **Deselect**, **Select all**, and **Make Trajectory**, which concatenates the frames of two or more checked rows (in table order) into a new trajectory row — CrysViz asks for a name, and the originals are kept.
- **+** opens **Add Structure** to build a new structure from scratch or from a space group — see [Add Atoms & Structures](#loading-structures/add-atoms-structures).

Rows added by features are named after their source: `relax_<potential>_<name>` / `md_<potential>_<name>` for runs (e.g. `relax_nep_…`, `relax_ase_…`), `sym_prim_<name>` / `sym_conv_<name>` for symmetrised cells, `eos_<potential>_<name>` for EOS scans, `phonon_<file>_1x1x1` for phonopy data.

## The Parameters section

Below the table, **▶ Parameters** unfolds a read-out of the selected structure and frame. Unlike the rest of the interface, its text is selectable, and every block has a **⧉** copy button:

- **Scalar properties** — energy, energy per atom, pressure (stress trace / 3, compression positive) and max force, whichever the frame carries, plus the full **Stress tensor (GPa)** when present; otherwise "No energy, force or stress data for this structure."
- **Source** — before the scalar properties, **Source: …** says where the energy, forces and stress came from: the code that computed them for a file from VASP, Quantum ESPRESSO, CASTEP, FHI-aims or AIRSS (*Source: VASP*, *Source: AIRSS (.res)*), the calculator an ASE trajectory names (*MACE (via ASE)*), or the potential a calculation in CrysViz ran with (*PET-MAD xs*, *NEP89*, *<model> (ASE server)* — without the server's address). A trajectory relaxed in CrysViz keeps the file's source on its first frame and the potential's on the rest. A `.crysviz` session keeps the source (and the energy and stress of every frame); a plain geometry file such as a POSCAR or a CIF has none.
- **Lattice vectors (Å)** with *a, b, c, α, β, γ* and the volume.
- **Positions** — switchable between **frac** and **cart** (Å). Disordered sites show their species and occupancies (e.g. `Fe/Ni (0.50/0.50)`). The table shows at most 400 atoms; the copy carries all of them.
- **Wyckoff positions** — the space group (linked to its page on [symdata.anyterial.se](https://symdata.anyterial.se)) and one row per crystallographic orbit with multiplicity, letter and representative coordinates. The analysis uses the active [Wyckoff lock](#symmetry/wyckoff-mode) if there is one, a CIF's declared symmetry if the file had one, or otherwise a Moyo analysis at a tight 10⁻⁵ Å tolerance.
- **Errors from a CIF** — for a CIF read with its errors (standard uncertainties), the lattice vectors, *a, b, c, α, β, γ*, the volume, the fractional positions and the Wyckoff coordinates are written with them, `a = 5.4307(2) Å`, `0.4135(3)`, and copied with them; a note under the cell says so. Cartesian positions are shown without errors. **Show CIF Errors** in the Features window hides them. See [Errors from CIF Files ▸ Errors in the Parameters section](#measurement/cif-errors).

<img src="files_parameters.png" alt="The Parameters section for the last frame of Cu3Au_vcrelax_EMT.geom: Source: CASTEP, Energy = -0.495891 eV, Energy/atom = -0.015497 eV, Pressure = -0.0040 GPa, Max force = 0.0020 eV/Å, the stress tensor in GPa, the lattice vectors and the cell parameters" width="380">

The picture shows the last frame of the sample <a href="samples/Cu3Au_vcrelax_EMT.geom" download>Cu3Au_vcrelax_EMT.geom</a>, a CASTEP `.geom` file: its energies, forces and stress come from the file, so the section names CASTEP as their source.

### Structure and Run tabs

For a trajectory made by an MD run or a relaxation in the [Atomistic window](#backend/relaxation-md), the section has two tabs: **Structure**, the read-out above, and **Run**, what the run that made the trajectory was run with and how it ended. It belongs to the trajectory, not to the frame, so it is the same on every frame; other structures show no tabs.

- For an **MD run**: **Steps** (e.g. *1–400 of 400 asked (finished)*, or *(stopped)*), **Ensemble** (for NPT with the cell: *NPT, cell: shape + volume*), **Potential**, **Timestep**, **Temperature** (or the annealing schedule), **Start velocities** (e.g. *drawn at 2 × 900 K (auto: relaxed start, max force 0 eV/Å)*), **Thermostat**, for NPT also **Pressure**, **Barostat** and **Bulk modulus** (*(estimated)* or *(entered)*), the **Seed** and the **E cons drift**.
- For a **relaxation**: **Steps** with the outcome (e.g. *21 of at most 200 (converged)*), **Method** (*FIRE, positions and cell*), **Potential**, **Force tolerance**, **Target pressure** and **Stress tolerance**.
- Both list the **Atoms**, the **Wyckoff lock** (on/off) and the **CrysViz** version.

A trajectory grown with **Continue MD** lists each run as a block of its own (*MD run 1 (NVT)*, *MD run 2 (NVT)*, …), and each block's **⧉** copies it as text. Typing the seed back into the MD card, with the same settings, potential and CrysViz version, repeats the run. `.crysviz` sessions keep these settings; share links do not.

<img src="files_run.png" alt="The Parameters section of the md_nep_Cu3Au.vasp row on its Run tab: MD run (NVT) with Steps 1–400 of 400 asked (finished), Ensemble NVT, Potential NEP89, Timestep 2 fs, Temperature 900 K, Start velocities drawn at 2 × 900 K (auto: relaxed start, max force 0 eV/Å), Thermostat stochastic velocity rescaling (Bussi), τ = 20 fs, Seed 2909837378, E cons drift -0.0052 meV/atom/ps, Atoms 108, Wyckoff lock off, CrysViz 0.11.0" width="380">

The picture shows the MD run of the walkthrough in [Relaxation & Molecular Dynamics](#backend/relaxation-md).

The **✎** button in the section header opens the same **Modify Structure** editor as the pen in the Structure window.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> — focus the Files window.
- <kbd>Shift <span class="key-sep">+</span> ↑</kbd> / <kbd>Shift <span class="key-sep">+</span> ↓</kbd> — select the next / previous row (wraps around).
- <kbd>Shift <span class="key-sep">+</span> →</kbd> / <kbd>Shift <span class="key-sep">+</span> ←</kbd> — next / previous frame of a trajectory.
- <kbd>Shift <span class="key-sep">+</span> "+"</kbd> — open Add Structure.
- The ≡ menu, ⧉ copy, × remove and Download/Share have no shortcut.

## How to use it

1. Load a structure with **Upload**, **Paste Text**, or drag and drop.
2. Click a row to show it; use the **Step** box or the Trajectory window to move through frames.
3. Tick rows and use **≡ ▸ Make Trajectory** to join structures into one trajectory, or tick them for a comparison or lattice analysis.
4. Unfold **Parameters** to read or copy the energy and its source, the lattice, positions and Wyckoff positions — and, for a trajectory from an MD run or a relaxation, what it was run with (**Run**).

> **Note:** Loaded structures are kept only for the current browser session — a reload starts with the default structure again. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session.

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
> **Note:** Loaded structures are kept only for the current browser session unless Settings ▸ Storage ▸ **Keep structures after reload** is on (see [Storage & Privacy](#sharing-export/storage-privacy)); with it off, a reload starts with the default structure again. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session either way.
-->
