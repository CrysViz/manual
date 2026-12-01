# Atomistic & Compute: The Atomistic Window

The **Atomistic** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>) is where CrysViz computes energies, forces and stresses, relaxes structures and runs molecular dynamics. It has three parts, top to bottom: the **Choose potential** picker with the accuracy warning and the controls of the chosen potential, the **Relax | MD** tabs, and the cards of the chosen tab.

## Choosing a potential: NEP, PET-MAD & ASE

The potential is picked first; it stays selected when switching between Relax and MD, and it is also what [Order Structure ▸ Compare Energy](#loading-structures/cell-supercell), [EOS ▸ Compute from potential](#analysis/eos-fitting) and the (experimental) [phonon mode map](#analysis/phonons) compute with. Each of those windows names it, with its model, in a line such as *Runs with **NEP** — NEP89 … Change it in the Atomistic window.*

- **NEP** — the built-in **NEP89** neuroevolution potential (from GPUMD, compiled to WebAssembly), covering 89 elements. It runs entirely on the device, needs no download and works offline. It is the smallest and fastest of the three, the quickest choice for MD on large cells, and the least accurate.
- **PET-MAD** — a Point Edge Transformer trained on the MAD dataset (PBEsol, 85 elements), run on the device by mlip.cpp compiled to WebAssembly. Its weights are downloaded once and then cached by the browser. Its controls are described below.
- **ASE** — any ASE calculator on a server run on a machine of one's own, `crysviz-mlip-server` from the `crysviz` Python package: MACE-MPA-0 by default, or full models such as PET-MAD, Orb or SevenNet in PyTorch on the CPU or GPU. **server** holds its address, **Connect** / **Disconnect** and a status line follow, a **model** menu appears when the server offers several models, and the **example servers** link leads to ready servers for the common universal potentials. See [Connecting an ASE Backend](#backend/ase-backend).

### The PET-MAD controls

- **model** — **PET-MAD xs (17 MB)** is fast; **PET-MAD s (100 MB)** is more accurate and slower. The line below the menu describes the selected model, e.g. *17 MB · BSD-3-Clause · built in, Hugging Face*.
- **from a link…** — adds other PET models. It opens a box for *a link to a .gguf model or a catalogue .json* and an **Add** button. A catalogue is a list of models someone hosts (for example PET-MAD-XS models fine-tuned for particular materials); its models join the menu as a group, with what each was trained for, its DFT reference and how to cite it. A single `.gguf` link joins the menu under *Links* and loads at once. The link may be a direct link or the page of a file on Hugging Face, GitHub, GitLab or Dropbox, and the server must allow downloads from other websites (CORS). Added catalogues and links are remembered in this browser; **forget**, next to the model's description, removes a catalogue (with all its models) or a link from the menu again.
- **backend** — **cpu**, **auto** or **webgpu** (the graphics card). If WebGPU fails to start, PET-MAD falls back to the CPU.
- **Load model** — downloads and loads the model ahead of the first computation (otherwise the first EFS, relaxation or MD run does it). The loading bar under the potential picker shows the download.
- **local .gguf** — loads a model file from the computer instead.
- **multi-threaded** — lets the cpu backend use several cores. This needs a cross-origin isolated page, so switching it on or off reloads CrysViz; because a reload loses the loaded structures,<!-- Not yet in CrysViz (Keep structures after reload needs more testing): "(those not kept by Settings ▸ Storage ▸ **Keep structures after reload**, see [Storage & Privacy](#sharing-export/storage-privacy))" --> calculations still running and results not yet downloaded, CrysViz asks first. The box is greyed out where the page cannot be isolated (multi-threading needs https or `localhost`) and ticked and locked where the page already is.
- **threads** — how many cores the multi-threaded build uses: **auto** times all cores, one core and half of them on the first evaluation of each system size and keeps the fastest; a number leaves cores free for other work. It is greyed out until **multi-threaded** is on, and with the **webgpu** backend.
- The status line reads *PET-MAD: not loaded* until a model is loaded, and then names it with where it runs, e.g. *PET-MAD ready: pet-mad-xs.gguf (cpu, 1 thread, worker)* — *worker* means the evaluations run in a background thread, so the interface stays responsive.

A fine-tuned model still runs for elements outside the ones it was trained for; the status line says when the structure has such elements, since the results for them are an extrapolation. An element the model has no parameters for at all stops the run with *… has no parameters for …*.

<img src="pet_link.png" alt="The PET-MAD model menu set to from a link…, with the link box (placeholder: link to a .gguf model or a catalogue .json), the Add button and the hint that the server must allow downloads from other websites (CORS)" width="352">

### Size limits

The in-browser potentials run as WebAssembly with a fixed memory ceiling: **NEP** takes up to 15,000 atoms and **PET-MAD** up to 1,000 atoms. A larger structure is refused before anything starts, with a message such as *NEP runs in the browser and is limited to 15,000 atoms; this structure has …. Use a smaller cell or the ASE backend.* (for PET-MAD: *… Use a smaller cell, NEP or the ASE backend.*); the message also shows as soon as the window opens on such a structure. The other windows that compute with the potential check the same limit before they start: an EOS scan, the phonon mode map's scan supercell (whose size the window marks when it is over) and Order Structure's **Compare Energy**. Larger cells can still be built, viewed and played back; for energies, relaxation or MD on them, a smaller cell or an ASE server is needed. The ASE backend has no limit in the browser.

### Accuracy warning

The potentials are approximations to DFT — machine-learned, or semi-empirical for xTB on an ASE server — and their errors grow for structures unlike their training data: unusual compositions or coordinations, high pressures or temperatures, defects, surfaces, molecules. The built-in models are deliberately small enough to run in a browser. A yellow warning under the potential picker says so — *Machine-learned potentials come with their own errors, which can be large for structures unlike their training data. Check the results that matter against DFT before using them in production runs.* — and the EOS, Order Structure and phonon mode-map windows carry the same warning. With ASE it adds *How accurate it is depends on the model the server runs.* Different models are fitted to different DFT data with different energy references, so energies are only comparable within one model.

**Collapse** folds the warning to a small orange **⚠** in every window; clicking the **⚠** shows it again. Settings ▸ Warnings ▸ **Collapse potential accuracy warning** does the same.

**NEP at high pressure.** NEP89 is not reliable at high pressure. With **NEP** selected, an orange warning appears in the window concerned as soon as a pressure of 5 GPa or more is in play — the **target P** of a relaxation, the **pressure (GPa)** of an NPT run, the pressure the structure was last computed at, or the **P max** of an EOS scan — for example *Target pressure 10 GPa. For pressures above 5 GPa, PET‑MAD models are recommended.* This warning always shows in full, also when the accuracy warning is collapsed.

<img src="accuracy_warning.png" alt="The potential picker with NEP selected, the accuracy warning with its Collapse button, and below it the orange warning: Target pressure 10 GPa. For pressures above 5 GPa, PET-MAD models are recommended." width="374">

<img src="accuracy_warning_collapsed.png" alt="The same picker after Collapse: the accuracy warning folded to a small orange ⚠ button, the high-pressure warning still shown in full" width="374">

A practical rule of thumb: **NEP** for interactive exploration and quick geometry clean-ups, **PET-MAD** for a better fit to the chemistry (and above 5 GPa), and the **ASE** backend for a larger model, a larger structure, or a GPU of one's own. The publications for each model are credited in [About, Licence & Citing](#basics/about-citing).

## Relax | MD

Two tabs choose the action: **Relax** (selected when the window first opens) shows the **EFS**, **Geometry optimization** and **Rattle** cards; **MD** shows the molecular dynamics card with its ensemble (and for NPT the cell), start-velocity, coupling-and-seed and annealing options. Clicking the tab that is already selected keeps it, with whatever was typed into it. The parameters, defaults and results are described in [Relaxation & Molecular Dynamics](#backend/relaxation-md). Results land in a new Files row (`relax_…`, `md_…`; an MD run can also be continued in its own row) and play in the [Trajectory window](#trajectories/trajectory-player).

While a relaxation or MD run is going, a progress bar under its buttons and the window's title bar show how far it is (*Relax step 12*, *MD 44%*), so the progress stays visible with the window collapsed.

**One run at a time.** An MD run, a relaxation and an EOS scan (**Compute from potential**) run one at a time: while one is going, **start**, **Relax** and the EOS window's **Compute** are greyed out, also across the Relax/MD switch, and the running one's own stop button ends it. A single **EFS** is not held back. Other structures can be selected meanwhile; the run keeps to its own structure and saves its frames to its own trajectory (see [Relaxation & Molecular Dynamics](#backend/relaxation-md)).

Symmetry analysis is not an action here: it has its own [Symmetry window](#symmetry/symmetry-refinement).

## Single-point energy (EFS)

The **EFS** card computes a single-point **energy, forces and stress** for the current structure with the selected potential — **energy / atom** (eV), **max force** (eV/Å) and **pressure** (GPa). A pill shows whether it runs **in-browser** (NEP, PET-MAD) or on the **server** (ASE). Clicking the card (re)computes it. The energy, forces and stress are also stored with the structure, and the Files window's **Parameters** section lists them. It is the quickest way to sanity-check a structure or compare potentials.

## When does data leave the device?

Only with **ASE**: the structure's atomic numbers, positions and cell are sent to the server that is connected. NEP runs fully offline; PET-MAD downloads its model weights (from Hugging Face, or from the link given) but sends nothing. See [Storage & Privacy](#sharing-export/storage-privacy).

## How to use it

1. Open the Atomistic window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>; it is added to the left dock).
2. Choose **NEP**, **PET-MAD** (and a model) or **ASE** (and **Connect**).
3. Click the **EFS** card for a quick single point, or pick the **Relax** or **MD** tab and start a run.

> **Note:** The Atomistic window is greyed out for structures with fractional occupancy — order the structure first. An earlier **Live** mode for streaming an external MD simulation over a WebSocket is disabled in the current version.

<img src="atomistic_panel.png" alt="The Atomistic window as it opens: Choose potential with NEP selected, the accuracy warning, the Relax and MD tabs, and the EFS, Geometry optimization and Rattle cards" width="392">

## Walkthrough: pick a potential and check a structure

Sample file: <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>.

1. Load `Cu3Au.vasp` (the Cu₃Au unit cell) and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>: the **Atomistic** window is added to the left dock below the Files window, with **NEP** selected and the accuracy warning under the picker. Click the **EFS** card ①. The pill reads **in-browser** — the calculation ran on the device — and the card lists *energy / atom: -4.207893 eV*, *max force: 0.00000 eV/Å* and *pressure: 2.22 GPa*. The forces vanish by symmetry, because every atom of ideal L1₂ Cu₃Au sits on a centre of inversion; the positive pressure means NEP would prefer a slightly larger cell than the file's *a* = 3.708 Å, so a cell relaxation with NEP would expand it.

   <img src="wt_potentials_1.png" alt="The Atomistic window with NEP selected, the accuracy warning, and the computed EFS card marked 1: energy per atom -4.207893 eV, max force 0.00000 eV/Å, pressure 2.22 GPa, pill in-browser" width="392">

2. Click **PET-MAD** ② in **Choose potential**. Its controls appear: **model** (*PET-MAD xs (17 MB)*, *PET-MAD s (100 MB)* or *from a link…*), **backend**, **Load model**, **local .gguf**, **multi-threaded** and **threads**, with the status *PET-MAD: not loaded*. Click **Load model** ③: the 17 MB of the xs model are downloaded once from Hugging Face, and the status changes to *PET-MAD ready: pet-mad-xs.gguf (cpu, 1 thread, worker)*. Click the **EFS** card again: still **in-browser**, now *-4.200333 eV* per atom, a largest force of *0.02437 eV/Å* — close to, but not exactly, zero — and *2.68 GPa*. The energy is not comparable with NEP's (the two models have different energy references), but the pressure is: PET-MAD, too, would expand the cell slightly.

   <img src="wt_potentials_2.png" alt="The Atomistic window with PET-MAD marked 2 and Load model marked 3: the model menu (PET-MAD xs, 17 MB), the backend menu cpu, local .gguf, multi-threaded off, threads auto, the status PET-MAD ready: pet-mad-xs.gguf (cpu, 1 thread, worker), and the EFS card with -4.200333 eV, 0.02437 eV/Å and 2.68 GPa" width="392">

3. Click **ASE** ④. The line under the picker reads *ASE: start crysviz-mlip-server on your machine (pip install crysviz[mace]), then Connect (runs connect on first use too).*; the **server** field (*http://localhost:5001*), **Connect**, **Disconnect**, *Backend: not connected* and the **example servers** link replace the PET-MAD controls, the accuracy warning adds a sentence about the server's model, and the EFS pill switches to **server**: with ASE the structure is sent to a compute server run on a machine of one's own, `crysviz-mlip-server`, so nothing is computed until one is running (see [Connecting an ASE Backend](#backend/ase-backend), which has a walkthrough with a server).

   <img src="wt_potentials_3.png" alt="The Atomistic window with ASE marked 4: the hint ASE: start crysviz-mlip-server on your machine (pip install crysviz[mace]), then Connect, the accuracy warning, the server field http://localhost:5001, Connect and Disconnect, the status Backend: not connected, the example servers link, and the EFS card with the server pill" width="380">

NEP needs no download and works offline, so it is the one to start with. To relax this structure or run MD with it, continue with [Relaxation & Molecular Dynamics](#backend/relaxation-md).
