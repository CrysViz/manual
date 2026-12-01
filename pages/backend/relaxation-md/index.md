# Atomistic & Compute: Relaxation & Molecular Dynamics

Beyond viewing existing trajectories, CrysViz can *compute* new ones. The **Atomistic** window runs a structural relaxation or a molecular dynamics simulation on the selected structure, and the resulting frames stream into a new trajectory row as it computes — every saved step is stored, so the finished run is a fully browsable trajectory, not just an end result.

The potential is picked first — **NEP** (the built-in NEP89, in the browser), **PET-MAD** (in the browser, weights downloaded once) or **ASE** (a compute server) — then the action, the **Relax** or **MD** tab. Both actions work with all three potentials: the optimiser and the integrator always run in the browser, and with ASE each step's energy, forces and stress come from the server. NEP takes up to 15,000 atoms and PET-MAD up to 1,000; the ASE server has no such limit. See [The Atomistic Window](#backend/backend-modes) for the potentials and [Connecting an ASE Backend](#backend/ase-backend) for the server.

## Relaxation

The **Geometry optimization** card has four fields and the **Relax** and **Stop** buttons:

| Field | Default | Meaning |
| --- | --- | --- |
| max steps | 200 | Upper bound on optimiser iterations |
| force tol | 0.01 eV/Å | Converged once the maximum force is below this… |
| target P | 0 GPa | …and the pressure is within the stress tolerance of this target |
| stress tol | 0.2 GPa | Pressure tolerance for the variable-cell relaxation |

Atoms and cell are relaxed together with the FIRE algorithm, whichever potential computes the forces. Each run creates a **new Files row** named `relax_<potential>_<name>` (e.g. `relax_nep_POSCAR`, `relax_ase_POSCAR`) holding the relaxation as a trajectory: the start, a frame every **Save every (steps)** of the MD card (4 by default) and the last step; the source structure is left untouched.

While it runs, the status line under **Choose potential** counts the steps, a progress bar under the buttons reads *Relaxation: step N (max 200) · max force … eV/Å, target 0.01*, and the window's title bar shows *Relax step N*. **Relax** is greyed out while it runs, as while an MD run or an EOS scan is going (see *One run at a time* below). **Stop** ends it after the current step and keeps the steps so far. The status line then reads *Converged after N steps.*, *Stopped after N steps, before converging.* (after **Stop**) or *Stopped after N steps (max steps), not converged.*

The **EFS** card above it computes a single-point energy, forces and stress for the selected structure on demand (click it): **energy / atom** (eV), **max force** (eV/Å) and **pressure** (GPa).

### Rattle

The **Rattle** card displaces every atom by a random Gaussian amount (**coordinate (Å)**, default 0.1) and optionally strains the cell by a random symmetric strain (**lattice (±%)**, default 2) — a quick way to kick a structure out of a saddle point before relaxing it. It changes the selected structure in place.

## Molecular dynamics

The MD card exposes:

| Field | Default | Meaning |
| --- | --- | --- |
| Steps | 500 | Number of MD steps to run |
| timestep (fs) | from the lightest element | 0.25 fs with hydrogen, ~1 fs for carbon-mass atoms, up to 2 fs for heavy elements |
| temperature (K) | 300 | Thermostat target temperature; the starting velocities are drawn at this temperature |
| pressure (GPa) | 0 | Barostat target (NPT only) |
| Save every (steps) | 4 | How often a frame is stored in the trajectory |

