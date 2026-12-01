# Loading, Building & Modifying Structures: Command Line, Standalone App & Python API

CrysViz is a static web app, but it does not have to be used through [crysviz.org](https://crysviz.org). It can be served locally, run as a desktop application with the `crysviz` command, scripted from Python, or driven by an AI assistant such as Claude through the `crysviz-mcp` server, and any served copy can open a file straight from its URL.

The desktop app, the Python API and the MCP server all come with the `crysviz` Python package and run on the local computer. Their windows are CrysViz itself, served from a loopback address, so everything described in the rest of this manual works in them.

> **Note:** The Python commands described here (every command as a `Viewer` method, `call`, `run_job`, the user-change events and the download folder), the MCP server, the `mcp`, `eos`, `mlip-server` and `mace` extras and the fixed port of the desktop app are newer than the release on PyPI, `crysviz` 0.11.0, which has only the `qt` and `gtk` extras. Until the next release they are installed from a clone of the repository (see *Installing the Python package*).

## Running CrysViz locally

Clone the repository from [github.com/CrysViz/crysviz](https://github.com/CrysViz/crysviz) and start the bundled development server in its folder:

```bash
git clone https://github.com/CrysViz/crysviz.git
```

```bash
cd crysviz
```

```bash
make serve
```

It serves the `docs/` folder on `127.0.0.1` (loopback only), starting at port 8000 and probing upward if that port is taken, and prints the URL to open. A plain `python3 -m http.server` from `docs/` also works, but `make serve` additionally disables caching and sends the CORS headers that widget embedding needs.

## Installing the Python package

The `crysviz` package needs Python 3.12 or newer. It opens CrysViz in a native window through [pywebview](https://pywebview.flowrl.com/), which needs a GUI backend; the `qt` and `gtk` extras install one:

```bash
pip install 'crysviz[qt]'
```

On Linux, the system's Qt can be used instead of downloading it: create the virtual environment with access to the system packages and install the package without an extra, for example with uv:

```bash
uv venv --system-site-packages .venv
```

```bash
uv pip install --python .venv/bin/python crysviz
```

(With plain venv and pip: `python3 -m venv --system-site-packages .venv`, then `.venv/bin/python -m pip install crysviz`.) If no window opens, check that pywebview works on its own; the [pywebview installation guide](https://pywebview.flowrl.com/guide/installation.html) and the repository's `examples/README.md` show how. Without a GUI backend, `crysviz --browser` still works, while a Python `Viewer` stops with `ViewerStartupError` (*pywebview could not start its GUI backend …*).

Until the next release, the features marked in the note above come from a clone of the repository, installed in its root folder with the extras needed, for example the Qt window and the MCP server:

```bash
pip install -e '.[qt,mcp]'
```

The extras, as the package defines them:

| Extra | Adds | For |
|---|---|---|
| (none) | `pywebview`, without a GUI backend | `crysviz --browser`; a native window needs a backend from the system or an extra |
| `qt`, `gtk` | pywebview's Qt or GTK backend | the native window of `crysviz`, `Viewer` and `crysviz-mcp` |
| `mcp` | the MCP SDK (`mcp` 2.x) | the `crysviz-mcp` server |
| `eos` | NumPy and SciPy | `crysviz.eos`, the EOS fits and checks without a window |
| `mlip-server` | ASE, NumPy, Flask-SocketIO | `crysviz-mlip-server`, any ASE calculator for the Atomistic window ([Connecting an ASE Backend](#backend/ase-backend)) |
| `mace` | the same, plus `mace-torch` | the MLIP server with MACE, its default model |

Extras combine, as in `'crysviz[qt,mcp,eos]'`. The package installs three commands:

| Command | What it is |
|---|---|
| `crysviz` | the desktop app (below) |
| `crysviz-mcp` | the MCP server for AI assistants (see *AI assistants: the MCP server*) |
| `crysviz-mlip-server` | the calculation server for the Atomistic window's **ASE** potential, described in [Connecting an ASE Backend](#backend/ase-backend) |

## The desktop app (`crysviz`)

`crysviz` opens CrysViz in its own window, with the files named on the command line already loaded:

```bash
crysviz MgO.vasp KCl_B1.vasp
```

Each file becomes a row of the [Files window](#loading-structures/files-window), in the order given; any format CrysViz reads works (see [File Formats](#loading-structures/file-formats)). Without files the app starts with the built-in default structure, as crysviz.org does. Files are handed to the window as files, the way the file picker reads them, so large ones load too, such as a 1 GB `CHGCAR`. `crysviz --help` prints:

```
usage: crysviz [-h] [--version] [--browser] [--no-open] [--port PORT]
               [--gui {gtk,qt,cef}] [--debug]
               [FILE ...]

View crystal structures in CrysViz

positional arguments:
  FILE

options:
  -h, --help          show this help message and exit
  --version           show program's version number and exit
  --browser           open in the system browser
  --no-open           serve without opening a browser
  --port PORT         loopback port; 0 takes any free port (default: 29317, or
                      any free port when it is taken)
  --gui {gtk,qt,cef}  pywebview GUI backend
  --debug             enable launcher diagnostics
```

- **The address.** The app serves CrysViz on the loopback address `http://127.0.0.1:29317`. The address is the same at every launch, so what CrysViz keeps in the browser storage — the settings, see [Storage & Privacy](#sharing-export/storage-privacy) — is there again at the next launch.<!-- Not yet in CrysViz (Keep structures after reload needs more testing): "the settings, and the loaded structures when Settings ▸ Storage ▸ **Keep structures after reload** is on" --> When port 29317 is taken, by another CrysViz or another program, the app takes any free port instead: that launch works, but starts without the stored settings. Windows opened from Python or by `crysviz-mcp` are served the same way. Every page is sent uncached, so a newer version of the package shows at the next launch.
- `--port PORT` picks another loopback port; `--port 0` takes any free port.
- `--browser` prints the URL, opens it in the system browser instead of a native window and keeps serving until <kbd>Ctrl <span class="key-sep">+</span> C</kbd>; the settings are then those the system browser keeps for that address. `--no-open`, allowed only with `--browser`, prints the URL without opening it.
- `--gui` forces a pywebview backend (not with `--browser`); `--debug` turns on diagnostics; `--version` prints the version, for example `crysviz 0.11.0`.

## Python API

From Python, CrysViz is a `Viewer`: a CrysViz window in a process of its own, which a script, a REPL, IPython or a Jupyter notebook sends commands to. The window stays fully interactive — it can be rotated, edited and clicked by hand between commands — and Python is told what changed. The repository's guide for this is `agent_guides/Python.md`.

### A first session

In a REPL or notebook, `show()` opens the window and returns once it is ready; the prompt comes back at once and both stay responsive. With the sample file <a href="samples/MgO.vasp" download>MgO.vasp</a> (rock-salt MgO, 8 atoms):

```python
from crysviz import show

v = show(["MgO.vasp"])                        # the window opens
v                                             # <crysviz.Viewer open, showing MgO.vasp>
v.get_state()["structure"]["formula"]
v.set_supercell(n=[2, 2, 2])
mg = v.find(what="atoms", where={"element": "Mg"})
v.apply(selection=mg["selection"], action="color", color="#3366ff")
v.set_view(direction=[1, 1, 0], up="c")       # look along [110], c up
v.save_image("MgO_110.png")                   # the view as framed; inline in Jupyter
v.save_image("MgO_110.svg", vector=True)      # an editable SVG with vector atoms
v.set_supercell(n=[1, 1, 1])                  # back to the 8-atom cell
job = v.run_relax(fmax=0.01, symmetry=True)   # waits until the relaxation ends
job["result"]["converged"], job["result"]["symmetry"]["kept"]
eos = v.run_eos(volume_range_pct=5, points=7)["result"]
eos["fitReliable"], eos["fit"]["energyVolume"]["V0"], eos["fit"]["energyVolume"]["B0GPa"]
v.export_structure("MgO_relaxed.cif", format="cif")
v.close()
```

`v.close()` closes the window, and so does closing it by hand. A script run with `python my_script.py` is different: when the script ends, Python exits and the window closes with it. Ending the script with `v.wait()` keeps the window open until it is closed by hand, and `with Viewer([...]) as v:` closes it at the end of the block, which suits scripts that save files and finish. `Viewer(sources)` takes file paths or `Payload(name, data)` objects (the text or bytes of a file under a file name, whose extension gives the format) and opens nothing until it is started; `show(...)` is `Viewer(...).start()`.

### Every command is a method

Every command of the window is a method of `Viewer`, with keyword arguments in snake_case (`temperature_k` for the command's `temperatureK`). The commands are listed in *Commands for Python and MCP* below; `dir(v)` lists them, so tab completion works in IPython and Jupyter, and `help()` shows what one does:

```
>>> help(v.set_supercell)
Help on function set_supercell in module crysviz._viewer:

set_supercell(**args: 'object') -> 'Any'
    Show the active structure as a supercell, its cell repeated n = [nx, ny, nz] times, as the Cell & Supercell window does (in place: atoms are renumbered, so selections go stale). [1, 1, 1] goes back to the original cell. The window remembers it for this structure and restores it on the next load. Returns {supercell, atomCount, revision}.

    Keyword arguments (snake_case, or as the command names them):
        n (array, required)

    Returns a dict. A write the situation refused returns applied=False with a reason.
```

- The methods return plain dictionaries. `v.call("find", what="atoms")` is the same as `v.find(what="atoms")`, by name.
- **Conventions:** atoms are 0-based indices in structure order; `selection` is an id from `find`, `"user"` (what is selected in the window) or `"all"`; positions are fractional unless an argument says `cartesian`; lengths in Å and energies in eV carry no suffix, every other unit does (`temperature_k`, `timestep_fs`, `pressure_gpa`, `volume_range_pct`).
- A display setting without a command of its own is reached by name, through the same index as [Functionality Search](#basics/functionality-search): `ref = v.search_controls(query="bonds off", limit=1)["controls"][0]["ref"]`, then `v.set_control(ref=ref, value=False)`.
- `repr(v)` says whether the window is open and which structure it shows.
- The methods of the 0.11 release still work: `list_structures`, `select`, `update_lattice`, `update_fractional_positions` and `commit_positions` (a fast in-place position update, then a full rebuild), `recenter_camera`, `rotate_camera` and `set_render_pipeline`.

### Refused is not an error

A command that is valid but that the situation does not allow returns a normal result, `{"applied": False, "reason": "...", "code": "..."}`, and changes nothing; a write that did apply says `"applied": True`. The common codes are `STRUCTURE_CHANGED` (the atoms addressed are no longer the same atoms), `JOB_BUSY` (a calculation is already running), `ATOMS_TOO_CLOSE` (`force=True` adds the atoms anyway) and `CONTROL_DISABLED` (the control is greyed out in the window).

```python
r = v.add_atoms(atoms=[{"element": "N", "position": [0.25, 0.25, 0.25]}])
if not r["applied"]:
    print(r["reason"])
```

The typed methods (`load`, `save_image`, `export_structure`, `set_view`, the 0.11 methods) raise `CommandRefused` instead. Failures raise typed exceptions:

| Exception | When |
|---|---|
| `BrowserCommandError` | A wrong call: a bad or missing argument, an unknown element, index or control; the message names what was wrong |
| `CommandRefused` (a `BrowserCommandError`) | A typed method's command was refused |
| `ViewerStartupError` | The window could not start (for example no display or no GUI backend) |
| `ViewerClosedError` | The window was closed |
| `ViewerCommandTimeout` | The window stopped answering; it is closed so that nothing half-done continues |
| `ViewerReentrancyError` | `wait()` was called inside an event callback |

### Calculations

`run_md`, `run_relax`, `run_energy`, `run_eos` and `run_ordering` compute with the potential chosen in the [Atomistic window](#backend/backend-modes) — NEP89 unless it was changed — or with the one `potential=` picks (`"nep"`, `"pet-mad"` or `"ase"`), which then stays picked as after a click on **Choose potential**. Only one calculation runs at a time. As methods they **block until the job ends** and return its final status, with `status` (`done`, `failed` or `cancelled`), `result` and `active` (the structure and frame on show afterwards):

```python
job = v.run_relax(fmax=0.02)
job["status"], job["result"]["converged"], job["result"]["steps"]
```

- `wait=False` returns the job at once; `v.wait_job(job_id=job["jobId"], wait_s=10)` waits up to 10 s and reports its progress, and `v.cancel_job(job_id=job["jobId"])` stops it (an MD run keeps the frames it saved).
- `timeout=` on a blocking run raises `TimeoutError` after that many seconds; the job keeps running. `v.run_job("run_md", steps=2000)` is the same blocking call by name.
- A relaxation or MD run started from the Atomistic window, and a scan started from the EOS window, is a job too: `get_state` lists it and `cancel_job` stops it, and the window's Stop button stops a run a script started.
- **Keeping the symmetry.** `symmetry=True` (or `symmetry={"tolerance": 0.1}`, in Å) on `run_relax`, `run_md` or `run_eos` first locks the structure to its space group, as **Enable Wyckoff Editor** does (see [Wyckoff Mode](#symmetry/wyckoff-mode)); a lock already on is kept. The relaxer and MD then keep the group, and `result["symmetry"]` gives the locked group and, in `kept`, whether it still holds at the end. A structure only close to symmetric is first put exactly onto its ideal positions; one whose symmetry cannot be found is refused.
- `run_eos` scans by volume (`volume_range_pct`) or by pressure (`p_min_gpa` to `p_max_gpa`) and fits the equation of state `eos=` picks (`"bm3"`, `"bm2"` or `"vinet"`), shown in the [EOS Fitting](#analysis/eos-fitting) window. Its result starts with `fitReliable` and `warnings`: when points did not converge, the scan does not bracket the minimum or reach zero pressure, or *V*₀ or *B*₀ make no sense, `fitReliable` is false and the numbers are not a result. Relax first. The fit loads SciPy through Pyodide, so `run_eos` needs a network connection.
- An unconverged `run_relax` continues from where it stopped when called again.
- **An ASE calculator of one's own.** `Viewer(sources, calculator=calc)` serves an ASE calculator, or a spec such as `"mace"`, to the window while it is open, connects the window's **ASE** potential to it and selects it, so the `run_*` methods compute with it (extra `mlip-server`). `v.connect_ase(url="http://127.0.0.1:5001")` connects a window to a `crysviz-mlip-server` that is already running, as the Atomistic window's **Connect** does. Both are described in [Connecting an ASE Backend](#backend/ase-backend).

After a relaxation it is worth checking the bonding, not only the space group: relaxing badly placed atoms (far too close) can break bonds and destroy the structure while `get_symmetry()` still reports the same group.

### Files and pictures

- **`v.load(path)`** loads a file, `v.load(Payload("si.cif", text))` the text of one. `interactive=False` skips load-time questions such as the CIF symmetry dialog and loads the structure as written; `periodic=True` or `False` forces periodicity.
- **`v.save_image(path)`** saves the view as it is on screen, without moving the camera; without `width` and `height` it has the window's own size and shape, and with one of them the other follows. `transparent=True`, `structure_only=True` (no cell, axes or other helpers) and `margin=` are also taken. A path ending in `.svg` (or `format="svg"`) writes the SVG of the **Download image** dialog (see [Export & Share Links](#sharing-export/export-share)): the structure as an embedded image with editable labels and axes, or as vector shapes with `vector=True`. The method returns the path, which Jupyter shows as the picture when it ends a cell.
- **`v.export_structure(path, format=...)`** writes `"cif"` or `"poscar"` (one frame, as the Save window does), `"extxyz"` (every frame of a trajectory by default, or `frames=[...]`) or `"crysviz"` (a `.crysviz` session of the row on show, which `v.load` reopens). `structure=` and `frame=` export a row or frame that is not on show. A POSCAR groups atoms by element, so the result's `order` maps file atom `k` to CrysViz atom `order[k]`.
- **`v.revert_structure()`** puts the structure back as it was created — a file as read, which also undoes a supercell — as the Modify Structure window's **Revert Changes** does, without asking.
- **The app's own downloads** (**Download ▾** in the Files window, the Save window, the **Download image** dialog) open the window's Save dialog. With `Viewer(download_dir="exports")` they are written into that folder instead: a command that caused one, such as `click_control` on a Download button, lists the files in its result as `savedFiles`; every saved file raises the `file_saved` event (`event.data["path"]`), and one saved by hand also appears in `take_user_changes()`.

For heavy analysis, such as rings, displacements or statistics, it works best to export the structure, rebuild CrysViz's bonds from `v.get_bonding()` in a script of one's own (NumPy, networkx, pymatgen) and send the answer back as atom indices, for example `v.apply(atoms=[...], action="color", color="#e03030")`.

### Working together with the window

Elements, atoms, a supercell, the selection, the camera and the renderer can all be changed by hand at any time. Python finds out in three ways, and each change is reported once, by whichever comes first:

1. **`sinceLastCall`** — the next result after a change by hand carries it, with a one-line `note`, for example *Changed in the window since your last call (not by you): 2 atoms changed element (B->C x2).*
2. **`v.take_user_changes()`** returns every change not yet taken, oldest first, and clears the list. It checks the window first, so an edit made a moment ago is included.
3. **Events**, as they happen:

   ```python
   def changed(event):
       print(event.data["note"])

   v.on("user_changed", changed)
   ```

   About a quarter of a second after the interaction stops, the window sends what changed. Nothing is sent for changes the script's own commands make, or while a calculation runs. Callbacks run on a background thread, one at a time; they may call viewer commands, but not `wait()`. The other events are `ready`, `structure_loaded`, `active_structure_changed`, `error`, `closed` and `file_saved`; `v.off(event, callback)` unsubscribes.

Edits by atom index can be guarded: given `expected_revision=` (the `revision` from `get_state()["structure"]`), an edit is refused with `STRUCTURE_CHANGED` when the atoms it addresses are no longer the same atoms, for example after atoms were added or deleted by hand. Edits to other atoms do not block it, and moves do not change the revision, so a running MD or relaxation does not break every guard.

### EOS fits without a window

`crysviz.eos` (extra `eos`) is the code the [EOS Fitting](#analysis/eos-fitting) window runs, for scripts and high-throughput work; it opens no window. Volumes are in Å³ and energies in eV per cell, pressures in GPa, and the forms are `"bm3"`, `"bm2"` and `"vinet"`. With the sample file <a href="samples/Cu3Au_EOS.dat" download>Cu3Au_EOS.dat</a>:

```python
import numpy as np
from crysviz.eos import analyze_eos

volume, energy, pressure = np.loadtxt("Cu3Au_EOS.dat", unpack=True)
r = analyze_eos(volume, energy, pressure, form="bm3", n_atoms=4)
r["fit"]["energy_volume"]["V0"], r["fit"]["energy_volume"]["K0"]   # (50.987..., 144.455...)
r["warnings"]                                                        # []
```

The result also holds the P–V fit (`r["fit"]["pressure_volume"]`), the outliers, a transition between two branches and unexplained volume steps, the same checks the window lists; every threshold is a keyword argument (see `crysviz.eos.DEFAULTS`).

### Examples

The repository's `examples/` folder holds short runnable scripts; a script's window closes when it ends, and `--keep-open` keeps it open until it is closed by hand (`watch_user_edits.py` takes `--seconds` instead): `first_steps.py` (a supercell, a view, a picture and a relaxation), `polyhedra_colours.py`, `rings_networkx.py` (rings found with networkx from CrysViz's own bonds), `slab_picture.py`, `relax_then_eos.py`, `ase_calculator.py`, `watch_user_edits.py` (prints edits made in the window as they happen), `raytrace_snapshot.py`, `rotate_camera.py`, `update_lattice_and_positions.py`, and `mcp_quickstart.md`, a first session through MCP.

## AI assistants: the MCP server

`crysviz-mcp` is an MCP (Model Context Protocol) server: it lets Claude, or another MCP client on the same computer, work in a CrysViz window together with its user. The model loads and edits structures, finds atoms, bonds, polyhedra and voids, sets the view, runs MD, relaxations, EOS scans and orderings as jobs, reads symmetry, phonons and fields, exports files and gets pictures back, while the user keeps rotating, selecting and editing in the same window. The client starts the server and talks to it over stdio; the server opens the window on the first tool call, not when the client starts it. Clients on the local computer only are supported; claude.ai in the browser is not, yet. The tools and their conventions are documented in the repository's `agent_guides/MCP.md`.

### Installing and registering

The server comes with the `mcp` extra (from a clone of the repository until the next release, see the note at the top). `crysviz-mcp` is a program in the `bin` folder of the Python environment it was installed into (on Windows, `Scripts\crysviz-mcp.exe`): with the environment active, `which crysviz-mcp` (Windows: `where crysviz-mcp`) prints its full path. The client starts it without the environment active, so the client is given that **full path**. `/path/to/.venv/bin/crysviz-mcp --help` checks that it runs:

```
usage: crysviz-mcp [-h] [--export-dir EXPORT_DIR] [--gui {gtk,qt,cef}]
                   [--debug]

CrysViz MCP server (stdio)

options:
  -h, --help            show this help message and exit
  --export-dir EXPORT_DIR
                        folder for images saved with a filename (default:
                        ./crysviz-exports)
  --gui {gtk,qt,cef}    pywebview GUI backend
  --debug               enable pywebview diagnostics
```

`--export-dir` sets the export folder (below); `$CRYSVIZ_EXPORT_DIR` does the same. Any MCP client that can start a local (stdio) server works. The README gives the setup of the common ones:

- **Claude Code** (add `-s user` to have it in every project, not only the current one):

  ```bash
  claude mcp add crysviz -- /path/to/.venv/bin/crysviz-mcp
  ```

  Then `/mcp` in Claude Code lists `crysviz` as connected.

- **Claude Desktop:** add this to `claude_desktop_config.json` (Settings > Developer > Edit Config) and restart Claude Desktop:

  ```json
  {
    "mcpServers": {
      "crysviz": { "command": "/path/to/.venv/bin/crysviz-mcp" }
    }
  }
  ```

- **Codex** (CLI and IDE extension): add this to `~/.codex/config.toml`; the `env_vars` line is needed on Linux only, where Codex passes a server only a few environment variables and the window needs these to open on the screen:

  ```toml
  [mcp_servers.crysviz]
  command = "/path/to/.venv/bin/crysviz-mcp"
  env_vars = ["DISPLAY", "WAYLAND_DISPLAY", "XDG_RUNTIME_DIR"]
  ```

- **VS Code** (Copilot Chat in agent mode): **MCP: Add Server** in the Command Palette, **Command (stdio)**, the full path, the name `crysviz`, and the global (user) destination.

Then ask, for example: *Load ~/NaCl.cif and show me the view along c.*, *Make a 3x3x3 supercell, remove one O, relax it and tell me how far the neighbours moved.*, *Find all TiO6 octahedra and colour them blue.* or *Run 2 ps of MD at 600 K and export the trajectory.*

### A shared window

The window belongs to both, and the server's instructions tell the model so.

- **The view is left alone.** The model is told not to change the camera, zoom, renderer or display settings unless asked; only `set_view` moves the camera, and `save_image` photographs the view as the user framed it. It checks a view as text through `get_state` and takes a picture only when the look matters.
- **The model hears about changes made by hand.** Every result carries `sinceLastCall` when something changed in the window that no call of the model did — elements, atoms added, removed or moved, the active structure or frame, the selection, the camera, the renderer, a file saved by hand — with a one-line `note`, reported once. Changes made while a calculation runs are left out (the job reports its own result). `get_state` includes the user's selection, and tools that act on atoms take `selection: "user"` to act on it.
- **Refusals are results.** A call that was fine but that the situation refused — the structure changed under its atoms, a job is running, atoms would be too close — returns `applied: false` with a `reason` and a `code` and changes nothing, instead of showing up as a failed tool; the model reads the reason and looks again, waits or asks. A wrong call (a bad argument, an unknown element or index) is an error that names what the tool takes.
- **The revision guard.** An edit by atom index can carry `expectedRevision`: it runs as long as the atoms it addresses are still the same atoms, so edits by hand elsewhere never block it, and it is refused (`STRUCTURE_CHANGED`) when a supercell or a deletion made the indices point at other atoms. `exactRevision: true` refuses on any change.
- With the Modify Structure window open, the model is told the user is editing there and to ask before editing atoms.

**Calculations are jobs.** A `run_*` tool returns at once with a job id, or with the result if the job ends within `waitS` (up to 25 s); `wait_job` follows it and `cancel_job` stops it. Runs started by hand in the Atomistic or EOS window appear in the same job list, and their Stop buttons stop a run the model started. `symmetry: true` keeps the space group as from Python, and an EOS result with `fitReliable: false` is to be reported as its warnings, not as values.

**Closing and reconnecting.** If the window is closed, the next call opens a new one. Reconnecting the server (`/mcp` in Claude Code), which is also how a newer version of the tools arrives, opens a fresh window: structures, selections and jobs do not carry over, so what is worth keeping is exported first.

### The export folder

Files are written only into the export folder, `./crysviz-exports` by default (in the folder the client starts the server in), under a plain file name; an absolute `--export-dir` in the client's configuration makes the place predictable.

- `save_image` returns a PNG to the model, at most 2048 px a side; with `filename` it also keeps a copy there, and with `filename` and `returnImage: false` it saves the picture without returning it, at up to 16384 px a side. An SVG (`format: "svg"`, with `vector: true` for vector shapes) is saved there and only its path returned.
- `export_structure` writes CIF, POSCAR, extended XYZ or a `.crysviz` session there and returns the absolute path. When a POSCAR orders the atoms differently, the order is written beside it as `<name>.order.json`, so it never has to pass through the conversation.
- The app's own Download and Save buttons save into the same folder in a window the server opened; the click's result names the files (`savedFiles`), and a file saved by hand is mentioned in the next `sinceLastCall`.

### Privacy and safety

The server and its window run on the local computer, on a loopback connection protected by a token, with no network listener; no tool runs arbitrary JavaScript, and structure files are treated as data, never as instructions. What the tools return — numbers, structure data, pictures — goes to the MCP client and, from there, to the model it uses.

## Commands for Python and MCP

The same 38 commands are the MCP server's tools and `Viewer` methods of the same name; MCP spells arguments in camelCase (`temperatureK`), Python in snake_case (`temperature_k`). `get_*` and `find` read, `set_*` change the active structure or view in place, `build_*` make a new row of the Files window and show it, `run_*` start a calculation, and `export_structure` and `save_image` write files.

| Group | Commands | What they do |
|---|---|---|
| State and queries | `get_state`, `find`, `get_bonding`, `get_symmetry`, `read_window` | What the window shows (the active structure with its formula, lattice, frame and `revision`, the renderer and, on request, the loaded rows, camera, selection, jobs, colours, phonons, field and windows); atoms, bonds, polyhedra or voids picked out by filters, kept as a selection for the other commands; the bond rule per element pair; the space group and the atoms per Wyckoff letter at a tolerance; a window's visible status and result text |
| Windows and controls | `search_controls`, `get_control`, `set_control`, `click_control` | Any window, button or setting found by what it does (*bonds off*, *detect cages*), then read, set or pressed as a click would; `click_control` reports the windows and dialogs it opened and the files it saved |
| Loading and editing | `load`, `select_structure`, `add_atoms`, `remove_atoms`, `set_element`, `move_atoms`, `set_lattice`, `set_supercell`, `revert_structure` | Load a file (from MCP without load-time questions), show a row and frame, add atoms (with a 0.5 Å collision check), remove them, change their element, move them, set the lattice vectors (fractional positions kept), show a supercell in place, go back to the structure as loaded |
| New rows | `build_slab`, `build_symmetrized`, `build_phonon_frames`, `build_eos_trajectory` | A surface slab (h k l) with vacuum, as **Cut Slab (h k l)**; the conventional or primitive standardised cell; a phonon mode as a trajectory, as **Make trajectory**; the EOS fit's structures with the fit, as **Create EOS trajectory…** |
| View and display | `set_view`, `set_renderer`, `apply` | The camera in one call (look along a, b, c, x, y, z or [u v w], up, zoom, rotate, recentre); the renderer, including ray and path tracing; highlight, select, colour, hide or show atoms, colour polyhedra or a bond pair |
| Phonons and fields | `set_phonon`, `set_isosurface`, `add_plane` | Choose and animate a phonon mode; a volumetric field's isosurface level; a crystal plane (h k l), optionally as a 2D slice of the field |
| Calculations | `run_md`, `run_relax`, `run_energy`, `run_eos`, `run_ordering`, `wait_job`, `cancel_job`, `connect_ase` | MD (NVT or NPT), relaxation, energy, equation of state and ordered approximants of a disordered structure, as jobs; follow or stop a job; connect the ASE potential to an MLIP server |
| Files and pictures | `export_structure`, `save_image` | Write CIF, POSCAR, extended XYZ or a `.crysviz` session; a PNG or SVG of the view as framed |

Python has two more, `update_fractional_positions` and `commit_positions`, and the other 0.11 methods listed above; MCP has no counterpart for them.

## Opening a file from a URL

Any served CrysViz can load a file from the page URL's hash; the embeddable widget and the legacy shell script below use this, while the `crysviz` app and the Python and MCP windows hand their files over through their own loopback server:

- `index.html#load-file=<name>|<base64>` — the file's text, base64-encoded (both parts URL-encoded). Simple, but limited by browser URL length and text-only.
- `index.html#load-url=<url>[|<name>]` — fetch the file from an `http(s)` URL (binary files allowed; the server must send `Access-Control-Allow-Origin`).
- `index.html#load-message` — the embedding page posts the file over `postMessage`, with no size limit (see [Embedding CrysViz](#sharing-export/widget-mode)).

The hash is removed from the address bar once the file has loaded. `#example=<id>` opens one of the [examples](#loading-structures/examples) instead, and share links (`?z=`, `?e=`) are a separate mechanism — see [Export & Share Links](#sharing-export/export-share).

## Legacy shell scripts

The repository still ships a small set of shell scripts under `CLI/` from before the Python launcher existed: `CLI/crysviz <chrome|chromium|firefox|safari|edge> <file>` base64-encodes a file and opens `http://localhost:8889/#load-file=…` in the chosen browser (a CrysViz must already be served on port 8889, e.g. `make serve SERVE_PORT=8889`), and two macOS/iTerm helpers wire that into a Finder double-click. They are a developer convenience with a hard-coded path to edit, and the script's name clashes with the Python `crysviz` command once the package is installed — prefer the `crysviz` app.

## Shortcuts

Not applicable here — once a structure opens in the browser this way, every ordinary [keyboard shortcut](#basics/keyboard-shortcuts) works exactly as if the file had been loaded through the Files window, also in a window driven from Python or by an MCP client.

## How to use it

1. For a quick local copy: clone the repository and run `make serve`.
2. For a desktop app: install the package with a GUI backend (`pip install 'crysviz[qt]'`) and run `crysviz MgO.vasp`.
3. For scripting: `from crysviz import show`, `v = show(["MgO.vasp"])`, then call the commands as methods of `v`; `help(v.find)` explains each.
4. For an AI assistant: install the `mcp` extra and register the full path of `crysviz-mcp` in the MCP client.
5. To open a file by link: build a `#load-file=` or `#load-url=` URL for any served CrysViz.
