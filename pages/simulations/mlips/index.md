# Simulations: Machine-Learned Interatomic Potentials (MLIPs)

Every simulation CrysViz can run — a geometry relaxation, a molecular-dynamics run, an equation-of-state scan, a symmetry-aware structure ordering — needs an **energy model**: something that, given the atoms and the cell, returns an energy and the forces on every atom. CrysViz uses **machine-learned interatomic potentials (MLIPs)** for this. They are far cheaper than a full DFT calculation, yet trained to approximate DFT-quality energies and forces across a wide range of chemistries, which is exactly what makes interactive, on-device simulation possible.

This page is the reference for **which potentials CrysViz offers, how they differ, and what they drive**. The individual simulation pages ([Relaxation & Molecular Dynamics](#simulations/relaxation-md), the [Trajectory Player](#simulations/trajectory-player)) assume you've already picked one here.

> **On-device by default.** The two in-browser potentials (NEP and PET-MAD) run entirely on your machine, compiled to WebAssembly — your structure never leaves the device. Only the optional ASE backend sends data to a server (see below and [Storage & Privacy](#sharing-export/storage-privacy)).

## Choosing a potential

The potential picker (**Choose potential**) sits at the top of the Backend/Atomistic panel, *above* the Relax/MD action switch — you pick the potential **first**, then an action. Your choice persists when you switch between Relax and MD, and the same potential is what **Order Structure** and **Equation-of-State fitting** use too, so setting it once configures every simulation feature at once.

There are three choices:

| Potential | Runs | Best for |
| --- | --- | --- |
| **NEP** | In your browser (WASM) | The fast default — quick evaluations, MD, and relaxations with no download |
| **PET-MAD** | In your browser (WASM) | A larger, more transferable universal model when you want more accuracy than NEP |
| **ASE** | External backend server | Offloading a relaxation to any ASE-compatible calculator on a real machine |

### NEP — the built-in default

**NEP** is the **NEP89** neuroevolution potential, compiled to a custom WebAssembly build of [NEP-CPU](https://github.com/brucefan1983/NEP_CPU). It is selected by default, needs no download, and is the fastest option — it's the right choice for getting a feel for a structure, driving MD, or doing a first relaxation. It is a general-purpose potential covering a broad span of the periodic table.

### PET-MAD — universal GGUF models via `mlip.cpp`

**PET-MAD** loads a universal, transferable potential of the PET/[UPET](https://github.com/lab-cosmo/upet) family in the [GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) format, run through a WebAssembly build of [`mlip.cpp`](https://github.com/peterspackman/mlip.cpp). Selecting it reveals a small loader:

- **model** — pick a bundled model and click **Load model** to fetch it (from the [`peterspackman/mlip-gguf`](https://huggingface.co/peterspackman/mlip-gguf) repository):
  - **PET-MAD xs** — ~17 MB, the quickest to download and evaluate.
  - **PET-MAD s** — ~100 MB, larger and more accurate.
- **local `.gguf`** — instead of a bundled model, load your **own** GGUF potential file straight from disk.
- **backend** — the compute backend the model runs on: **cpu**, **auto**, or **webgpu**. `webgpu` uses the GPU where your browser supports it; `auto` picks for you; `cpu` is the safe fallback.

Because the model has to be fetched and loaded into memory the first time, expect a short wait after **Load model** — the status line reports progress and whether the model is ready.

### ASE — an external calculator

**ASE** doesn't compute in the browser at all: it connects CrysViz to an external [ASE](https://wiki.fysik.dtu.dk/ase/)-compatible backend server, letting you drive a relaxation with essentially any calculator ASE can wrap (MACE, PET, VASP, Quantum Espresso, …). The bundled reference backend is currently wired to a fixed **MACE-MPA-0** model. This path is **Relaxation only** — MD is not wired to the ASE backend yet — and, unlike the in-browser potentials, it **sends your structure to the server** it connects to. See [Backend Modes](#backend/backend-modes) and [Connecting an ASE Backend](#backend/ase-backend) for setup.

## What the potentials power

Once a potential is loaded, it feeds every compute feature in CrysViz — this is the "everything under Simulations" summary:

- **EFS evaluation** — the Energy/Force/Stress card reports energy per atom, maximum force, and pressure for the current structure on demand.
- **[Relaxation & Molecular Dynamics](#simulations/relaxation-md)** — geometry optimisation and NVT molecular dynamics, streamed frame-by-frame into the [Trajectory Player](#simulations/trajectory-player).
- **Structure ordering** — building an ordered supercell from a disordered/occupancy structure, ranked by the potential's energy.
- **[Equation-of-State fitting](#analysis/eos-fitting)** — energies across a volume scan, fitted to a Birch–Murnaghan equation of state.
- **[Energy landscapes](#analysis/energy-landscape)** — symmetry-restricted energy surfaces.

## Accuracy & caveats

> **IMPORTANT:** The provided universal pretrained MLIPs are based on state-of-the-art architectures, but they must be small and efficient enough to run at reasonable speed in a browser, so **smaller models are deliberately selected**. They are excellent for quick initial evaluations and exploratory work and perform well across wide ranges of chemistry, but there is **no guarantee that they reproduce DFT results in general** — this matters especially for complex chemistries and high-pressure structures. Use them with care, sanity-check results, and consult the linked publications for each model before relying on the numbers quantitatively.

A practical rule of thumb: use **NEP** for interactive exploration and quick geometry cleanups, step up to **PET-MAD** when you want more transferable accuracy and can afford the download, and reach for the **ASE** backend when you need a specific production-grade calculator on a real machine.

> **Note:** Loading a larger MLIP and running MD or a long relaxation is computationally heavy. Depending on your device, CrysViz may pause for a few seconds while a model loads or a step computes — see the performance note in the [Introduction](#basics/introduction).
