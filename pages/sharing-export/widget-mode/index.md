# Sharing, Export & Storage: Embedding CrysViz (Widget Mode)

Adding `?widget=1` to the CrysViz URL turns the full app into a compact, interactive structure viewer for an `<iframe>` — for a database entry page, a lab website, or an online lecture. It is the same app, not a separate build, and it needs no server of its own: the iframe points at `https://crysviz.org/index.html?widget=1`.

## What the widget shows

- **The structure**, with spin arrows on every periodic image.
- A **composition legend** (lower right) and a small **axes gizmo** (lower left).
- A **camera control** (top right): view along *a*, *b* or *c*, and reset.
- The **CrysViz logo** (top left) is the menu:
  - **Open in CrysViz** — the same structure in the full app, in a new tab.
  - **Structures** — **As loaded** / **Conventional** / **Primitive** (the cells are built in the browser with Moyo, and magnetic moments are remapped onto them).
  - **Shading** — **Metallic** / **Matte** / **Cel shading**, plus **Ray tracing** / **Path tracing** when enabled.
  - **Bonds** and **Polyhedra** toggles.
  - **Download POSCAR / CIF** of the cell shown.
  - Any links the embedding page adds.

<img src="widget.png" alt="CrysViz in widget mode: structure, legend, gizmo and camera control, with the CrysViz logo, which opens the menu, top left" width="520">

## The URL

```
https://crysviz.org/index.html?widget=1[&control=1][&tracers=1][&theme=dark|light][&prefs=1]#<route>
```

| Option | Effect |
| --- | --- |
| `widget=1` | widget mode (required) |
| `control=1` | let the host page drive the widget over `postMessage` (step or play a trajectory, switch frames, recentre the view, link the cameras of two widgets) |
| `tracers=1` | offer ray and path tracing in the Shading menu |
| `theme=dark` / `light` | force the theme instead of following the OS |
| `prefs=1` | re-apply the per-structure settings this browser saved for the same structure in the full app (atom colours and sizes, focus regions, spin and force arrow settings, crystal planes, the supercell and others; see [Storage & Privacy](#sharing-export/storage-privacy)) |

The part after `#` says where the structure comes from:

| Route | Use |
| --- | --- |
| `#load-file=<name>\|<base64>` | the file in the URL — simplest, for small text files |
| `#load-url=<url>[\|<name>]` | fetched from an `http(s)` URL; the server must allow cross-origin requests |
| `#load-message` | posted by the embedding page — no size limit, binary allowed |

The file can be anything CrysViz reads, or a `.crysviz` session. Sessions can carry two widget-only extras: `frameKinds`, labelling precomputed conventional/primitive frames so no symmetrisation runs in the browser, and `menuLinks`, adding the embedding site's own links to the logo menu.

## Embedding it

```html
<iframe title="Crystal structure" width="480" height="480"
  sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads"
  referrerpolicy="no-referrer"
  src="https://crysviz.org/index.html?widget=1#load-url=https://example.org/NaCl.cif"></iframe>
```

The iframe does not need (and should not get) `allow-same-origin`; the popup permissions are for **Open in CrysViz** and the added menu links, the download permission for **Download POSCAR / CIF**. A self-hosted copy must send `Access-Control-Allow-Origin` headers on its files (`make serve` does this locally).

The complete message protocol, the `.crysviz` payload format and a working host page are documented in the repository: `agent_guides/Widget.md`, the README's "Widget mode / embedding" section, and `docs/widget-embed-demo.html`.

## How to use it

1. Put the structure file somewhere reachable over https with CORS enabled (or post it from the host page with `#load-message`).
2. Add an iframe pointing at `index.html?widget=1#load-url=<file URL>`, with the sandbox attributes above.
3. Add `control=1` if the host page should drive the widget, `tracers=1` for ray-traced shading, `theme=…` to match the site.

> **Note:** The widget has no keyboard shortcuts, windows or storage of its own — it is a view, not an editor. "Open in CrysViz" hands the structure to the full app for anything more.

## Walkthrough: a widget on a web page

The host page here is a plain HTML file: the `<iframe>` from [Embedding it](#sharing-export/widget-mode) next to a short description. The structure, conventional rock-salt NaCl as an 8-atom POSCAR, travels in the URL as `#load-file=NaCl.vasp|<base64>`, where `<base64>` is the file's contents in Base64 (`base64 -w0 NaCl.vasp` prints it on Linux).

1. Open the page. The widget draws the structure with the composition legend (lower right), the axes gizmo (lower left) and the camera control (top right); the CrysViz logo (top left) is its menu.

   <img src="wt_widget_1.png" alt="A host page with an embedded CrysViz widget showing conventional NaCl, next to a short description: NaCl (rock salt), space group Fm-3m (225), a = 5.64 Å" width="818">

2. Click the CrysViz logo ① to open the menu: **Open in CrysViz**, **Structures**, **Shading**, **Bonds** / **Polyhedra** and the downloads (in a 480 px frame the menu scrolls to reach its last entry, **Download CIF**). Under **Structures**, click **Primitive** ②. **As loaded** is the cell from the file; **Conventional** and **Primitive** are built in the browser from the structure's symmetry.

   <img src="wt_widget_2.png" alt="The widget's logo menu, the logo marked 1: Open in CrysViz, Structures (As loaded, Conventional, Primitive — Primitive marked 2), Shading, Bonds, Polyhedra, Download POSCAR" width="494">

3. The menu closes, and the 8-atom conventional cell (4 Na + 4 Cl) becomes the 2-atom primitive cell: one Na and one Cl, with three edges of 3.99 Å (*a*/√2) at 60° to each other — the smallest cell that repeats the face-centred cubic lattice. Click **c** ③ in the camera control to look along *c*: the cell outline is a parallelogram with Na at its corners and Cl in its centre.

   <img src="wt_widget_3.png" alt="The widget after choosing Primitive: the two-atom primitive NaCl cell viewed along c, with the c button marked 3" width="494">

For a host page that drives the widget (steps through a trajectory, links two cameras), the URL gets `control=1`; the demo page `docs/widget-embed-demo.html` in the repository plays a trajectory that way.
