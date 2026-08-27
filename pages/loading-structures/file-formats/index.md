# Supported File Formats

## List of Supported File Formats

CrysViz reads structure, trajectory, force, spin, and stress data directly in the browser. .

| Source | File | What you get |
| --- | --- | --- |
| VASP | `POSCAR` | Structure only |
| VASP | `OUTCAR` | Structure, forces, and spin for the full MD/relaxation trajectory |
| Quantum Espresso | Input file | Structure only |
| Quantum Espresso | `vc-relax` output | Structure, forces, stress, and spin for the full trajectory |
| Quantum Espresso | `relax` output | *Under development* |
| Quantum Espresso | `md` output | Experimental |
| CIF | `.cif` / `.mcif` | Structure (incl. fractional site occupancies), via CrysViz's built-in CIF reader |
| Extended XYZ | `.xyz` / `.exyz` | Experimental |
| Fields | `.cube` or `CHGCAR` | Structure and volumetric fields (extension to ELFCARs planned) |
| FHI-AIMS | `geometry.in` | *Under development* |
| Multiple | `.res` files | *Under development* |
| CrysViz | `.crysviz` | Our own file format (human readable): full CrysViz state with orientation, color, bond settings, and more |

> **Note:** A CIF with **partial occupancies** loads as a disordered structure — CrysViz keeps the occupancies and draws the empty fraction of each site as a vacancy. You can view and style it freely, but molecular dynamics, relaxation, and polyhedra need one definite species per site; use **Order Structure** to build an ordered approximation first (see [Add Atoms & Structures](#loading-structures/add-atoms-structures) and [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell)).

## How to load a file

CrysViz offers a range of options to open structure or molecule files:

1. **Open the structure input panel** from the toolbar and select a file from your computer. 

   <img src="FileBrowser_Annotated.png" alt="CrysViz Panel Structure" width="600">

2. **Drag and drop** a file onto the `Structure Scene` or the `File Browser` panel. A geen frame will appear to show that the file can be dropped.

   <video src="Drag_and_Drop_recording.mp4" width="700" autoplay loop muted playsinline controls></video>

   

CrysViz parses everything fully client-side — nothing is uploaded anywhere.

> **Note:** Very long MD trajectories can exceed your browser's available memory. If a large `OUTCAR` fails to load, try trimming it first.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> opens the Files panel; <kbd>Shift <span class="key-sep">+</span> "+"</kbd> (or <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> "+"</kbd>) jumps straight to [Add Structure / Add Atoms](#loading-structures/add-atoms-structures) if you'd rather build one than load a file.
