# Backend & Compute: Connecting an ASE Backend

When a structure is too large for the in-browser NEP potential, **Relax** mode can hand the job to a backend server instead — a small Flask + Socket.IO service that runs the calculation with [ASE](https://wiki.fysik.dtu.dk/ase/) and streams results back into CrysViz.

## What the bundled backend actually runs

As shipped, the reference `backend/server.py` is wired to a single fixed calculator: **MACE-MPA-0** (medium size), loaded via ASE's `mace_mp` calculator. It is not a dropdown of interchangeable calculators (no in-app MACE/VASP/QE picker) — the calculator is a server-side configuration choice, made by whoever is running the backend, not something you select per-run in CrysViz. If you're hosting your own backend, you can wire it to a different ASE-compatible calculator, but that's a code/config change on the server, outside the CrysViz UI itself.

- **Relaxation**: the server builds an ASE `Atoms` object, wraps it in a cell filter for variable-cell relaxation, and runs `BFGS` until forces converge below your tolerance. Every optimiser step streams back live (position/lattice/stress updates), so you watch the relaxation happen in the trajectory player as it computes — not just at the end.
- **MD**: not implemented for the ASE path yet. Starting MD with ASE selected shows a message that server-side MD isn't wired up in this UI — use the NEP potential for MD (see [Relaxation & Molecular Dynamics](#simulations/relaxation-md)).
- The default connection target is a backend running on `localhost:5001`; connecting to a remote backend requires that server to be reachable from your browser.

## How to use it

1. Switch to **Relax** mode in the Backend panel.
2. Set the potential toggle to **ASE**.
3. Click **Connect** — CrysViz opens a Socket.IO connection to the configured backend address.
4. Set your relaxation parameters (max steps, force tolerance, target pressure, stress tolerance) and start the run. Frames stream back as the optimiser iterates.
5. **Disconnect** when you're done, or if you want to switch back to the in-browser NEP potential.

> **Note:** Only connect to a backend server you trust — a connected ASE backend receives your structure's atomic positions, species, and lattice. See [Storage & Privacy](#sharing-export/storage-privacy) for the full picture of what CrysViz does and doesn't send.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> jumps to the Trajectory panel where the streamed relaxation frames land.

<img src="atomistic_panel.png" alt="Selecting the ASE potential in the Atomistic panel" width="400">
