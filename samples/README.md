# Sample files for the manual's walkthroughs

Each walkthrough in the manual links the file it uses. They are small, made for demonstration, and not research results.

| File | What it is | Used in |
|---|---|---|
| `C3N4.vasp` | oP28 C₃N₄ (C₁₂N₁₆, 28 atoms, *Pnnm*), the structure CrysViz opens with, copied from the app, POSCAR | Getting Started, Cell & Supercell, Distances & Angles, Selecting Atoms, Wyckoff Mode, Bond Histograms, Colour Maps, Export & Share |
| `SrB3C3_clathrate.vasp` | SrB₃C₃ clathrate (Zhu *et al.*, *Sci. Adv.* 6, eaay8361 (2020), doi:10.1126/sciadv.aay8361) | Coordination Polyhedra, Video Export & Showroom |
| `Fe3O4_magnetite.vasp` | Magnetite Fe₃O₄, conventional cubic spinel cell (Fe₂₄O₃₂, 56 atoms, *Fd*3̄*m*), built from the spinel positions with *a* = 8.396 Å and u(O) = 0.2549 (origin choice 2); Fe–O 1.89 Å (tetrahedral), 2.06 Å (octahedral) | Polyhedra List |
| `CaB6.vasp` | CaB₆ (*Pm*3̄*m*, *a* = 4.145 Å, B at (0.2016, 0, 0)), B₆ octahedron on the cell origin, Ca at the body centre | Coordination Polyhedra, Colour Polyhedra by a Property |
| `TiO2_rutile.vasp` | Rutile TiO₂ unit cell | Polyhedra Analysis, Colour Polyhedra by a Property, Symmetry Elements |
| `CaTiO3_tilt_model.vasp` | **Model** CaTiO₃-like perovskite with *a*⁻*a*⁻*c*⁺ octahedral tilts, not a refined structure: Ti on the cubic grid (*a*<sub>p</sub> = 3.85 Å), each TiO₆ octahedron turned rigidly by its Glazer tilt (7° anti-phase about the first two pseudo-cubic axes, 8° in phase about *c*), each shared O at the mean of the positions its two octahedra give, Ca on the ideal A sites; written by a short Python script in the √2 × √2 × 2 setting doubled along *a* and *b* (Ca₁₆Ti₁₆O₄₈, 80 atoms) | Colour Polyhedra by a Property |
| `TiO2_rutile_charges.cif` | Rutile TiO₂ in P1 with formal charges (`Ti4+`, `O2-`) | Colours, Bonds & Atom Styling (atom labels and charges), Selection Inspector |
| `quartz_errors.cif` | α-quartz (*P*3₂21) with standard uncertainties on the cell and coordinates (demonstration values) | Errors from CIF Files (Parameters) |
| `NaCl_rattled.vasp` | Rock-salt NaCl with every atom displaced by up to 0.03 Å | Symmetry Refinement |
| `Si_strained.vasp` | Diamond Si stretched by 8 % along *c* | Structure Comparison |
| `Si_vacancy_POSCAR.vasp` | 3 × 3 × 3 Si supercell with one vacancy (215 atoms) | Focus Regions |
| `Si_vacancy_hop.xyz` | 5-frame extended XYZ of a 2 × 2 × 2 Si cell with one vacancy (63 atoms); one neighbour moves in a straight line into the vacant site (made for the demonstration) | The Files Window (Average Structure) |
| `Si_traj.xyz` | 12-frame extended XYZ of an 8-atom Si cell with forces | Force Vectors |
| `MnO_AFM2.mcif` | MnO, 2 × 2 × 2 conventional cell with type-II antiferromagnetic order (±4.58 μB) | Spin Vectors |
| `Si_model_CHGCAR` | **Model** charge density of Si (40³ grid) built from Gaussian atom and bond charges, not DFT | Charge Density, Crystal Planes |
| `Si_ELFCAR` | **Model** ELF of Si (40³ grid) built from Gaussians on the bonds, not DFT | Electron Localisation |
| `Cu3Au.vasp` | Cu₃Au (L1₂) unit cell | The Atomistic Window, Relaxation & MD, Symmetry Elements, Cell, Supercells & Lattice Transforms |
| `Cu3Au_EOS.dat` | Energy–volume–pressure scan of Cu₃Au (L1₂, 4-atom cell) computed with ASE's EMT potential (ase 3.30): 12 cubic cells with volumes evenly spaced from 45.70 to 51.75 Å³, pressures −2.1 to +20.0 GPa; header `# Volume(A^3)  Energy(eV)  Pressure(GPa)` | EOS Fitting |
| `MgO.vasp` | Rock-salt MgO, conventional cubic cell (8 atoms), experimental *a* = 4.212 Å, POSCAR | EOS Fitting |
| `KCl_B1.vasp` | KCl, rock-salt (B1) structure, conventional cubic cell (8 atoms), *a* = 6.29 Å, POSCAR | EOS Fitting |
| `KCl_B2.vasp` | KCl, caesium-chloride (B2) structure, 2-atom cubic cell, *a* = 3.70 Å (a starting guess for the scan), POSCAR | EOS Fitting |
| `KCl_B1_B2_jump.geom` | **Model** EOS series through the B1 → B2 transition of KCl, put together rather than computed as one run: 12 frames in the 2-atom primitive cell from −2 to 20 GPa, taken from CrysViz's EOS ▸ Compute from potential with PET-MAD s (P min −2, P max 20, 12 points, from `KCl_B1.vasp` and `KCl_B2.vasp`): B1 up to 6 GPa (rhombohedral primitive cell, 60°, energy ÷ 4) and B2 from 8 GPa. Cells written exactly cubic or rhombohedral with the computed volumes, energies and pressures (isotropic stress); CASTEP `.geom` written with ASE | EOS Fitting |
| `Cu3Au_vcrelax_EMT.geom` | Variable-cell relaxation of a strained, rattled 2 × 2 × 2 Cu₃Au supercell (ASE EMT), CASTEP `.geom` | Lattice Analysis, Trajectory Player, Video Export & Showroom |
| `Cu3Au_phonopy/` | phonopy run for Cu₃Au with ASE EMT forces: `band.yaml` (with eigenvectors), `phonopy.yaml`, `total_dos.dat` | Phonons |
