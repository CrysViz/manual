# Loading, Building & Modifying Structures: Command Line, Standalone App & Python API

CrysViz is a static web app, but it does not have to be used through [crysviz.org](https://crysviz.org). It can be served locally, run as a standalone desktop application with the `crysviz` launcher or driven from Python, and it can open a file straight from a URL.

## Running CrysViz locally

Clone the repository from [github.com/CrysViz/crysviz](https://github.com/CrysViz/crysviz) and start the bundled development server:

```
make serve
```

It serves the `docs/` folder on `127.0.0.1` (loopback only), starting at port 8000 and probing upward if that port is taken, and prints the URL to open. A plain `python3 -m http.server` from `docs/` also works, but `make serve` additionally disables caching and sends the CORS headers that widget embedding needs.

## The `crysviz` launcher (standalone app)

The Python package turns CrysViz into a desktop application. It needs Python ≥ 3.12 and [pywebview](https://pywebview.flowrl.com/) with a native GUI backend; we suggest a venv created with `--system-site-packages` so pywebview can reach the system GTK/Qt libraries:

```
python3 -m venv --system-site-packages .venv
source .venv/bin/activate
python -m pip install -e .          # from the cloned repository
```

(`pipx install` or `uv tool install` are good alternatives; the `crysviz[gtk]` / `crysviz[qt]` extras pull pywebview's backends.) Then:

```
crysviz [--browser] [--no-open] [--port PORT] [--gui {gtk,qt,cef}] [--debug] [FILE ...]
```

- With no flags, `crysviz` serves the bundled app on the loopback address `http://127.0.0.1:29317` and opens it in a native window. The address is the same at every launch, so what CrysViz keeps in the browser storage — the settings (see [Storage & Privacy](#sharing-export/storage-privacy)) — is there again at the next launch.<!-- Not yet in CrysViz (Keep structures after reload needs more testing): "the settings, and the loaded structures when Settings ▸ Storage ▸ **Keep structures after reload** is on" --> When port 29317 is taken (by another CrysViz or another program), the launcher takes any free port instead: that launch works, but does not see the stored data.
- `FILE ...` — structure files to load at start, in any format CrysViz reads.
- `--browser` — print the URL and open it in the system browser instead of a native window; `--no-open` just prints the URL and keeps serving until Ctrl-C.
- `--port` — pick another loopback port (default: 29317, or any free port when it is taken); `--port 0` takes any free port.
- `--gui` — force a pywebview backend; `--debug` enables launcher diagnostics; `--version` prints the version.

This works on every OS and replaces the older macOS-only double-click scripts.

## Python API

With the package installed, CrysViz can be remote-controlled from Python:

```python
from crysviz import Payload, Viewer, show

payload = Payload("silicon.cif", "data_Si\n_cell_length_a 5.43\n")
with Viewer([payload]) as viewer:
    structures = viewer.list_structures()
    viewer.select(structures[0].id, frame=0)
    viewer.update_lattice([[5.7, 0.0, 0.0], [0.2, 5.4, 0.0], [0.0, 0.0, 5.2]])
    viewer.update_fractional_positions([[0.0, 0.0, 0.0]], commit=False)
    viewer.commit_positions()
    viewer.recenter_camera()

# Equivalent concise construction; returns once the window is ready.
viewer = show(["structure.cif"])
```

- `Viewer(sources)` takes file paths or `Payload(name, data)` snapshots and does nothing until started; `show(...)` creates, starts and returns when the window is ready. Use `Viewer` as a context manager so the window is closed and cleaned up.
- Synchronous controller methods: `load`, `list_structures` (stable, opaque structure IDs), `select(id, frame)`, `update_lattice` (three Cartesian row vectors in Å, keeps fractional positions), `update_fractional_positions(positions, commit=False)` and `commit_positions()` (fast in-place update, then a full periodic/topology rebuild), `recenter_camera`, `rotate_camera(angle_degrees, axis="y")`, `set_render_pipeline(pipeline_id)`, and `save_image(path, width=800, height=600, margin=0, transparent=False, structure_only=False)` which writes a PNG and returns its path.
- Events: subscribe with `viewer.on("ready" | "structure_loaded" | "active_structure_changed" | "error" | "closed", callback)` and unsubscribe with `off`; callbacks run on a dedicated worker thread.
- Failures are typed (`ViewerStartupError`, `ViewerClosedError`, `ViewerCommandTimeout`, `ViewerProtocolError`, `BrowserCommandError`), and a command timeout closes the private host rather than leaving a wedged window.

Three self-contained examples live in the repository's `examples/` folder: a camera orbit, a ray-traced PNG snapshot, and a lattice/position update. The parent process and the viewer talk over a private loopback connection with a JSON protocol; no pickle is used and the bootstrap secret never appears on a command line.

## Opening a file from a URL

Any served CrysViz can load a file from the page URL's hash — this is also what the launcher and the embeddable widget use:

- `index.html#load-file=<name>|<base64>` — the file's text, base64-encoded (both parts URL-encoded). Simple, but limited by browser URL length and text-only.
- `index.html#load-url=<url>[|<name>]` — fetch the file from an `http(s)` URL (binary files allowed; the server must send `Access-Control-Allow-Origin`).
- `index.html#load-message` — the embedding page posts the file over `postMessage`, with no size limit (see [Embedding CrysViz](#sharing-export/widget-mode)).

The hash is removed from the address bar once the file has loaded. Share links (`?z=`, `?e=`) are a separate mechanism — see [Export & Share Links](#sharing-export/export-share).

## Legacy shell scripts

The repository still ships a small set of shell scripts under `CLI/` from before the Python launcher existed: `CLI/crysviz <chrome|chromium|firefox|safari|edge> <file>` base64-encodes a file and opens `http://localhost:8889/#load-file=…` in the chosen browser (a CrysViz must already be served on port 8889, e.g. `make serve SERVE_PORT=8889`), and two macOS/iTerm helpers wire that into a Finder double-click. They are a developer convenience with a hard-coded path to edit, and the script's name clashes with the Python `crysviz` command once the package is installed — prefer the launcher.

## Shortcuts

Not applicable here — once a structure opens in the browser this way, every ordinary [keyboard shortcut](#basics/keyboard-shortcuts) works exactly as if the file had been loaded through the Files window.

## How to use it

1. For a quick local copy: clone the repository and run `make serve`.
2. For a desktop app: install the package in a venv and run `crysviz myfile.vasp`.
3. For scripting: `from crysviz import show`, then call the controller methods on the returned viewer.
4. To open a file by link: build a `#load-file=` or `#load-url=` URL for any served CrysViz.

> **Note:** The standalone application and the Python API are new in CrysViz 0.10 — please report rough edges on GitHub.
