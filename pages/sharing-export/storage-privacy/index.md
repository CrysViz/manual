# Sharing, Export & Storage: Storage & Privacy

CrysViz is a static page that runs entirely on the local device. By default, nothing that is loaded or created in it leaves the browser — the only exceptions are features that are used explicitly, listed below.

## What CrysViz remembers

CrysViz keeps its **settings** in the browser's local storage, so they survive a reload:

- the window layout, which panels have been added to the main dock (see [Adding Panels & Functionalities](#basics/adding-panels)), the height of the Files list and whether its **Parameters** section is open, and the Windows, Warnings, Graphics, Memory and Text settings of the Settings window (its Measurements and Atom labels settings last for the session only),
- theme mode and palette, font scale, camera and feature locks,
- [Custom User Settings](#colors-colormaps/custom-defaults) (default colours, radii, bond distances) and the [keyboard shortcuts](#basics/keyboard-shortcuts),
- image-export preferences, and the last answer to whether a CIF's errors should be read (see [Errors from CIF Files](#measurement/cif-errors)),
- for the [Atomistic window](#backend/backend-modes): the PET-MAD **model** chosen last, the models and catalogues added **from a link…** (with a copy of each catalogue's list of models, so that the list also works offline), the **threads** setting and whether **multi-threaded** is on, and the ASE **server** address with the **model** chosen on that server last (see [Connecting an ASE Backend](#backend/ase-backend)),
- **per-structure preferences** for up to 40 recently used structures, recognised by the content of the file and re-applied when the same file is loaded again: atom colours, atom and bond sizes, changed bond lengths, [focus regions](#visual/focus-regions), the isosurface value, colour and opacity of a volumetric field, crystal planes (with the field and colour map shown on them), spin and force arrow settings, saved selections (see [Selecting Atoms](#measurement/selecting-atoms)), the supercell and the cell boundary.

PET-MAD model files, once downloaded, are kept in the browser's cache, so a model loads again without a new download. The region last chosen for an image export (see [Export & Share Links](#sharing-export/export-share)) is kept for the browser session only.

The [desktop app](#loading-structures/CLI_OS), and windows opened from Python or by `crysviz-mcp`, are served from `http://127.0.0.1:29317`. Their settings belong to that address, apart from those of crysviz.org, and carry over between launches. A launch that finds the port taken uses another one and starts with the defaults.

**Loaded structures themselves are not kept**: a reload starts with the default structure. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session.

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
**Loaded structures themselves are not kept** unless Settings ▸ Storage ▸ **Keep structures after reload** is switched on (below): with it off, a reload starts with the default structure. Saving a `.crysviz` file (see [Export & Share Links](#sharing-export/export-share)) keeps a session either way, also for another device.
-->

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
## Keeping structures after a reload

Settings ▸ **Storage** ▸ **Keep structures after reload** is off until it is switched on; the choice is remembered in this browser and applies to every CrysViz tab. While it is on, CrysViz stores every structure of the Files list in the browser's private file storage on this device and loads them back when it starts again, even after the browser has been closed. Nothing leaves the device.

- **What is stored:** each structure as a `.crysviz` session — what **Download ▾ ▸ CrysViz** saves: all frames with their energies, forces, stress and spins, the colours and styles, volumetric fields, crystal planes, the settings of MD runs and relaxations, the MD plot and the velocities of a trajectory's last frame (so **Continue MD** goes on after the reload); and which structure and frame was shown, the display settings, the camera and the measurements. The start-up example is not stored while it is untouched.
- **What comes back:** the structures in their order, with the same structure and frame shown and the view as it was; no start-up example is loaded then. A share link or a file opened at the start (for example by the [desktop app](#loading-structures/CLI_OS)) loads first and stays the one shown, with its own view; the kept structures come back below it.
- **When:** a structure is stored about two seconds after it changes, and the trajectory of an MD run or a relaxation when the run ends — a reload while a run is going loses that run. Switching to another tab, closing the tab and a keyboard reload store whatever is waiting at once. A trajectory whose frames an MD run kept on disk is kept by naming its frames file, not copied, so it is back at once however long it is (see [Trajectory Player](#trajectories/trajectory-player)).
- **How much:** all kept structures together, of all tabs, may take **5 GB**; the browser may allow the site less. A structure that does not fit, or is too large to write as one session (about 0.5–1 GB), is not kept, and the status line names it (*Not kept: … (…)*).

The line under the switch says what is kept, for example *2 structures kept in this browser (8 kB of 5 GB).* With the switch off it reads *Off: loaded structures are lost when the page is reloaded or closed.* *The browser may clear them when the disk runs low.* means the browser has not promised to keep the site's storage: structures that cannot be lost are worth downloading as well. Private windows often allow no file storage at all; the line then starts with *Not available here*.

Switching it off deletes everything it stored, in every tab. When structures are stored it asks first (*Stop keeping structures?*, with **Cancel** and **Delete and turn off**); the structures open at that moment stay open, and a reload then loses them. **Clear local data** deletes the kept structures too, and so does clearing the site's data in the browser.

### Several tabs

Every CrysViz tab keeps its own structures, and a reload brings back that tab's. A duplicated tab starts a list of its own. The structures of a closed tab stay kept: the next new CrysViz tab — even after the browser has been closed — asks **Structures from closed tabs**, *… structures were kept from CrysViz tabs that have been closed. Open them in this tab?*

- **Open them** loads them into the new tab.
- **Not now** leaves them kept; the new tab starts with the start-up example, and the next new tab asks again.
- **Stop keeping structures** deletes every kept structure in this browser, including those of open tabs, and switches **Keep structures after reload** off (Settings ▸ **Storage** switches it on again).

A new tab asks before anything is drawn; one opened with a share link or a file asks once that is shown, and **Open them** puts them below it. In a tab that is already open, **Open them here** (under the status line, shown while closed tabs' structures are kept) loads them below the tab's own. The status line then counts each kind, e.g. *0 structures kept from this tab (0 MB), 2 from closed tabs (8 kB): 8 kB of 5 GB together.*, and the 5 GB limit counts all of them.

<img src="keep_closed_tabs.png" alt="The Structures from closed tabs dialog: 2 structures were kept from CrysViz tabs that have been closed. Open them in this tab?, with the choices Open them, Not now and Stop keeping structures" width="478">

<img src="keep_storage_tabs.png" alt="The Storage section of the Settings window in an open tab: Keep structures after reload switched on, the status line counting 0 structures from this tab and 2 from closed tabs, and the Open them here button" width="380">
-->

## Reload warning

So that a stray key press does not throw work away, CrysViz asks first when <kbd>⌘ <span class="key-sep">+</span> R</kbd>, <kbd>Ctrl <span class="key-sep">+</span> R</kbd> or <kbd>F5</kbd> is pressed while there is something to lose: any structure that was loaded, pasted, built or computed, and also the start-up example once it has been changed — atoms recoloured, resized or hidden, measured, edited or tiled into a supercell, given arrows or planes. **Reload CrysViz?** says how many structures would be lost and how to keep them: download them first (**Download ▾ ▸ CrysViz** keeps everything in one file).<!-- Not yet in CrysViz (Keep structures after reload needs more testing): "or turn on Settings ▸ Storage ▸ **Keep structures after reload**" --> **Stay** is the default (and what <kbd>Esc</kbd> does), so a second stray key press never reloads; **Reload and lose them** reloads.

<img src="reload_warning.png" alt="The Reload CrysViz? dialog: The loaded structure will be lost, with the buttons Stay and Reload and lose them" width="478">

The browser's own reload button, closing the tab and typing a new address cannot show CrysViz's dialog — browsers do not allow it — so they show the browser's standard *Leave site?* prompt instead. With only the untouched start-up example loaded nothing is at stake, and no warning appears. **Disable reload warning** in the Settings window's **Warnings** section switches both off.

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
With **Keep structures after reload** on, a reload loses only what is not stored. A keyboard reload first stores whatever is waiting and then reloads without asking; the dialog appears only for structures that would still be lost — one too large to keep, or the trajectory of a run that is still going — and names them (*One structure is not kept in this browser as it is now: … The other structures come back after the reload.*). The browser's *Leave site?* prompt likewise stays away while everything is stored.
-->

Switching **multi-threaded** PET-MAD on or off in the Atomistic window reloads CrysViz as well. That reload is always asked about first, even with only the start-up example loaded and even with **Disable reload warning** on: a **Reload CrysViz?** dialog lists what would be lost — the loaded structures, relaxations, MD runs, scans and benchmarks still running, and results not downloaded (plots, benchmark tables, the loaded potential model). **Cancel** is the default; **Reload** goes ahead.
<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
Switching **multi-threaded** PET-MAD on or off in the Atomistic window reloads CrysViz as well. That reload is always asked about first, even with only the start-up example loaded and even with **Disable reload warning** on: a **Reload CrysViz?** dialog lists what would be lost — the loaded structures (with **Keep structures after reload** on, only those not stored as they are now), relaxations, MD runs, scans and benchmarks still running, and results not downloaded (plots, benchmark tables, the loaded potential model). **Cancel** is the default; **Reload** goes ahead.
-->

## The Settings window

The **Settings** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd>, last in the left dock) holds, from top to bottom:

- **Measurements** — label size, atom-highlight style and opacity, line style and opacity, and the distance/angle colours (see [Distances & Angles](#measurement/distances-angles)).
- **Atom labels** — the size of the atom names (**Names**) and of the charge badges (**Charges**) in the 3D view (see [Atom labels and charges](#colors-colormaps/atom-bond-styling)).
- **Windows** — **Drag into dock**, **Drag out of dock**, **Only drag windows by handle**, **Always show small drag handles** (see [Windows, Docking & Layout](#basics/panels-layout)).
- **Warnings** — **Disable raytracing warning**, **Disable reload warning**, and **Collapse potential accuracy warning**, which folds the accuracy note of the machine-learned potentials (in the Atomistic, EOS, Order Structure and phonon windows) to a small orange ⚠ that opens it again; the note's own **Collapse** button sets the same switch. NEP's high-pressure warning always shows in full.
<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
- **Storage** — **Keep structures after reload**, with a status line of what is kept and, when closed tabs' structures are kept, **Open them here** (see *Keeping structures after a reload* above).
-->
- **Graphics** — **Allocated GPU memory** (0.25–8 GiB, default 1 GiB), the budget for rendering exported images.
- **Memory** — **Trajectory memory** (0.5–16 GiB in steps of 0.5 GiB, default 2 GiB): how much memory the frames of a loaded trajectory may take. A trajectory that would need more asks what to load — every n-th frame, the first frames, or everything (see [Trajectory Player](#trajectories/trajectory-player)).
- **Text** — **Overall font scale**.
- **Reset UI** — puts every window back to its default place without touching anything else (including which windows have been added).
- **Clear local data** — after a confirmation (*Clear all saved local data?*), wipes everything CrysViz keeps in the browser's local storage, including the per-structure preferences, and returns the main dock to the essential windows; it takes effect on the next load. Model files in the browser's cache are not removed.
<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
- **Clear local data** — after a confirmation (*Clear all saved local data?*), wipes everything CrysViz keeps in the browser's local storage, including the per-structure preferences, deletes the kept structures and switches **Keep structures after reload** off, and returns the main dock to the essential windows; it takes effect on the next load. Model files in the browser's cache are not removed.
-->

<img src="settings_panel.png" alt="The Settings window: Measurements, Atom labels, Windows, Warnings with Collapse potential accuracy warning, Graphics, Memory with Trajectory memory at 2 GiB, Text, and the Reset UI and Clear local data buttons at the bottom" width="380">

## When data leaves the device

Only through features that are used explicitly:

- **Online databases** — an OPTIMADE or Alexandria lookup sends the request to the chosen provider. Opening a share link that names a database entry fetches that entry from Alexandria or the Materials Project's OPTIMADE service.
- **ASE backend** — a connected backend, at the address in the Atomistic window's **server** field (`http://localhost:5001` unless changed), receives the structure's positions, species and lattice (see [Connecting an ASE Backend](#backend/ase-backend)). A backend run by someone else (reached through a forwarded port) may keep its own server logs.
- **Downloads of program components**, which send no structure data: PET-MAD model weights (from Hugging Face), models and catalogues added **from a link…** (from the server the link points to; an added catalogue is fetched again in each session, so that new models in it appear), SciPy/Pyodide for EOS fitting, Plotly for some plots, and the QR-code library for the Share dialog (from public CDNs).
- **Widget mode** `#load-url=` fetches the URL the embedding page supplies.
- **MCP server** — with `crysviz-mcp`, what its tools return (structure data, numbers, pictures) goes to the MCP client and from there to the AI model the client uses (see [Command Line, Standalone App & Python API](#loading-structures/CLI_OS)).

## Privacy notes

- No cookies, local storage, or similar mechanisms are used for advertising, analytics, profiling, or cross-site tracking; the storage CrysViz uses is limited to what the features in use need.
- The server delivering the website (or its hosting provider) receives the usual technical information — requested page, time, browser type, referrer, IP address — for delivery, security and aggregate statistics.
- The full legal and privacy statement is in the **About** dialog (click the CrysViz logo).

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd> opens the Settings window, where **Clear local data** and **Reset UI** live.