An **Ensemble** switch chooses **NVT** (*constant temperature — cell held fixed*) or **NPT** (*constant temperature and pressure — cell volume follows the target pressure (shape fixed)*). In NPT the cell is scaled uniformly: its volume follows the pressure, while its shape — the ratios of the lengths and the angles — stays as it was, so a hexagonal crystal keeps its *c*/*a*. A uniform scaling cannot lower the symmetry, so NPT works unchanged in [Wyckoff mode](#symmetry/wyckoff-mode). The thermostat is the Bussi–Donadio–Parrinello stochastic velocity rescaling (CSVR); the barostat is the isotropic stochastic cell rescaling of Bernetti & Bussi. Both sample the right ensemble whatever their coupling times. The barostat assumes a bulk modulus of 100 GPa, which sets how fast the volume responds, not where it settles.

The collapsible **Coupling times** section holds **thermostat τ (fs)** (default 20) and **barostat τ (fs)** (default 200, NPT only) — how fast T and P are corrected, not how accurate the run is (that is the timestep), as the line under them says. The barostat τ has to be at least 10× the thermostat τ, or the two fight each other: a smaller value turns that line into a warning (*barostat τ should be at least 10× the thermostat τ (≥ 200 fs) — the two will fight otherwise*), and the run then uses 10× the thermostat τ.

<img src="md_npt_card.png" alt="The MD card with NPT selected (marked 1) and the hint constant temperature and pressure — cell volume follows the target pressure (shape fixed); Steps 500, timestep 2, temperature 300, pressure (GPa) 0 (marked 2) and Save every 4; the open Coupling times section with thermostat τ 20 and barostat τ 200 (marked 3) and the line on what τ means; the closed Simulated Annealing section, start and stop" width="366">

**Simulated Annealing** — expanding this section switches it on (its header turns green and shows "on"). The temperature then ramps smoothly from the **temperature (K)** above up to **Tmax (K)** (default 1200) at **Peak at %** of the run (default 30), and back down to **Tmin (K)** (default 100).

**start** runs the simulation and **stop** ends it after the current step. The status line shows the step, the simulated time and the temperature against its target (*step 184 / 400 · t=368.0 fs · T=874 K → 900 K*; in NPT also the pressure and the volume, *P=… GPa · V=… A^3*), a progress bar under the buttons fills up (*MD: step 184 of 400 · 368.0 fs*), and the window's title bar shows the share done (*MD 46%*). The live temperature, energy and pressure curves are drawn in the [Trajectory window](#trajectories/trajectory-player)'s plot, which opens automatically: **T** with **T target**, **E tot** and **P**, one point per saved frame from the first saved step on. Each run creates a row `md_<potential>_<name>` — except that pressing **start** with the **last frame of an MD trajectory** selected **continues** that run from its stored velocities and appends to the same row. The run ends with *Finished at step N.*, or *Stopped at step N.* after **stop**, and its trajectory row is selected.

Everything a run was run with — steps, ensemble, potential, timestep, temperature or annealing schedule, thermostat and its τ, for NPT the pressure and the barostat with its τ, the atom count, the Wyckoff lock and the CrysViz version — is kept on its trajectory and listed in the Files window under **Parameters** ▸ **Run** (see [The Files Window](#loading-structures/files-window)); a relaxation's trajectory lists its settings and outcome there too. `.crysviz` sessions save it.

**One run at a time.** An MD run, a relaxation and an EOS scan with a potential run one at a time: while one is going, **start**, **Relax** and the EOS window's **Compute** are greyed out, also after switching between the **Relax** and **MD** tabs, and the running one's **stop** / **Stop** ends it. A single **EFS** is not held back. Other structures can be looked at meanwhile: the run carries on, keeping to its own structure and saving its frames to its own trajectory.

<!-- Not yet in CrysViz main (start velocities auto / at 2T, seed, bulk-modulus estimate, E cons and its drift, NPT Cell switch with shape + volume, one-run-at-a-time tooltips, live view paused): text kept for when these land.
An **Ensemble** switch chooses **NVT** (constant temperature, cell held fixed) or **NPT** (constant temperature and pressure). With NPT a **Cell** switch appears below it: **volume** scales the cell and keeps its shape (*cell volume follows the target pressure (shape fixed)*); **shape + volume** lets the cell's lengths and angles follow the pressure as well (*cell lengths and angles follow the target pressure (shape and volume)*), so a hexagonal crystal finds its own *c*/*a* and a sheared cell its angles. In [Wyckoff mode](#symmetry/wyckoff-mode) the cell keeps its crystal system either way. In a small cell the shape fluctuates visibly (the Atomistic help quotes about 0.1 Å in each length for 64 atoms of NEP89 silicon at 300 K), so lattice parameters are best averaged over tens of picoseconds. The thermostat is the Bussi–Donadio–Parrinello stochastic velocity rescaling (CSVR); the barostat is stochastic cell rescaling (Bernetti & Bussi; with **shape + volume**, the flexible-cell version of Del Tatto *et al.*). Both sample the right ensemble whatever their coupling times; the Atomistic window's help (ⓘ) lists the references.

The collapsible **Coupling and seed** section holds:

- **thermostat τ (fs)** (default 20) and **barostat τ (fs)** (default 200, NPT only; kept at least 10× the thermostat τ) — how fast T and P are corrected, not how accurate the run is (that is the timestep).

- **bulk modulus (GPa)** (NPT only) — the stiffness the barostat assumes. Left empty (*auto*), it is estimated when the run starts, from two extra force calls on the cell squeezed and stretched by 0.5 % in volume, so the cell settles in about the barostat τ whatever the material; a typed value is used as it is. If the estimate fails, the barostat falls back to 100 GPa.

- **seed** — the seed of the run's random numbers (the starting velocities and the thermostat's and barostat's noise). Left empty (*random*), each run draws one. The result line names it: typed back in, with the same settings, potential and CrysViz version, it repeats the run exactly.

**start velocities.** Atoms at an energy minimum pass about half of the kinetic energy they are given to potential energy within a few femtoseconds. Drawn at the target temperature T, a run from a relaxed or ideal structure drops to about T/2, and the thermostat has to heat it back while E tot climbs; drawn at **2T**, it lands near T at once. **auto** (the default) draws at 2T when the largest force on the starting structure is below 0.05 eV/Å — a relaxed structure — and at T otherwise, since away from a minimum the excess potential energy heats the run by itself and 2T would overshoot. Either way the first few femtoseconds swing while all vibrations start in phase, so the first few hundred femtoseconds are best left out of averages. **Continue MD** keeps the trajectory's own velocities.

The run ends with *Finished at step N.*, or *Stopped at step N.* after **stop**, followed by what it takes to judge and to repeat it: the **seed**, the drift of the conserved energy (*Seed 2909837378 · E cons drift −0.0052 meV/atom/ps.*) and, for NPT, the bulk modulus the barostat used (*barostat K … GPa (estimated)*, *(entered)*, or *(default; the estimate failed)*). **E cons** is the total energy minus the energy the thermostat and barostat exchanged with the atoms. With a thermostat the total energy is free to change, the conserved energy is not: E tot and E cons start from the same point at step 0, and E cons stays flat when the timestep is sound. Its drift — the slope of a straight line through it — is well below 1 meV/atom/ps for a solid run with a good timestep; a larger slope means the timestep is too large. The plot draws E cons as a dashed line next to E tot.
-->

**Memory.** An MD run keeps every saved frame in memory, about 48 bytes per atom and frame for the positions and forces (the velocities are kept on the last frame only, which is all **Continue MD** needs). A run whose frames would pass the trajectory memory limit (Settings ▸ **Memory**, 2 GiB by default) asks before it starts, in the **MD run above the memory limit** dialog: save every *n*th step instead,<!-- Not yet in CrysViz (frames on disk need more testing): "keep the frames on disk," --> raise the limit, or run anyway — see [Trajectory Player](#trajectories/trajectory-player). A structure too large for the potential is refused before that question.

The potential is evaluated off the main thread where the browser allows it — NEP and PET-MAD in a background worker, ASE on its server — so the interface stays responsive during a run.

<img src="atomistic_md.png" alt="The Atomistic window during an NVT run: the title bar shows MD 46%, the status line step 184 / 400 · t=368.0 fs · T=874 K → 900 K, the accuracy warning and the NEP high-pressure warning for the structure's pressure of 6 GPa, the MD card with Steps 400, timestep 2, temperature 900, the closed Coupling times and Simulated Annealing sections, stop active and the progress bar MD: step 184 of 400 · 368.0 fs" width="380">

<img src="atomistic_panel.png" alt="The Atomistic window on the Relax tab: potential picker with the accuracy warning, EFS, Geometry optimization with Relax and Stop, and Rattle" width="392">

## Symmetry and disorder

- A structure locked in [Wyckoff mode](#symmetry/wyckoff-mode) stays in its space group: relaxation, MD and rattle all symmetrise positions, forces and strain. Under the lock MD symmetrises the starting velocities as it does the forces, and counts the temperature over the free coordinates of the orbits instead of over all atoms.
<!-- Not yet in CrysViz main (MD velocities per orbit, vacancy refusal under the Wyckoff lock): "Under the lock each orbit of equivalent atoms moves as one, so MD draws the starting velocities per orbit (one particle of the orbit's total mass), and the temperature is counted over the orbits' free coordinates less the translations the space group allows; a structure in P1 gives the same with and without the lock."
- MD and relaxations refuse a structure with vacancies (`Va`) under the Wyckoff lock, which they cannot keep on their Wyckoff positions: *This structure has vacancies (Va) with the Wyckoff lock on, which MD and relaxations cannot keep on their Wyckoff positions. Resolve the vacancies in a supercell first (Order structure), or turn the Wyckoff lock off.* -->
- A structure with fractional occupancies cannot be represented by an interatomic potential: the Atomistic window is greyed out until an ordered approximation is built with **Order Structure** (see [Cell, Supercells & Lattice Transforms](#loading-structures/cell-supercell)).

## How to use it

1. Load a starting structure and open the **Atomistic** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>).
2. Pick **NEP**, **PET-MAD** or **ASE** under **Choose potential**.
3. Choose the **Relax** or **MD** tab, set the parameters, and click **Relax** or **start** — frames stream into a new row, with live energy, force, pressure and temperature updates. Only one such run goes at a time.
4. Inspect the result in the [Trajectory window](#trajectories/trajectory-player), or compare it with the start structure in [Structure Overlay & Comparison](#analysis/structure-comparison).

> **Note:** NEP and PET-MAD runs stay entirely on the device (PET-MAD only downloads its model weights). Only the ASE backend sends structure data, to the server it is connected to — see [Storage & Privacy](#sharing-export/storage-privacy).

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd> opens the Atomistic window; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> jumps to the Trajectory window where the frames land.

## Walkthrough: relax a distorted structure with NEP

A relaxation moves the atoms — and, with these settings, the cell — downhill in energy until the forces and the stress are close to zero.

Sample file: <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>.

1. Load `Cu3Au.vasp` and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>: the **Atomistic** window opens with **NEP** and **Relax** selected. To give the relaxation something to do, distort the ideal structure: in the **Rattle** card tick **lattice (±%)** ① and click **Rattle** ②. Every atom is shifted by a random amount (Gaussian, 0.1 Å per direction) and the cell is strained by up to ±2 %, in place. Then click the **EFS** card ③: the energy per atom has risen from −4.208 eV for the ideal cell (see [The Atomistic Window](#backend/backend-modes)) to *-4.129250 eV*, the largest force is *1.79481 eV/Å* and the pressure *6.93 GPa*. The rattle is random, so the numbers differ from run to run. Because the pressure is now above 5 GPa, an orange warning appears under the accuracy warning: *The structure's pressure 6.9 GPa. For pressures above 5 GPa, PET‑MAD models are recommended.* (see [The Atomistic Window](#backend/backend-modes)); it disappears again once the relaxation has brought the pressure down.

   <img src="wt_relax_1.png" alt="The Atomistic window on the Relax tab: the accuracy warning and the NEP warning for the structure's pressure of 6.9 GPa, lattice (±%) ticked and marked 1, Rattle marked 2, and the EFS card of the rattled cell marked 3, with energy per atom -4.129250 eV, max force 1.79481 eV/Å and pressure 6.93 GPa" width="392">

2. Click **Relax** ④ at the bottom of the **Geometry optimization** card. NEP's FIRE optimiser moves atoms and cell together; while it runs, **Stop** is active and a progress bar under the buttons follows the step and the largest force. The status line under **Choose potential** soon reads *Converged after 53 steps.*: the largest force is below **force tol** (0.01 eV/Å) and the pressure is within **stress tol** (0.2 GPa) of **target P** (0 GPa). The EFS card now shows *-4.209017 eV*, *0.00885 eV/Å* and *-0.02 GPa* — slightly lower in energy than the ideal cell, because the cell has also relaxed to NEP's own equilibrium volume, 51.67 Å³ instead of the file's 50.99 Å³.

   <img src="wt_relax_2.png" alt="The Atomistic window after the run: the status Converged after 53 steps, the accuracy warning without the high-pressure warning, the EFS card with -4.209017 eV, 0.00885 eV/Å and -0.02 GPa, and the Relax button of the Geometry optimization card marked 4" width="392">

   The run is a new Files row, `relax_nep_Cu3Au.vasp`, with 15 frames (the start, one every 4 steps and the last step), and the **Trajectory** window opens above the Atomistic window. Its plot shows the relaxation step by step, one plot per quantity, each labelled with its unit and with its smallest and largest value on the axis: **E tot** drops steeply over the first steps and levels off at −16.84 eV for the 4-atom cell, **mean |F|** falls from 0.65 to 0.01 eV/Å, and **P** falls from 5.0 GPa, overshoots to −1.4 GPa at step 24 and settles at 0. The `Cu3Au.vasp` row keeps the rattled structure.

   <img src="wt_relax_3.png" alt="The Files window with the new relax_nep_Cu3Au.vasp row (15 frames) and the Trajectory window with three stacked plots against the relaxation step: E tot (eV) from −16.68 to −16.84, mean |F| (eV/Å) from 0.65 to 0.01, and P (GPa) between 5.0 and −1.4" width="392">

## Walkthrough: run NVT molecular dynamics with NEP

Molecular dynamics (MD) follows the atoms' motion in small time steps at a finite temperature. In the **NVT** ensemble the number of atoms *N*, the cell volume *V* and the temperature *T* are held constant: a thermostat keeps *T* near the target by rescaling the atoms' velocities (stochastic velocity rescaling with a coupling time of 20 fs).

Sample file: <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>.

1. A 4-atom cell is too small for MD: every atom would move in step with its own periodic images, and the temperature of so few atoms fluctuates wildly. Build a bigger cell first. Load `Cu3Au.vasp` again (the Rattle above changed the first copy), press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> X</kbd> to open **Cell & Supercell**, type `3` in the three **Supercell** boxes ① and click **Apply** ②. The formula box now reads *Au₂₇Cu₈₁ (108 Atoms)*.

   <img src="wt_md_1.png" alt="The Cell & Supercell window with the three Supercell boxes set to 3 and marked 1, and Apply marked 2" width="392">

2. In the Atomistic window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>) click **MD** ③. Keep **NVT** (*constant temperature — cell held fixed*), set **Steps** ④ to 400 and **temperature (K)** ⑤ to 900. The **timestep (fs)** defaults to 2 fs for these heavy atoms and **Save every (steps)** to 4, so the run covers 0.8 ps and stores 101 frames.

   <img src="wt_md_2.png" alt="The Atomistic window on the MD tab: MD marked 3, NVT selected with the hint constant temperature — cell held fixed, Steps 400 marked 4, timestep 2, temperature 900 marked 5, pressure 0, Save every 4, the closed Coupling times and Simulated Annealing sections, and start marked 6" width="380">

3. Click **start** ⑥. The status line counts the steps (*step 184 / 400 · t=368.0 fs · T=874 K → 900 K*), the progress bar under the buttons and the title bar (*MD 46%*) show how far the run is (as in the picture under *Molecular dynamics* above), and the Trajectory window plots **T** with **T target**, **E tot** and **P** live, each in its own plot. The run ends with a row `md_nep_Cu3Au.vasp` of 101 frames and the line *Finished at step 400.* The starting velocities are random, so the curves differ from run to run; the numbers below are those of the run in the pictures.

   The atoms start on their ideal sites, where every force vanishes, with velocities drawn at the target temperature. About half of that kinetic energy soon turns into potential energy: **T**, 895 K at the first saved step (step 4), falls to 550 K at step 20 while all vibrations swing in phase, is back above 800 K by step 36, and from step 100 on fluctuates between about 785 and 1075 K around the target (922 K on average) — normal for 108 atoms. **E tot** (kinetic plus potential energy) climbs from −441.4 eV to about −429 eV meanwhile: the thermostat puts back the energy the atoms need to reach 900 K. **P** climbs from 3.4 to about 8 GPa (between 6.8 and 9.7 GPa from step 100 on): at fixed volume the thermal expansion shows up as pressure (**NPT** would let the cell expand instead). With the structure's pressure above 5 GPa, the NEP high-pressure warning appears under the potential picker (*The structure's pressure 7.5 GPa. …*): for production work at these pressures PET-MAD is the better choice.

   <img src="wt_md_3.png" alt="After 400 NVT steps at 900 K: the md_nep_Cu3Au.vasp row with 101 frames, the Trajectory window with the font-size slider at 11 px and stacked plots of T (K, with T target) between 550 and 1073, E tot (eV) between −441 and −424 and P (GPa) between 3.4 and 9.7 against the step, and the Atomistic window with Finished at step 400. and the warning for the structure's pressure of 7.5 GPa" width="380">

   Files ▸ **Parameters** ▸ **Run** lists what the run was run with: the steps, *NVT*, *NEP89*, the 2 fs timestep, 900 K, the thermostat with τ = 20 fs, 108 atoms, the Wyckoff lock (off) and the CrysViz version (see [The Files Window](#loading-structures/files-window)).

   The picture below puts the first and the last frame side by side. At frame 101 each atom is on average 0.25 Å (at most 0.51 Å) away from its position in frame 1, so the straight rows of the ideal crystal are blurred. That is thermal vibration — the nearest-neighbour distance is 2.62 Å, and no atom has left its site. Accordingly, **≡ ▸ Average Structure** in the Files window averages the 101 frames without a warning (see [The Files Window](#loading-structures/files-window)).

   <img src="wt_md_4.png" alt="The 3D view at frame 1 (the ideal 3×3×3 Cu3Au supercell) and at frame 101 (the same atoms displaced by thermal motion at about 900 K)" width="778">
