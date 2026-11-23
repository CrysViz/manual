# Basics: Introduction

`CrysViz` is a light-weight, browser-based crystal structure visualisation and analysis tool with on-device rendering, developed by **[Florian Trybel](https://github.com/ftrybel)**, **[Abhijith S Parackal](https://github.com/Abhivega)**, **[Oscar Bulancea-Lindvall](https://github.com/oscarlindbul)**, **[Henricus R.A. ten Eikelder](https://github.com/RicktenE)**, and **[Rickard Armiento](https://github.com/rartino)** from Linköping University, Sweden. It is free software under the AGPL-3.0 licence; the source code lives at [github.com/CrysViz/crysviz](https://github.com/CrysViz/crysviz) and the app runs at [crysviz.org](https://crysviz.org).

**What does browser-based mean?** `CrysViz` is written in `HTML` and `JavaScript` and calls a range of `WebAssembly (WASM)` modules — all **running in the browser** like any other website. The rendering and every calculation run **on the user's own device**. This lets `CrysViz` run on **any device** with a web browser — notebooks, tablets, phones — while **no data is sent to a server or leaves the device in any other way** (the few opt-in exceptions are listed in [Storage & Privacy](#sharing-export/storage-privacy)). It also means that **performance depends strongly on the device** and browser; Firefox and Chrome currently work best. The interface adapts to the window size: on narrow windows the left panel becomes a slide-in sheet behind a **☰** button, and on phone-sized screens floating windows are tucked into the docks — see [Windows, Docking & Layout](#basics/panels-layout).

## Key Features
- No backend required; runs entirely in the browser, no data leaves the machine. Runs on nearly every device (including smartphones and tablets) and in every modern browser.
- Reads input and output files from VASP, Quantum ESPRESSO, CASTEP, FHI-aims and ASE, plus CIF/mCIF, XYZ, SHELX/AIRSS `.res`, Gaussian cube, and phonopy files — the format is recognised from the file contents, with the name only as a tie-break (CHGCAR vs ELFCAR).
- Visualisation of atoms, bonds, hydrogen bonds, polyhedra, charges, and disordered (partially occupied) sites.
- Measure distances and angles directly in the 3D view — with their errors for a CIF that gives standard uncertainties — and inspect any selection of atoms in the Selection Inspector.
- Custom bond lengths, with the optional ability to display bonded neighbours outside the unit cell, and a VESTA-style adjustable cell boundary.
- Customisable colour schemes: per element, per atom, per bond, or by force magnitude and bond length through scientific colour maps.
- Forces and spins directly from calculation output, with spin reference frames, and dynamic replay of relaxations and MD trajectories — including very large OUTCARs, which are streamed in the background.
- Volumetric fields: charge density, ELF, and wavefunctions from a WAVECAR, with isosurfaces, cross-sections on crystal planes, and derived (combined) fields.
- Symmetry analysis, symmetrisation, symmetry-locked (Wyckoff) editing, and asymmetric-unit display, powered by Moyo WASM.
- Relaxations and molecular dynamics (NVT/NPT) directly on the device with the NEP89 (up to 15,000 atoms) or PET-MAD (up to 1,000 atoms) machine-learned potentials, with a warning about their accuracy limits.
- Optional compute server: relaxations, MD, EOS scans and the phonon mode map with ASE calculators on a machine of one's own — MACE-MPA-0 by default, or other models such as Orb, SevenNet, CHGNet, uPET or GFN2-xTB; the runs land as Files rows for the trajectory player, like the in-browser ones.
- Analysis windows: bond-length, coordination-number, force and polyhedra histograms, polyhedra connectivity and inspection, lattice-parameter analysis of trajectories, and structure overlay/comparison.
- Equation of state fitting (3rd-order Birch–Murnaghan), computed from a loaded dataset or directly from a potential.
- Phonon band structures and DOS from phonopy, with mode animation.
- Symmetry-restricted energy landscapes (*c.f.* https://arxiv.org/abs/2602.02237).
- Export to POSCAR, CIF (P1 or symmetrised), CASTEP, FHI-aims and Quantum ESPRESSO, publication-quality PNG and editable SVG images, share links (optionally password-protected), an embeddable widget mode, and a Python API.
- Almost everything above can be driven from the keyboard — see [Keyboard Shortcuts](#basics/keyboard-shortcuts), or press <kbd>Shift <span class="key-sep">+</span> H</kbd> any time to bring up the full, customisable list.

> **Note:** Loading large trajectories, running MD with machine-learned potentials, and activating ray or path tracing create a high computational load. Depending on the device, `CrysViz` may freeze for a few seconds on execution of some commands. `CrysViz` is under active development and gets more performant step by step, but some advanced features will always require a sufficiently strong processor, GPU, and RAM.
