# Atomistic & Compute: Connecting an ASE Backend

The **ASE** potential in the [Atomistic window](#backend/backend-modes) hands each energy, force and stress evaluation to the CrysViz *MLIP server*, `crysviz-mlip-server`, a small program from the `crysviz` Python package that runs on a machine of one's own. The server holds an [ASE](https://wiki.fysik.dtu.dk/ase/) calculator — MACE-MPA-0 by default, ASE's EMT for tests, one of the example servers for PET-MAD, Orb, SevenNet, UMA and other universal potentials, or any calculator of one's own — and answers each request with the energy, the forces and the stress. Everything else stays in the browser: the optimiser and the MD integrator run on the page and send one request per step. Every workflow of the in-browser potentials therefore works with the server unchanged: **EFS**, relaxation, MD (NVT, NPT, annealing), [EOS ▸ Compute from potential](#analysis/eos-fitting), [Order Structure ▸ Compare Energy](#loading-structures/cell-supercell) and the experimental [phonon mode map](#analysis/phonons). The in-browser atom limits (NEP 15,000, PET-MAD 1,000 atoms) do not apply.

The server is optional; CrysViz works without it. It replaces `backend/server.py` of earlier versions (see *Coming from backend/server.py* below).

## Installing the server

The server is an extra of the `crysviz` package. This installs it with ASE, NumPy and Flask-SocketIO:

```bash
pip install 'crysviz[mlip-server]'
```

This adds `mace-torch` (and with it PyTorch) for the default model, MACE-MPA-0:

```bash
pip install 'crysviz[mace]'
```

The `crysviz` on PyPI is still 0.11.0, which has neither the extras nor the `crysviz-mlip-server` command. Until the next release, install from a clone of the [repository](https://github.com/CrysViz/crysviz), in its root folder (`'.[mace]'` with MACE):

```bash
pip install -e '.[mlip-server]'
```

The server imports and runs the calculator in its own Python environment, so it is installed in the environment that holds the calculator's package. One environment cannot hold every potential: `mace-torch` pins `e3nn` 0.4.4, while SevenNet and MatterSim need a newer one. Each potential then gets its own environment and its own server on its own `--port`, and the window's **server** field picks which one to use.

## Starting the server

```bash
crysviz-mlip-server
```

starts the server with MACE-MPA-0 (medium), which mace-torch downloads on first use and then keeps in its cache; the model no longer ships with CrysViz. The server loads its default model before it starts listening, so a broken installation shows at once — without mace-torch it stops with *error: cannot import mace.calculators: No module named 'mace' (pip install 'crysviz[mace]')*. Then it prints one line with the models it offers and its address, and runs until it is stopped with <kbd>Ctrl <span class="key-sep">+</span> C</kbd>:

```
CrysViz MLIP server: mace at http://127.0.0.1:5001
```

ASE's EMT potential (for Al, Cu, Ag, Au, Ni, Pd and Pt) needs nothing beyond the `mlip-server` extra, no PyTorch and no download, which makes it the quickest way to test the connection:

```bash
crysviz-mlip-server --model emt
```

Where the command is not on the path, `python -m crysviz.mlip_server` does the same.

### Options

The server's help, without its closing examples:

```
$ crysviz-mlip-server --help
usage: crysviz-mlip-server [-h] [--model SPEC] [--host HOST] [--port PORT]

Serve ASE calculators to the ASE potential of CrysViz's Atomistic window.

options:
  -h, --help    show this help message and exit
  --model SPEC  a model to offer; repeat it to offer several, the first is the
                default (default: mace)
  --host HOST   interface to listen on; 0.0.0.0 serves other machines, with no
                authentication
  --port PORT

A SPEC is mace or emt (mace takes a model name, URL or file: mace:medium-omat-0),
or any ASE calculator class or factory: module:factory or path/to/file.py:factory.
Keyword arguments follow as ,key=value:
…
```

| Option | Default | Meaning |
| --- | --- | --- |
| `--model SPEC` | `mace` | A model to offer (see *Models* below). Repeat it to offer several: the first is the default and loads at start, the others load the first time the window picks them, and the window lists them all in a **model** menu |
| `--host HOST` | `127.0.0.1` | The interface to listen on. `0.0.0.0` makes the server reachable from other machines, **without any authentication** |
| `--port PORT` | `5001` | The port to listen on; the window's default address is `http://localhost:5001` |

A port that is already taken stops the server with *Port 5001 is in use by another program. Either identify and stop that program, or start the server with a different port.*

### Models

A model is named by a *spec*:

| Spec | Model |
| --- | --- |
| `mace` | MACE-MPA-0 medium, the default: `mace.calculators.mace_mp(model="medium-mpa-0")` |
| `mace:NAME` | `mace_mp(model=NAME)`: another MACE foundation model by name (`mace:medium-omat-0`), a model file (`mace:/data/my-finetune.model`) or a URL (downloaded once) |
| `emt` | ASE's `EMT()`, for tests and toy systems |
| `module:factory` | A calculator class, or a function that returns a calculator, from an installed module: `ase.calculators.lj:LennardJones`, `sevenn.calculator:SevenNetCalculator` |
| `path/to/file.py:factory` | The same from a Python file, for example an example server's `server.py:make` (see *Example servers* below) |

Keyword arguments for the class or function follow after commas as `,key=value`. Each value is read as JSON where it can be — `5.0` is a number, `true` a boolean — and anything else stays text (`device=cuda`); a path that contains a comma cannot be written this way. For example, a Lennard-Jones potential with σ = 2.3 Å:

```bash
crysviz-mlip-server --model ase.calculators.lj:LennardJones,sigma=2.3
```

Several models on one server, MACE-MPA-0 as the default:

```bash
crysviz-mlip-server --model mace --model mace:medium-omat-0 --model emt
```

The MLIP guide (`agent_guides/MLIPServer.md` in the repository) lists the MACE foundation models by name and the options `mace_mp` takes: `default_dtype=float64` for relaxations to a small force tolerance (float32, the default, is faster and fine for MD), `device=cuda` (the default is CUDA when present, else the CPU) and `dispersion=true`, which adds Grimme's D3 dispersion (needs the `torch-dftd` package):

```bash
crysviz-mlip-server --model mace:medium-omat-0,default_dtype=float64
```

MACE-MP-0 and MACE-MPA-0 are under the MIT licence; MACE-OMAT-0, MATPES, MH and OFF are under the Academic Software License, which allows no commercial use.

A spec the server cannot read stops it with a message, for example *error: 'nosuch' is not mace, emt or <module or file.py>:<class or factory>*, *error: os has no nosuch* or *error: emt,foo: options are key=value, not 'foo'*. Only the default model is loaded at start, though: a spelling mistake in a later `--model` shows when that model is picked in the window.

What the calculator must provide: the energy and the forces (`get_potential_energy()`, `get_forces()`, in eV and eV/Å) for energies, fixed-cell relaxations and NVT MD, and the stress (`get_stress()`, eV/Å³ in ASE's convention) for cell relaxations, NPT MD and equations of state; a calculator without stress reports an error for those, and the window shows it. The page sends every structure as periodic. The server evaluates one request at a time, so the calculator need not be thread-safe, and it keeps one ASE `Atoms` object per model and moves its atoms in place, so a calculator that caches its neighbour list keeps it between steps.

## Serving a calculator from Python

A calculator built in Python is served with `serve`, which runs until <kbd>Ctrl <span class="key-sep">+</span> C</kbd>:

```python
from ase.calculators.emt import EMT
from crysviz.mlip_server import serve

serve(EMT())    # prints: CrysViz MLIP server: EMT at http://127.0.0.1:5001
```

Without a name the model is named after its class, here *EMT*. `serve` takes `host` and `port` like the command, and also takes a spec string (`"mace"`), a calculator class or a function that returns a calculator (called when the model is loaded), or a dict of names to any of these, which offers several models with the first as the default. `Model(calc, label=…, elements=[…], dtype=…)` sets the name the window shows, the elements the model covers and the precision of a calculator that does not report one:

```python
from crysviz.mlip_server import Model, serve

serve({"mine": Model(MyCalculator(), label="My potential v2", elements=["Cu", "Ni", "Al"]),
       "mace": "mace"})
```

With `elements`, the page refuses a structure with other elements by name before anything is computed; MACE models report their elements by themselves. `Server` is a server that runs in the background of a script; `port=0` takes any free port:

```python
from crysviz.mlip_server import Server

server = Server(EMT(), port=0).start()   # loads the default model, then serves from a thread
print(server.url)                        # e.g. http://127.0.0.1:44731
server.close()
```

A [Python `Viewer`](#loading-structures/CLI_OS) window serves a calculator to itself: `Viewer(…, calculator=…)` starts a server on a free port, connects the window's ASE potential to it and selects ASE, with nothing to start or connect by hand. The server stops when the window closes, and its address is not remembered for later windows. `connect_ase` connects a window to a server that is already running, as **Connect** does, and selects ASE; it is also a tool of the MCP server `crysviz-mcp`:

```python
from crysviz import Viewer

with Viewer(["Cu3Au.vasp"], calculator=EMT()) as v:
    v.run_relax(fmax=0.01, relax_cell=True)

with Viewer(["Cu3Au.vasp"]) as v:
    v.connect_ase(url="http://127.0.0.1:5001")
    v.run_md(steps=2000, temperature_k=600)
```

Any program that speaks the server's protocol works too, in any language: Socket.IO over WebSocket with three events, `info`, `select` and `compute`. The MLIP guide describes it and has a complete server in about 40 lines.

## Coming from `backend/server.py`

- **Start and install.** `crysviz-mlip-server` replaces `python backend/server.py`, and `pip install 'crysviz[mlip-server]'` replaces `backend/requirements.txt`. The `backend/` folder is gone from the repository, and MACE-MPA-0 no longer ships with it: mace-torch downloads it on first use.
- **Models.** The model families (`mace-mp`, `upet`, `orb`, `sevennet`, …), the `family:variant@version` specs, the `+d3` modifier, `--list`, `--plugin` and `CRYSVIZ_ASE_PLUGINS` are gone. A model is now its package's own calculator class or factory, named as `module:factory` or `file.py:factory` with `,key=value` arguments, or one of the example servers, which cover the former families. D3 for MACE is `mace,dispersion=true`; for other models the guide shows how to add it with ASE's `SumCalculator`. A plugin becomes a Python file with a function that returns the calculator, served with `--model my_models.py:make`.
- **Options.** `--preload`, `--device`, `--dtype` and `--threads` are gone; `--model`, `--host` and `--port` are left. Device and precision are now arguments of the model (`mace,device=cuda,default_dtype=float64`). As before, the default model loads at start and the others on first use.
- **Output.** The line printed at start names the models and the address (`CrysViz MLIP server: emt at http://127.0.0.1:5001`); device and precision show in the Atomistic window.
- **Elements.** The server no longer refuses elements itself: the page refuses a structure with elements the model does not cover when the model reports its elements (MACE, or a `Model` with `elements`); otherwise the calculator's own error is shown, for example *EFS failed: ASE server: NotImplementedError: No EMT-potential for Mg*.
- **Protocol.** The new server speaks protocol 3, the protocol of the old server's last version, so a CrysViz page that connected to that server (one with a **server** field) connects to the new one unchanged. The ASE potential of CrysViz 0.11.0, which sent whole relaxations to the server, does not; it reports *ASE backend not found. Start the server and reconnect.*

## The ASE controls in the Atomistic window

Picking **ASE** under **Choose potential** shows:

- The line under the picker — before connecting the hint *ASE: start crysviz-mlip-server on your machine (pip install crysviz[mace]), then Connect (runs connect on first use too).*, after connecting *ASE ready:* with the model, device and precision (*ASE ready: emt (cpu, float64)*), and a message when the connection fails, for example *ASE: no ASE server at http://localhost:5001 (websocket error). Start it with: crysviz-mlip-server*. The same line shows the results of runs.
- **server** — the address of the server, `http://localhost:5001` by default. The last address that connected is remembered; an address given by `connect_ase` or a `Viewer` with a calculator is used for that session only.
- **model** — appears only when the server offers more than one model. A model the server has not loaded yet reads *… (loads on first use)*; choosing one loads it on the server, which can take minutes when its weights are downloaded first (the status reads *Backend: loading … on the server …* meanwhile, and the loading bar under the picker runs). A model that fails to load leaves *Backend: … did not load: …* with the reason, and the menu returns to the model before. The chosen model is remembered and chosen again the next time a server that offers it connects.
- **Connect** / **Disconnect** — connect to the server or drop the connection. A computation started while not connected connects by itself.
- The status line — *Backend: not connected*, *Backend: connecting to http://localhost:5001 …*, then the model, device and precision and the address, for example *Backend: emt (cpu, float64) at http://localhost:5001*. The device and precision are what the calculator reports (MACE reports both); a calculator that reports neither shows *cpu, float64*. After **Disconnect**, and when the server stops, it reads *Backend: disconnected*, and the next computation tries to connect again.
- **example servers** — a link to the example servers in the CrysViz repository on GitHub (see *Example servers* below).

The **EFS** card's pill reads **server**, and the accuracy warning under the picker adds *How accurate it is depends on the model the server runs.* Runs made with ASE create rows named `relax_ase_<name>`, `md_ase_<name>` and `eos_ase_<name>`, and the Files window's **Parameters** give their source as the model with *(ASE server)*, for example *emt (cpu, float64) (ASE server)*.

<img src="ase_models.png" alt="The potential picker with ASE selected and connected to a server at http://localhost:5002 that offers two models: the line ASE ready: Lennard-Jones argon (cpu, float64), the accuracy warning, the server field, the model menu showing Lennard-Jones argon, Connect, Disconnect, the status Backend: Lennard-Jones argon (cpu, float64) at http://localhost:5002 and the example servers link" width="362">

The picture shows a server started in the repository's root folder with `crysviz-mlip-server --model emt --model examples/mlip_servers/template/server.py:make,model=argon --port 5002`. Its **model** menu first offered *emt* and *examples/mlip_servers/template/server.py:make,model=argon (loads on first use)*; choosing the second loaded it, and since the template names its model, the menu and the status then read *Lennard-Jones argon*. After **Disconnect** and **Connect** the window chose it again by itself.

## Example servers

The folder [`examples/mlip_servers`](https://github.com/CrysViz/crysviz/tree/HEAD/examples/mlip_servers) of the repository, which the **example servers** link opens, has one small server for each family of universal potentials with an ASE calculator, plus a template for a model of one's own. Each folder holds a `server.py` with a `make()` function that returns the model's calculator, a `requirements.txt` with the model's package, pinned to the version checked, and a README with the model names, where the weights come from, how large they are and under which licence. The repository adds no weights: each model is fetched the way its package does it, on the first run or from a file given to it.

| Example | Models | Package | Weights and their licence | Checked |
| --- | --- | --- | --- | --- |
| `template` | Lennard-Jones written as a complete ASE calculator, to copy | none beyond the server | none; part of CrysViz (AGPL-3.0-or-later) | passes (run for this page) |
| `pet` | PET-MAD, PET-OMat, PET-OAM, PET-OMol, … (uPET); fine-tuned `.ckpt`; any metatomic `.pt` | `upet` | Hugging Face lab-cosmo/upet, 14 MB to 2.9 GB; BSD-3-Clause | passes |
| `mace` | MACE-MPA-0, MP-0, OMAT-0, MATPES, MH-1, OFF23; any `.model` | `mace-torch` | GitHub releases, 45–80 MB; MIT (MP-0, MPA-0), Academic Software License (others) | passes |
| `grace` | GRACE FS, 1L, 2L, 3L, OMAT and OAM | `tensorpotential` (TensorFlow) | Hugging Face AMS-ICAMS-RUB, 1–150 MB; Academic Software License | passes |
| `nep` | NEP89 (the in-browser NEP), any `nep.txt` | `calorine` (compiled on install) | NEP89 is in the repository, no download; GPL-3.0 | passes |
| `chgnet` | CHGNet 0.3.0, r2SCAN | `chgnet` | inside the wheel (13 MB); BSD-3-Clause | passes |
| `matgl` | M3GNet, TensorNet, CHGNet, QET on MatPES (PBE, r2SCAN) | `matgl` | Hugging Face materialyze, a few MB; BSD-3-Clause (code; the model cards give no licence) | passes |
| `sevennet` | SevenNet-0, l3i5, OMat, MF-ompa, Omni | `sevenn` | 0 and l3i5 inside the wheel, the others from GitHub releases, 63–103 MB; MIT | passes |
| `orb` | Orb v3 conservative and direct, OMat, MPA and OMol; v2 | `orb-models` | Orbital Materials' S3 bucket, about 100 MB; Apache-2.0 | passes |
| `mattersim` | MatterSim v1 1M, 5M | `mattersim` | GitHub microsoft/mattersim, 18 and 91 MB; MIT | passes |
| `fairchem` | UMA, eSEN and AllScAIP | `fairchem-core` | Hugging Face facebook/UMA, **gated** (access on request), 1.2–11 GB; FAIR Chemistry License v1 | imported only |
| `deepmd` | DPA-2.4, DPA-3.1, 3.2 and 3.3, DPA-4; any DeePMD model | `deepmd-kit[torch]` | Hugging Face deepmodelingcommunity, 2–224 MB; CC-BY-4.0 (DPA-2, DPA-3), CC-BY-NC-4.0 (DPA-4) | passes |
| `nequip` | NequIP-OAM, Allegro-OAM; models of one's own | `nequip`, `nequip-allegro` | nequip.net, through `nequip-compile`; licence not checked | with a small model trained locally |
| `alignn` | ALIGNN-FF: MPtrj, OMat24, MatPES, JARVIS | `alignn` | figshare; licence not checked | imported only |
| `xtb` | GFN2-xTB, GFN1-xTB (semi-empirical, not machine-learned) | `tblite` | none (parameters inside tblite); LGPL-3.0 | passes, except GFN2-xTB's stress of NaCl |

The examples' README reports the checks of November 2026, on a CPU with Python 3.12, each example in a fresh environment and checked with `check_server.py` (below) on Si and NaCl: the examples marked *passes* do so with their default model and at least one other. GFN2-xTB's stress of NaCl is off by 0.03–0.06 GPa (tblite's, see the `xtb` README). The NequIP and Allegro foundation models were not run (nequip.net was unreachable), only a small model trained and compiled on the test machine. ALIGNN-FF and UMA were installed and imported only: the ALIGNN weights on figshare were unreachable, and the UMA and eSEN checkpoints are gated. The Academic Software License, CC-BY-NC and the FAIR Chemistry License restrict use; the README asks to read them before using such a model for work that is not academic.

### Running one

Each example goes into its own environment; here for MACE, with the commands run in the repository's root folder:

```bash
python3.12 -m venv ~/.venvs/crysviz-mace
```

```bash
source ~/.venvs/crysviz-mace/bin/activate
```

```bash
pip install -e '.[mlip-server]'
```

```bash
pip install -r examples/mlip_servers/mace/requirements.txt
```

```bash
python examples/mlip_servers/mace/server.py
```

The last command loads (or first downloads) the example's default model and serves it on port 5001. A model name and keyword arguments for `make()` follow as `MODEL,key=value`, and any option of `crysviz-mlip-server` after them:

```bash
python examples/mlip_servers/mace/server.py medium-omat-0,device=cuda --port 5002
```

is the same as

```bash
crysviz-mlip-server --model examples/mlip_servers/mace/server.py:make,model=medium-omat-0,device=cuda --port 5002
```

The second form also offers several models on one server, each with its own `--model`, which gives the window its **model** menu. The examples' README explains why each needs its own environment: the packages pin different versions of what they share.

### Checking a server

`examples/mlip_servers/check_server.py` checks any running server the way CrysViz uses it: it asks for the energy, forces and stress of small rattled and strained cells (Si and NaCl by default) and compares the forces and the stress with finite differences of the energy, which catches forces or stresses in the wrong units or with the wrong sign before a relaxation goes wrong. It needs the `websocket-client` package (in every example's `requirements.txt`) and ends with *all checks passed* or *some checks FAILED*. `--url` names another server (default `http://localhost:5001`), `--model` a model it offers, `--structures` picks from `si`, `nacl` and `cu`, `--no-fd` skips the finite differences (for models whose forces are not the derivative of their energy, such as Orb's direct models) and `--wait` waits for a server that is still loading its model. EMT has no Si or Na, so a server started with `--model emt` is checked on copper:

```bash
python examples/mlip_servers/check_server.py --structures cu
```

```
server: crysviz-ase protocol 3, device cpu, models: emt
model: emt (emt, cpu, float64), the server's default
Cu fcc (4 atoms): E = -0.0028 eV (-0.0007 eV/atom), max |F| 0.312 eV/Å, stress xx yy zz 3.05 2.49 2.18 GPa, 7 ms
  force atom 0 x: -0.3125, finite difference -0.3125 eV/Å  ok
  stress xx: 3.046, finite difference 3.043 GPa  ok
all checks passed
```

### A model of one's own

The `template` folder is the example to copy. Its `server.py` serves a Lennard-Jones potential written as a complete ASE calculator (energy, forces and stress, in about 25 lines) and needs nothing beyond the server's own packages; `python examples/mlip_servers/template/server.py` serves it and passes `check_server.py`. To start a new one:

```bash
cp -r examples/mlip_servers/template examples/mlip_servers/my-model
```

Then, as its README describes: change `make()` so it returns the model's calculator (it receives the spec's keyword arguments, for example `model`, `device` and `dtype`; returning a `Model` sets the name and the elements the window sees), list the known model names in `MODELS`, and put the model's package, pinned to the version tested, into `requirements.txt`. For a model without an ASE calculator, the template's `PairCalculator` shows what one needs. `check_server.py` checks the result.

## A server on another machine

To compute on another machine, for example one with a GPU, the guide recommends forwarding the port over SSH and leaving the server on loopback. On the computer running CrysViz (keep it open):

```bash
ssh -L 5001:localhost:5001 gpu-box
```

and on the remote machine, here called `gpu-box`:

```bash
crysviz-mlip-server --model mace,device=cuda
```

The page then connects to `http://localhost:5001` as if the server were local. Browsers allow an `https://` page such as crysviz.org to reach `localhost`, but often not a plain `http://` address on another machine. The alternative, `--host 0.0.0.0` and the machine's address in **server**, makes the server listen on the network with no authentication: anyone who can reach the port can use it, so only on a trusted network.

## Security and privacy

- The server listens on `127.0.0.1` (this machine only) unless `--host` says otherwise.
- The page can only pick models the server was started with; nothing the page sends is imported or run. A spec such as `os:system` sent by a page is refused as a model the server does not offer.
- The server accepts requests from any origin (CORS), so a web page open in the browser could ask it for energies of its own structures while it runs. That costs compute time but cannot read files; the guide's advice is to stop the server when it is not needed.

> **Note:** Only connect to a trusted server. A connected ASE server receives the atomic numbers, positions and cell of every structure computed with it, and only that server. NEP and PET-MAD send nothing. See [Storage & Privacy](#sharing-export/storage-privacy).

## Troubleshooting

| Message | Cause and fix |
| --- | --- |
| *ASE: no ASE server at http://localhost:5001 (websocket error). Start it with: crysviz-mlip-server* (or *EFS failed: no ASE server …* when a computation tried to connect) | No server at that address: start `crysviz-mlip-server`, or correct the **server** field (another port, a tunnel that has closed) |
| *… is not a CrysViz MLIP server* | Something else answers on that port, or a server of one's own sends a wrong reply to `info` |
| *the MLIP server at … speaks protocol …, this page 3: install the same crysviz version as the page* | A server that speaks another protocol version |
| *ASE backend not found. Start the server and reconnect.*, and no **server** field | The page is CrysViz 0.11.0 or older, whose ASE potential speaks an older protocol; use a newer page |
| *error: cannot import mace.calculators: No module named 'mace' (pip install 'crysviz[mace]')* when the server starts | The model's package is not installed in the environment the server runs in |
| *Port 5001 is in use by another program. …* when the server starts | Another server (or program) already uses the port: stop it, or start with another `--port` and change the **server** field |
| *… has no parameters for Fe* | The model reports the elements it covers, and the structure has others |
| *EFS failed: ASE server: NotImplementedError: No EMT-potential for Mg*, or another error of the calculator | The calculator itself refused, for example an element or a property (stress) it does not support; the message is the calculator's own |
| The first step is slow | The model loads or compiles on first use; later steps are fast |
| `crysviz-mlip-server: command not found` | Install `crysviz[mlip-server]` in the active environment, or run `python -m crysviz.mlip_server` |

## How to use it

1. Install the server (`pip install 'crysviz[mlip-server]'`, from a clone until the next release) and the model's package, and start `crysviz-mlip-server` (with `--model …` for another model than MACE-MPA-0), or run one of the example servers.
2. Open the Atomistic window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>) and pick **ASE** under **Choose potential**.
3. Check the **server** address and click **Connect**; pick a model in **model** if the server offers several.
4. Compute: **EFS**, **Relax**, **MD**, or a scan in the EOS, Order Structure or phonon mode-map windows, exactly as with the in-browser potentials.
5. **Disconnect** when done, or pick NEP or PET-MAD again, and stop the server with <kbd>Ctrl <span class="key-sep">+</span> C</kbd>.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd> opens the Atomistic window; <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> opens the Trajectory window where relaxations and MD runs play.

## Walkthrough: relax Cu₃Au on an ASE server

ASE's EMT potential covers Cu and Au and needs no PyTorch, so it makes a quick test of the server. The Cu₃Au sample cell sits at EMT's own equilibrium, which makes the result easy to check.

Sample file: <a href="samples/Cu3Au.vasp" download>Cu3Au.vasp</a>.

1. In a terminal, in the environment with the server installed, start it with EMT as its only model:

   ```bash
   crysviz-mlip-server --model emt
   ```

   It prints `CrysViz MLIP server: emt at http://127.0.0.1:5001` and waits.

2. Load `Cu3Au.vasp` in CrysViz and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> A</kbd>. Click **ASE** ①: the line under the picker gives the hint to start the server, and the **server** field reads *http://localhost:5001*. Click **Connect** ②: the line reads *ASE ready: emt (cpu, float64)* and the status *Backend: emt (cpu, float64) at http://localhost:5001*. Click the **EFS** card ③. Its pill reads **server**, and the card lists *energy / atom: -0.015499 eV*, *max force: 0.00000 eV/Å* and *pressure: 0.00 GPa*: with EMT, the forces and the pressure of the file's cell vanish.

   <img src="wt_ase_1.png" alt="The Atomistic window with ASE marked 1, the accuracy warning, the server field http://localhost:5001, Connect marked 2, the status Backend: emt (cpu, float64) at http://localhost:5001, the example servers link, and the EFS card marked 3 with the server pill, energy per atom -0.015499 eV, max force 0.00000 eV/Å and pressure 0.00 GPa" width="380">

3. In the **Rattle** card tick **lattice (±%)** and click **Rattle**, then click **EFS** again: in the run shown here the energy rose to *0.258611 eV* per atom, the largest force to *4.34179 eV/Å* and the pressure to *18.52 GPa* (the rattle is random, so the numbers differ from run to run). Click **Relax** ④. The optimiser runs in the browser and asks the server for each step's energy, forces and stress. While it runs, the window's title bar and the line under the picker count the steps (*Relax step 16*, *step 16 / 200*), the progress bar under the buttons reads *Relaxation: step 16 (max 200) · max force 0.219 eV/Å, target 0.01*, and the **EFS** card follows the structure.

   <img src="wt_ase_2.png" alt="The Atomistic window during the relaxation: Relax step 16 in the title bar, the line step 16 / 200 under the picker, ASE connected to http://localhost:5001, the EFS card with the current energy -0.007928 eV per atom, max force 0.21922 eV/Å and pressure 2.17 GPa, and in Geometry optimization the greyed-out Relax button marked 4, Stop, and the progress bar Relaxation: step 16 (max 200), max force 0.219 eV/Å, target 0.01" width="380">

4. The run ends with *Converged after 53 steps.* (in under a minute on the test machine; the rattle decides the number of steps). The new Files row `relax_ase_Cu3Au.vasp` holds 15 frames and the Trajectory window plots the run. The relaxed cell has 51.02 Å³, the file's 50.99 Å³ within the tolerances, and the **EFS** card ends at *-0.015469 eV* per atom, a largest force of *0.00986 eV/Å* and *-0.09 GPa*, below the **force tol** of 0.01 eV/Å and the **stress tol** of 0.2 GPa.

   <img src="wt_ase_3.png" alt="The Files window with the new relax_ase_Cu3Au.vasp row (15 frames) selected, the Trajectory window at frame 15 of 15 plotting E tot, mean |F| and P against the step, and the Atomistic window with ASE selected and the line Converged after 53 steps" width="380">

**MD** and the scans in the EOS, Order Structure and phonon mode-map windows use the connected server the same way; an MD run of the same cell, for example, becomes the row `md_ase_Cu3Au.vasp`. Stopping the server with <kbd>Ctrl <span class="key-sep">+</span> C</kbd> sets the status to *Backend: disconnected*.
