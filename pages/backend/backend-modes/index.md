# Backend & Compute: Backend Modes

CrysViz has five modes, switchable from the Backend panel. They mostly give access to the same viewer, but change what compute is available:

- **Viz** — pure visualisation. You can still build and download supercells in POSCAR format. No calculations run.
- **Symmetry** — symmetry analysis and refinement using the Moyo WASM module. Runs entirely in your browser; no data is sent anywhere. See [Symmetry Analysis](#symmetry/symmetry-refinement).
- **Relax** — structure relaxation. Choose **NEP** (runs in-browser) or **ASE** (sends the structure to a backend server). See [Connecting an ASE Backend](#backend/ase-backend).
- **MD** — molecular dynamics. Only the **NEP** potential runs MD today; selecting ASE and pressing start shows a message that server-side MD isn't wired up in the UI yet.
- **Live** — streams a molecular dynamics trajectory in real time from an external script over a raw WebSocket connection, bypassing the normal file-load pipeline entirely. See [Live MD Streaming](#simulations/live-streaming).

## Choosing a potential: NEP, PET-MAD & ASE

Inside **Relax** and **MD**, a **Choose potential** toggle switches between three options:

- **NEP** — the built-in **NEP89** machine-learned potential (from GPUMD), compiled to WASM and running entirely on-device. No network connection needed. This is the only option that works fully offline and is what powers MD today.
- **PET-MAD** — a second on-device machine-learned potential (an MLIP compiled to WASM). It also runs locally, but its model weights are downloaded once from a model host; a **model** selector picks the size (e.g. `pet-mad-xs`), and it can fall back from a GPU to a CPU backend automatically. Use it where it gives a better fit than NEP for your chemistry.
- **ASE** — hands the structure to a backend server over Socket.IO instead of computing locally. The server isn't a pick-a-calculator menu: as shipped, it's wired to a single fixed model (**MACE-MPA-0**, medium size) via ASE's `mace_mp` calculator, running on the machine hosting the backend. The architecture is generic ASE underneath, so a self-hosted backend could in principle be pointed at a different calculator, but that's a server-side configuration change, not something you pick from the CrysViz UI.

## Single-point energy (EFS)

Before committing to a full run, the **EFS** block computes a single-point **energy, forces and stress** for the current structure with the selected potential — reporting **energy / atom**, **max force** (eV/Å) and **pressure** (GPa). It's the quickest way to sanity-check a structure or compare potentials, and it works with the local NEP/PET-MAD potentials as well as the remote ASE backend.

## How to use it

1. Open the Backend panel from the toolbar (docked on the left by default).
2. Pick the mode that matches what you want to do.
3. For Relax/MD, choose NEP or ASE with the potential toggle before starting a run.
4. Click the **(i)** info button in the storage/backend panel for details on exactly when, if ever, data leaves your device in each mode.

> **Shortcuts:** The Backend/Atomistic panel itself has no dedicated open shortcut yet. Once a mode is running, related panels do: <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> (Trajectory), <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> K</kbd> (Symmetry), <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> R</kbd> (Forces), <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> N</kbd> (Spins).

<img src="atomistic_panel.png" alt="The Atomistic panel: potential (NEP / PET-MAD / ASE) and Relax / MD" width="400">
