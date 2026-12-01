# Loading, Building & Modifying Structures: The Files Window

The **Files** window at the top of the left dock is where everything starts: it loads structures, lists every structure in the session, selects which one is shown, and holds the download and share actions. It is open by default (with its title bar hidden) and can be focused with <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd>.

<img src="files_window.png" alt="The Files window: the action row with Open, Paste Text, Download and Share, the Browse examples link, the structure table with the start-up structure oP28-C3N4, the resize bar under the list, and the folded Parameters section" width="380">

## The action row

- **Open** (with a folder icon) — opens the system's file dialog. Several files can be picked at once, so a structure and its field or phonopy files can be loaded together.
- **Paste Text** — opens a text box for pasting a POSCAR/CIF/… snippet, an OPTIMADE structure URL, or an Alexandria ID (see [Online Databases](#loading-structures/online-databases)). Pasted text loads as a structure named `pasted`.
- **Download ▾** — a menu of export formats: **POSCAR**, **CIF (P1)**, **CIF (symmetry)**, **CASTEP cell**, **FHI-aims geometry**, **Extended XYZ (all frames)** ①, **Quantum ESPRESSO…**, **CrysViz**, **Image…** and **Video…** ② — see [Export & Share Links](#sharing-export/export-share). **Extended XYZ (all frames)** writes every frame of the row on show into one extended XYZ file, the format ASE, pymatgen and OVITO read; **Video…** opens the Showroom window for a 360° turn or a screen recording of the view as a video (see [Video Export & Showroom](#sharing-export/video-export)).
- **Share** — builds a share link of the current view — also in [Export & Share Links](#sharing-export/export-share).
- **Browse examples →** — the link under the buttons opens a gallery of ready-made CrysViz sessions; clicking one adds it as a new row and keeps the structures already loaded — see [Examples](#loading-structures/examples).

<img src="files_download.png" alt="The Download menu open under its button: POSCAR, CIF (P1), CIF (symmetry), CASTEP cell, FHI-aims geometry, Extended XYZ (all frames) marked 1, Quantum ESPRESSO…, CrysViz, Image… and Video… marked 2" width="380">

Files can also be **dragged and dropped** onto the Files window or straight onto the 3D view; the drop target shows a dashed highlight frame. CrysViz recognises the format from the file's contents, with the name only as a tie-break (CHGCAR vs ELFCAR) — see [File Formats](#loading-structures/file-formats).

## The structure table

One row per loaded structure. Click a row to show that structure in the 3D view. Dragging a row up or down with the mouse (or a pen) moves it to another place in the list (on a touch screen, dragging scrolls the list instead).

| Column | What it does |
| --- | --- |
| checkbox | Marks the row for multi-structure actions: the **≡** menu (**Make Trajectory**, **Average Structure**), [Structure Overlay & Comparison](#analysis/structure-comparison), [Lattice Analysis](#analysis/lattice-analysis), and the [Selection Inspector](#measurement/selection-inspector)'s **Compare**. |
| **Filename** | The structure's name. Double-click to rename it inline (Enter commits, Escape cancels). Rows created from it later — `relax_…`, `md_…`, `sym_conv_…`, `copy_…` — are named after it. |
| **Traj.** | The number of frames. Anything above 1 is a trajectory and enables the [Trajectory player](#trajectories/trajectory-player). |
| **Step** | The frame currently shown (1-based). Type a number or use the spinner to jump to that frame; the camera recentres. |
| **⧉** | Copy the structure: a popup offers **Copy Current Step**, **Copy All Steps**, or **Copy Range of Steps** (with start/end fields). Ctrl/Cmd-click copies the current step immediately. The copy is inserted after its source as `copy_<n>_<name>` and selected. |
| **×** | Removes the row (no confirmation).<!-- Not yet in CrysViz (frames on disk need more testing): "A trajectory whose frames an MD run kept on disk has its frames file removed with it (see [Trajectory Player](#trajectories/trajectory-player))." --> |

The list grows with its rows up to a set height and then scrolls, with the column titles staying in view. Dragging the bar along its bottom edge changes that height (double-click the bar for the default, 240 px); the height is remembered.

The header has two buttons:

- **≡** opens the **selection menu**: **Deselect**, **Select all**, **Make Trajectory**, which concatenates the frames of two or more checked rows (in table order) into a new trajectory row — CrysViz asks for a name, and the originals are kept — and **Average Structure** (below).
- **+** opens **Add Structure** to build a new structure from scratch or from a space group — see [Add Atoms & Structures](#loading-structures/add-atoms-structures).

### Average Structure

**≡ ▸ Average Structure** ③ makes one new structure whose atomic positions and cell are the mean over every frame of the checked rows: the time-averaged structure of an MD run (tick its row alone), or the mean of several structures (tick their rows). Atoms are matched by their place in the list, so every frame must have the same atoms in the same order. When they do not, or when fewer than two frames are checked, the item is greyed out and its tooltip says why — for example *Average Structure needs the same atoms in every frame: one has 63 atoms, another 28.*; otherwise the tooltip counts the frames (*Mean atom positions and cell over the 5 frames of the checked rows*).

<img src="files_average_menu.png" alt="The selection menu opened from the ≡ button with the Si_vacancy_hop.xyz row (5 frames) ticked: Deselect, Select all, the greyed-out Make Trajectory and Average Structure marked 3" width="382">

- Positions are averaged as fractional coordinates and the cell component by component. An atom that leaves through one face of the cell between frames and comes back through the opposite face is averaged at its periodic image nearest to where it is in the first frame, so it stays at its site instead of being pulled to the middle of the cell.
- Mixed or partially occupied sites keep the first frame's occupancies. Forces, spins, energy and stress are not carried over.
- An atom that moves, in any frame, more than 0.1 of a cell axis (*a*, *b* or *c*) away from where it is in the first frame may end up averaged between two sites — after a hop, by diffusion, or because the structures do not match atom for atom. Such atoms bring up a warning first, **An atom moves far between frames** (or **Atoms move far …**), which lists them, the largest move first: the atom's name, its largest move in Å and as a fraction of the axis, and the row and frame where it happens (*Si16 · 2.35 Å · 0.13 of a · Si_vacancy_hop.xyz, frame 5*). Clicking an atom ④ shows its row at that frame, with the atom glowing in the 3D view. **Average anyway** ⑤ goes on, **Cancel** (or <kbd>Esc</kbd>) makes nothing; either way the row shown, its frame and the camera are put back as they were. Up to 20 atoms are listed by name, the rest counted.
- Then CrysViz asks for a name (*Name for the average of 5 frames:*, *Average Structure* by default). The new row is added at the end of the list and selected, and the checked rows are unticked and kept as they are.
- To leave out the start of a run, copy the frames to average with the row's **⧉** (**Copy Range of Steps**) and average the copy.

<img src="files_average_warning.png" alt="The warning An atom moves far between frames: one atom moves more than 0.1 of a cell axis away from where it is in the first of the 5 frames; the row Si16, 2.35 Å · 0.13 of a, Si_vacancy_hop.xyz, frame 5, Show, marked 4; Average anyway marked 5, and Cancel" width="480">

The pictures use the sample <a href="samples/Si_vacancy_hop.xyz" download>Si_vacancy_hop.xyz</a>: five frames of a 2 × 2 × 2 silicon cell with one vacancy, in which one neighbouring atom (Si16) moves in a straight line into the vacant site, 2.35 Å away. Averaged anyway, Si16 ends up halfway along that line, between two sites, in a structure that never existed — which is what the warning is for. For an MD run of a solid at moderate temperature, the atoms stay near their sites and the average comes without a warning.

Rows added by features are named after their source: `relax_<potential>_<name>` / `md_<potential>_<name>` for runs (e.g. `relax_nep_…`, `relax_ase_…`), `sym_prim_<name>` / `sym_conv_<name>` for symmetrised cells, `eos_<potential>_<name>` for EOS scans, `phonon_<file>_1x1x1` for phonopy data, `<file>_q<n>_band<m>` for a phonon mode kept with **Make trajectory** (see [Phonons](#analysis/phonons)), `slab_<hkl>_<name>` for slabs cut in the [Cell & Supercell](#loading-structures/cell-supercell) window.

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

- For an **MD run**: **Steps** (e.g. *1–400 of 400 asked (finished)*, or *(stopped)*), **Ensemble** (*NVT*, or for NPT *NPT, cell: volume*), **Potential**, **Timestep**, **Temperature** (or the annealing schedule), **Thermostat** (*stochastic velocity rescaling (Bussi), τ = 20 fs*), for NPT also **Pressure** and **Barostat** (*stochastic cell rescaling, τ = 200 fs*), and for a part added with **Continue MD** the **Start velocities** (*continued from the previous run*).
- For a **relaxation**: **Steps** with the outcome (e.g. *21 of at most 200 (converged)*), **Method** (*FIRE, positions and cell*), **Potential**, **Force tolerance**, **Target pressure** and **Stress tolerance**.
- Both list the **Atoms**, the **Wyckoff lock** (on/off) and the **CrysViz** version.

A trajectory grown with **Continue MD** lists each run as a block of its own (*MD run 1 (NVT)*, *MD run 2 (NVT)*, …), and each block's **⧉** copies it as text. `.crysviz` sessions keep these settings; share links do not.

<img src="files_run.png" alt="The Parameters section of the md_nep_Cu3Au.vasp row on its Run tab: MD run (NVT) with its copy button, Steps 1–400 of 400 asked (finished), Ensemble NVT, Potential NEP89, Timestep 2 fs, Temperature 900 K, Thermostat stochastic velocity rescaling (Bussi), τ = 20 fs, Atoms 108, Wyckoff lock off, CrysViz 0.11.0" width="366">

The picture shows the MD run of the walkthrough in [Relaxation & Molecular Dynamics](#backend/relaxation-md).

The **✎** button in the section header opens the same **Modify Structure** editor as the pen in the Structure window.

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> — focus the Files window.
- <kbd>Shift <span class="key-sep">+</span> ↑</kbd> / <kbd>Shift <span class="key-sep">+</span> ↓</kbd> — select the next / previous row (wraps around).
- <kbd>Shift <span class="key-sep">+</span> →</kbd> / <kbd>Shift <span class="key-sep">+</span> ←</kbd> — next / previous frame of a trajectory.
- <kbd>Shift <span class="key-sep">+</span> "+"</kbd> — open Add Structure.
- The ≡ menu (Make Trajectory, Average Structure), ⧉ copy, × remove and Download/Share have no shortcut.

## How to use it

1. Load a structure with **Open**, **Paste Text**, or drag and drop.
2. Click a row to show it; use the **Step** box or the Trajectory window to move through frames.
3. Tick rows and use **≡ ▸ Make Trajectory** to join structures into one trajectory or **≡ ▸ Average Structure** to average their frames, or tick them for a comparison or lattice analysis.
4. Unfold **Parameters** to read or copy the energy and its source, the lattice, positions and Wyckoff positions — and, for a trajectory from an MD run or a relaxation, what it was run with (**Run**).

> **Note:** Loaded structures are kept only for the current browser session — a reload starts with the default structure again. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session.

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
> **Note:** Loaded structures are kept only for the current browser session unless Settings ▸ Storage ▸ **Keep structures after reload** is on (see [Storage & Privacy](#sharing-export/storage-privacy)); with it off, a reload starts with the default structure again. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session either way.
-->
