# Simulations: Relaxation & Molecular Dynamics

Beyond just viewing existing trajectories, CrysViz can *compute* new ones. In **Relax** or **MD** mode, it runs a structural relaxation or molecular dynamics simulation and streams the resulting frames straight into the trajectory player as it computes — every step is stored, so the finished run is a fully browsable trajectory, not just an end result.

Both modes run on whichever machine-learned interatomic potential you've selected in the potential picker. Pick and configure that first — the options (the in-browser NEP and PET-MAD potentials, or an external ASE backend), their trade-offs, and the accuracy caveats are all covered on the [MLIPs](#simulations/mlips) page. This page covers only the relaxation and MD **parameters**.

## Relaxation parameters

The **Geometry optimization** card exposes four numeric fields:

| Field | Default | Meaning |
| --- | --- | --- |
| Max steps | 200 | Upper bound on optimiser iterations |
| Force tol | 0.01 eV/Å | Stop once the maximum force drops below this |
| Target P | 0 GPa | Target pressure for variable-cell relaxation |
| Stress tol | 0.2 GPa | Stop once stress is within this of the target |

An **EFS** card above it shows the current energy/atom, max force, and pressure for the loaded structure — click it to (re)compute those values on demand. Use **Append** to continue relaxing from the current end of the trajectory, or **New** to start a fresh relaxation from the currently selected frame (this creates a new, separate trajectory in the file browser rather than overwriting the original).

## Molecular dynamics parameters

The MD card exposes:

| Field | Default | Meaning |
| --- | --- | --- |
| Steps | 500 | Number of MD steps to run |
| timestep (fs) | 1.0 | Integration timestep |
| Temperature | 300 K | Thermostat target temperature |

MD in CrysViz is **NVT only** — there's no volume/pressure control for MD (the pressure field is present but disabled). The thermostat is a velocity-rescaling scheme with a fixed coupling time, not user-adjustable.

An optional **Simulated Annealing** section ramps the target temperature over the run instead of holding it fixed: set a start temperature (**Tmin**, default 100 K), a peak temperature (**Tmax**, default 1200 K), and what fraction of the run the peak occurs at (**Peak at %**, default 30). The temperature follows a smooth ramp up to the peak and back down.

A live monitor plots step, current and target temperature, and total/potential/kinetic energy as the run progresses.

## How to use it

1. Load a starting structure.
2. Pick and load a potential in the **Choose potential** picker — see [MLIPs](#simulations/mlips).
3. Switch to **Relax** or **MD** mode.
4. Set your parameters and start the run — frames stream into the trajectory player as they're computed, with live energy/force/temperature updates.

> **Note:** The in-browser potentials stay entirely local; only the ASE backend path sends structure data to a server — see [MLIPs](#simulations/mlips) and the storage/privacy notes in [Sharing, Export & Storage](#sharing-export/storage-privacy). For truly live, external simulations (not driven from within CrysViz itself), see [Live MD Streaming](#simulations/live-streaming).

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> jumps to the Trajectory panel where streamed frames land; the Backend/Atomistic panel itself has no dedicated shortcut yet.

<img src="atomistic_panel.png" alt="The Atomistic panel: geometry optimization and rattle" width="400">
