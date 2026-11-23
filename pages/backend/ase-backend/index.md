# Atomistic & Compute: Connecting an ASE Backend

The **ASE** potential in the [Atomistic window](#backend/backend-modes) hands each energy, force and stress evaluation to a small compute server, `backend/server.py` in the CrysViz repository. The server runs an [ASE](https://wiki.fysik.dtu.dk/ase/) calculator on the machine's CPU or GPU — MACE-MPA-0 by default, or any other model it is started with — and sends the result back over Socket.IO. Everything else stays in the browser, so every workflow that uses the in-browser potentials works with the server unchanged: **EFS**, relaxation, MD (NVT/NPT, annealing, live plot, trajectory), [EOS ▸ Compute from potential](#analysis/eos-fitting), [Order Structure ▸ Compare Energy](#loading-structures/cell-supercell) and the [phonon mode map](#analysis/phonons). The in-browser atom limits (NEP 15,000, PET-MAD 1,000 atoms) do not apply.

The server is optional; CrysViz works without it.

## Installing and starting the server

The server needs Python with `ase`, `flask`, `flask-socketio`, `simple-websocket` and `numpy` (`backend/requirements.txt`), plus the package of the model family it runs. The default model, MACE-MPA-0 (medium), ships with CrysViz under `backend/external/MACE/` and needs `mace-torch`:

```
pip install -r backend/requirements.txt
pip install mace-torch
python backend/server.py
```

The server loads its default model at start, so a broken installation shows at once, and then prints one line with the model, the device, the precision and the address, for example `CrysViz ASE server: EMT on cpu (float32, 1 CPU threads) at http://127.0.0.1:5001`. It keeps running until it is stopped with <kbd>Ctrl <span class="key-sep">+</span> C</kbd>.

| Option | Default | Meaning |
| --- | --- | --- |
| `--model SPEC` | `mace-mpa-0` | A model to offer. Repeat it to offer several: the first is the default, the page lists them in a **model** menu, and each loads on first use |
| `--list` | | List every model family, its models and what to install, then exit |
| `--plugin FILE` | | A Python file that registers more model families (repeatable; also read from `CRYSVIZ_ASE_PLUGINS`) |
| `--preload` | off | Load every `--model` at start instead of on first use |
| `--device` | `auto` | `auto` (CUDA, then Apple `mps`, then `cpu`), `cpu`, `cuda` or `mps` |
| `--dtype` | `float32` | `float64` for tight relaxations, where the model offers it; `float32` is faster |
| `--threads` | PyTorch's choice | PyTorch CPU threads |
| `--host` | `127.0.0.1` | Interface to listen on; `0.0.0.0` makes the server reachable from other machines, **without any authentication** |
| `--port` | `5001` | Port to listen on |

Some examples from the server's own help:

```
python backend/server.py --list
python backend/server.py --model orb
python backend/server.py --model mace-mp --model pet-mad-s --model chgnet+d3
python backend/server.py --model upet:my-finetune.ckpt
python backend/server.py --plugin my_models.py --model my-model
```

## Models

A model is named by a spec, `family[:variant][@version][+modifier[:argument]...][,key=value...]`, for example `mace-mp:medium-omat-0`, `pet-mad-s@1.5.0`, `sevennet:7net-mf-ompa,modal=omat24` or `mace-mp+d3`. `--list` prints every family with its models and marks the ones whose package is installed (`emt  [installed]`, `mace (also mace-mpa-0)  [pip install mace-torch]`). The families listed in `backend/README.md`:

| Family | Models | Package |
| --- | --- | --- |
| `mace` (`mace-mpa-0`) | the bundled MACE-MPA-0 medium (the default), or `mace:<file.model>` | `mace-torch` |
| `mace-mp`, `mace-off`, `mace-omol` | MACE-MP-0, MPA-0, OMAT-0, MATPES, MH; MACE-OFF23 for organic molecules; MACE-OMOL | `mace-torch` |
| `upet` (`pet-mad-s`, `pet-omat-l`, …) | PET-MAD and the other uPET models; fine-tuned checkpoints as `upet:<file.ckpt>` | `upet` |
| `metatomic` | an exported metatomic model (`.pt`) or metatrain checkpoint (`.ckpt`) | `metatomic-torch` |
| `orb`, `sevennet`, `mattersim`, `chgnet` | Orb v3/v2, SevenNet, MatterSim v1, CHGNet | `orb-models`, `sevenn`, `mattersim`, `chgnet` |
| `fairchem` (`uma`), `nequip` (`allegro`), `grace` | UMA and eSEN; NequIP/Allegro models of one's own; GRACE | `fairchem-core`, `nequip`, `tensorpotential` |
| `xtb` | GFN2-xTB, GFN1-xTB, IPEA1-xTB (semi-empirical tight binding) | `tblite` |
| `emt`, `lj` | ASE's EMT and Lennard-Jones (tests and toy models; no PyTorch needed) | — |
| `python` | any ASE calculator, as `python:<module or file.py>:<class or factory>` | — |
| `+d3` | Grimme's D3 dispersion added to any model | `torch-dftd` |

Not every family installs into one Python environment (MACE, for example, pins a different `e3nn` version than SevenNet and MatterSim). The README's advice is to install the families in separate environments and run one server in each, on different `--port`s; the **server** field in the Atomistic window switches between them. A model of one's own is added with a plugin file (`backend/plugins/example_morse.py` is a complete example) and `--plugin`.

When a model knows which elements it covers, the server refuses a structure with other elements and names them (*… has no parameters for …*).

## The ASE controls in the Atomistic window

Picking **ASE** under **Choose potential** shows:

- **server** — the address of the server, `http://localhost:5001` by default. The last address that connected is remembered.
- **Connect** / **Disconnect** — connect to the server or drop the connection. A computation started while not connected connects on its own.
- The status line — *Backend: not connected*, or the model, device and precision and the address once connected, e.g. *Backend: EMT (cpu, float64) at http://localhost:5001*.
- **model** — appears only when the server offers more than one model. Models the server has not loaded yet read *(loads on first use)*; choosing one loads it on the server (the status reads *Backend: loading … on the server …* meanwhile). The chosen model is remembered and chosen again the next time a server that offers it connects.

The **EFS** card's pill reads **server**, and the accuracy warning under the potential picker adds *How accurate it is depends on the model the server runs.* Runs made with ASE create rows named `relax_ase_<name>`, `md_ase_<name>` and `eos_ase_<name>`.

<img src="ase_models.png" alt="The potential picker with ASE selected and connected to a server at http://localhost:5002 that offers two models: the server field, the model menu showing EMT, Connect, Disconnect and the status Backend: EMT (cpu, float64) at http://localhost:5002" width="374">

The picture shows a server started with `python backend/server.py --model emt --model lj --port 5002`: the **model** menu offers *EMT* and *lj (loads on first use)*. Choosing lj loads it, and the status changes to *Backend: Lennard-Jones (σ 1.0 Å, ε 1.0 eV) (cpu, float64) at http://localhost:5002*.

A server on another machine can be reached in two ways: start it with `--host 0.0.0.0` and type its address into **server** (there is no authentication, so only on a trusted network), or forward its port to `localhost:5001` with an SSH tunnel and keep the default address.

> **Note:** Only connect to a trusted server. A connected ASE server receives the atomic numbers, positions and cell of every structure computed with it, and only that server. NEP and PET-MAD send nothing. See [Storage & Privacy](#sharing-export/storage-privacy).

## How to use it

1. Install the server's requirements and the package of the model family, and start `python backend/server.py` (with `--model …` for another model).
2. Open the Atomistic window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>) and pick **ASE** under **Choose potential**.
3. Check the **server** address and click **Connect**; pick a model in **model** if the server offers several.
4. Compute: **EFS**, **Relax**, **MD**, or a scan in the EOS, Order Structure or phonon mode-map windows, exactly as with the in-browser potentials.
5. **Disconnect** when done, or pick NEP or PET-MAD again.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd> opens the Atomistic window; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> opens the Trajectory window where relaxations and MD runs play.

## Walkthrough: relax Cu₃Au on an ASE server

ASE's EMT potential covers Cu and Au and needs no PyTorch, so it makes a quick test of the server. The Cu₃Au sample cell sits at EMT's own equilibrium, which makes the result easy to check.

Sample file: <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>.

1. In a terminal, in the CrysViz repository, install the server's requirements and start it with EMT as its only model:

   ```
   pip install -r backend/requirements.txt
   python backend/server.py --model emt
   ```

   The last line it prints ends with `at http://127.0.0.1:5001`.

2. Load `Cu3Au.vasp` in CrysViz and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>. Click **ASE** ① and then **Connect** ②: the status reads *Backend: EMT (cpu, float64) at http://localhost:5001*. Click the **EFS** card ③. Its pill reads **server**, and the card lists *energy / atom: -0.015499 eV*, *max force: 0.00000 eV/Å* and *pressure: 0.00 GPa*: with EMT, the forces and the pressure of the file's cell vanish.

   <img src="wt_ase_1.png" alt="The Atomistic window with ASE marked 1, Connect marked 2, the status Backend: EMT (cpu, float64) at http://localhost:5001, and the EFS card marked 3 with the server pill, energy per atom -0.015499 eV, max force 0 and pressure 0.00 GPa" width="392">

3. In the **Rattle** card tick **lattice (±%)** and click **Rattle**, then click **EFS** again: the energy rises to *0.121617 eV* per atom, the largest force is *2.54756 eV/Å* and the pressure *6.38 GPa* (the rattle is random, so the numbers differ from run to run). Click **Relax** in the **Geometry optimization** card. The optimiser runs in the browser and asks the server for each step's energy, forces and stress; the run ends with *Converged after 54 steps.* (after about half a minute on the test machine) The new Files row `relax_ase_Cu3Au.vasp` holds 15 frames, the Trajectory window plots the run, and the cell has returned to 51.00 Å³, the file's 50.99 Å³ within the tolerances.

   <img src="wt_ase_2.png" alt="The Files window with the new relax_ase_Cu3Au.vasp row (15 frames), the Trajectory window plotting E tot, mean |F| and P against the step, and the Atomistic window with ASE selected and the status Converged after 54 steps" width="392">

**MD** and the scans in the EOS, Order Structure and phonon mode-map windows use the connected server the same way.
