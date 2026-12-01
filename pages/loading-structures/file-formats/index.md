# Loading, Building & Modifying Structures: Supported File Formats

## List of supported file formats

CrysViz reads structure, trajectory, force, spin, stress and volumetric-field data directly in the browser. The format is recognised from the **contents** of the file (the first few kilobytes are checked for markers each code cannot omit), with the file name only used as a tie-break — so `relax.out`, `download` or `structure.txt` all reach the right reader. Anything unrecognised is read as a POSCAR.

| Source | File | Contents read |
| --- | --- | --- |
| VASP | `POSCAR` / `CONTCAR` | Structure (Direct or Cartesian coordinates; a negative scale factor is read as the target volume) |
| VASP | `OUTCAR` | Full relaxation/MD trajectory with per-step energy, forces, stress and magnetic moments (collinear or non-collinear, rotated out of the `SAXIS` frame). Large files are streamed in the background. |
| VASP | `CHGCAR` | Structure + charge density and, for spin-polarised runs, magnetisation densities (see [Charge Density](#fields/charge-density)) |
| VASP | `ELFCAR` | Structure + electron localisation function (`ELF`, or `ELF-up` / `ELF-down`); the file name must contain `elfcar`, since the layout is the same as a CHGCAR's |
| VASP | `WAVECAR` | Bands by spin and k-point, loaded on demand as wavefunction grids (see [Wavefunctions & Derived Fields](#fields/wavefunctions)) |
| Quantum ESPRESSO | pw.x input | Structure |
| Quantum ESPRESSO | pw.x output (`scf`, `relax`, `vc-relax`, `md`) | Trajectory with per-frame energy, forces, stress and magnetic moments (non-collinear moments need `report` set in `&system`) |
| CIF | `.cif` | Structure incl. fractional occupancies, explicit `Va` vacancy rows, formal charges from oxidation-state notation, the declared symmetry (see below), and optionally the errors (standard uncertainties) |
| magnetic CIF | `.mcif` | Structure + magnetic moments, and optionally the errors (standard uncertainties) |
| (Extended) XYZ | `.xyz` / `.exyz` / `.extxyz` | Structure(s) or a trajectory; the extended format is recognised by `Lattice=` or `Properties=` on the comment line; forces (columns 5–7) and spins (columns 8–10) when present; a file without a lattice loads as a molecule in a box. Files above 256 MB are read in chunks, and a long trajectory is checked against the trajectory memory limit before the rest of the file is read (see [Trajectory Player](#trajectories/trajectory-player)) |
| CASTEP | `.cell` | Structure (`LATTICE_CART`/`LATTICE_ABC`, `POSITIONS_FRAC`/`POSITIONS_ABS`); an AIRSS seed without a lattice loads as a molecule in a box |
| CASTEP | `.geom`, `.md`, `.ts` | Trajectory with per-frame energy, forces and stress |
| SHELX / AIRSS | `.res` | Structure(s); a file with many `TITL…END` blocks (an AIRSS search dump) loads as one stepped set, with each candidate's enthalpy as its energy |
| FHI-aims | `geometry.in` | Structure + `initial_moment` spins (collinear or non-collinear); a non-periodic geometry loads as a molecule in a box |
| FHI-aims | `aims.out` | Relaxation/MD trajectory with per-frame energy and forces, plus per-atom spin moments from the Mulliken analysis when present |
| ASE | `.traj` | The binary ASE trajectory format: structure or trajectory with positions, cell, energy, forces and stress, and magnetic moments as spins (the atoms' initial moments, else the calculator's; one value per atom is read as a moment along *z*, three values as a vector). The calculator the file names becomes the data source shown in the Files window's **Parameters** (e.g. *MACE (via ASE)*) |
| Gaussian | `.cube` | Structure + one volumetric field (Bohr/Å detected from the header) |
| phonopy | `band.yaml`, `mesh.yaml`, `qpoints.yaml`, `total_dos.dat`, `projected_dos.dat`, `phonopy.yaml` | Phonon bands, DOS and cells for the [Phonons](#analysis/phonons) window |
| CrysViz | `.crysviz` | Our own human-readable session format: every frame, styling, display settings, fields, focus regions, camera and measurements |

> **Note:** A CIF or mCIF that gives **errors** — standard uncertainties in parentheses, like `4.9160(1)` — for its cell or atomic coordinates asks at load whether to read them (a tick box in its symmetry dialog, ticked by default, or a short dialog of its own). Read, they are shown on every measured distance and angle, e.g. `1.6047(17) Å`, and saved with `.crysviz` files and share links — see [Errors from CIF Files](#measurement/cif-errors).

> **Note:** A CIF with **partial occupancies** loads as a disordered structure — CrysViz keeps the occupancies and draws the empty fraction of each site as a vacancy. It can be viewed and styled freely, but molecular dynamics, relaxation and polyhedra need one definite species per site; use **Order Structure** to build an ordered approximation first (see [Add Atoms & Structures](#loading-structures/add-atoms-structures) and [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell)).

## CIF files with symmetry

A CIF that declares a space group (operations, a Hermann–Mauguin name, or a number other than 1) triggers a dialog right after loading. CrysViz detects the symmetry of the full structure with Moyo and compares it with the declaration:

- **Keep symmetry from the CIF?** — the declared and detected groups match. **Keep symmetry (Wyckoff editor)** loads the structure symmetry-locked with orbit editing on (see [Wyckoff Mode](#symmetry/wyckoff-mode)); **Load as a normal structure** discards the symmetry so every atom is independently editable.
- **Symmetry does not match** — the file declares one group but the geometry has another. Choose **Symmetrise to the detected symmetry** (snaps atoms onto the detected sites at the tolerance shown, then locks), **Keep CIF symmetry as declared** (offered when the file's own operations close on the loaded atoms), or **Load as a normal structure**.
- If the declaration can't be compared or detection fails, the same choices are offered with a **Try to symmetrise at a tolerance** option.

<img src="cif_symmetry_dialog.png" alt="The CIF symmetry dialog shown when a file's declared symmetry differs from the detected one" width="520">

## How to load a file

CrysViz offers a range of options to open structure or molecule files:

1. **Click Open** in the [Files window](#loading-structures/files-window) and select one or more files from the computer.

   <img src="FileBrowser_Annotated.png" alt="The Files window with the Upload, Paste Text and Download buttons" width="600">

2. **Drag and drop** files onto the `Structure Scene` or the `Files` window. A dashed frame highlights the drop target.

   <video src="Drag_and_Drop_recording.mp4" width="700" autoplay loop muted playsinline controls></video>

   Dragging `TiO2_rutile.vasp` onto the scene: while the file is over it, the scene shows the dashed drop frame; on release the file gets its own row in the Files window and is drawn straight away. (The pointer and the file label are drawn in for this recording.)

3. **Paste Text** — paste the contents of a file (or a database URL/ID) into the text box; see [Online Databases](#loading-structures/online-databases).

4. **From the command line, Python or an AI assistant** — the `crysviz` desktop app opens the files named on its command line, a Python `Viewer` loads files with `load()`, `crysviz-mcp` lets an MCP client such as Claude load them, and `#load-file=` / `#load-url=` routes load a file straight from a URL; see [Command Line, Standalone App & Python API](#loading-structures/CLI_OS).

CrysViz parses everything fully client-side — nothing is uploaded anywhere.

If a file cannot be read, a **This file could not be loaded** dialog says so (with a technical detail line where available). A file that loads but had to drop some data — for example a spin-polarised `aims.out` whose per-atom moments couldn't be read — shows a **Loaded with a warning** dialog instead.

> **Note:** Large `OUTCAR` files are parsed in a background worker (a progress overlay appears above about 8 MB), and every trajectory is held as a compact frame store, so a long MD run takes a fraction of the memory of one full structure per frame. The frames still have to fit in the browser's memory: a trajectory above Settings ▸ **Memory** ▸ **Trajectory memory** (2 GiB by default) asks which frames to load — every *n*th, the first ones, or all of them (see [Trajectory Player](#trajectories/trajectory-player)). On small devices, trimming an enormous trajectory before loading it can still help.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> opens the Files window; <kbd>Shift <span class="key-sep">+</span> "+"</kbd> jumps straight to [Add Structure](#loading-structures/add-atoms-structures), to build a structure instead of loading a file.
