# Sample files for the manual's walkthroughs

Each walkthrough in the manual links the file it uses. They are small, made for demonstration, and not research results.

| File | What it is | Used in |
|---|---|---|
| `C3N4.vasp` | oP28 C₃N₄ (C₁₂N₁₆, 28 atoms, *Pnnm*), the structure CrysViz opens with, copied from the app, POSCAR | Getting Started, Cell & Supercell, Distances & Angles, Selecting Atoms, Wyckoff Mode, Bond Histograms, Colour Maps, Export & Share |
| `SrB3C3_clathrate.vasp` | SrB₃C₃ clathrate (Zhu *et al.*, *Sci. Adv.* 6, eaay8361 (2020), doi:10.1126/sciadv.aay8361) | Coordination Polyhedra, Polyhedra List |
| `TiO2_rutile.vasp` | Rutile TiO₂ unit cell | Polyhedra Analysis, Colour Polyhedra by a Property |
| `CaTiO3_tilt_model.vasp` | **Model** CaTiO₃-like perovskite with *a*⁻*a*⁻*c*⁺ octahedral tilts, not a refined structure: Ti on the cubic grid (*a*<sub>p</sub> = 3.85 Å), each TiO₆ octahedron turned rigidly by its Glazer tilt (7° anti-phase about the first two pseudo-cubic axes, 8° in phase about *c*), each shared O at the mean of the positions its two octahedra give, Ca on the ideal A sites; written by a short Python script in the √2 × √2 × 2 setting doubled along *a* and *b* (Ca₁₆Ti₁₆O₄₈, 80 atoms) | Colour Polyhedra by a Property |
| `TiO2_rutile_charges.cif` | Rutile TiO₂ in P1 with formal charges (`Ti4+`, `O2-`) | Colours, Bonds & Atom Styling (atom labels and charges), Selection Inspector |
| `quartz_errors.cif` | α-quartz (*P*3₂21) with standard uncertainties on the cell and coordinates (demonstration values) | Errors from CIF Files (Parameters) |
| `NaCl_rattled.vasp` | Rock-salt NaCl with every atom displaced by up to 0.03 Å | Symmetry Refinement |
| `Si_strained.vasp` | Diamond Si stretched by 8 % along *c* | Structure Comparison |
| `Si_vacancy_POSCAR.vasp` | 3 × 3 × 3 Si supercell with one vacancy (215 atoms) | Focus Regions |
| `Si_traj.xyz` | 12-frame extended XYZ of an 8-atom Si cell with forces | Force Vectors |
| `MnO_AFM2.mcif` | MnO, 2 × 2 × 2 conventional cell with type-II antiferromagnetic order (±4.58 μB) | Spin Vectors |
| `Si_model_CHGCAR` | **Model** charge density of Si (40³ grid) built from Gaussian atom and bond charges, not DFT | Charge Density, Crystal Planes |
| `Si_ELFCAR` | **Model** ELF of Si (40³ grid) built from Gaussians on the bonds, not DFT | Electron Localisation |
| `Cu3Au.vasp` | Cu₃Au (L1₂) unit cell | EOS Fitting, The Atomistic Window, Relaxation & MD |
| `Cu3Au_EOS.dat` | Energy–volume–pressure scan of Cu₃Au computed with ASE's EMT potential | EOS Fitting |
| `Cu3Au_vcrelax_EMT.geom` | Variable-cell relaxation of a strained, rattled 2 × 2 × 2 Cu₃Au supercell (ASE EMT), CASTEP `.geom` | Lattice Analysis, Trajectory Player |
| `Cu3Au_phonopy/` | phonopy run for Cu₃Au with ASE EMT forces: `band.yaml` (with eigenvectors), `phonopy.yaml`, `total_dos.dat` | Phonons |
