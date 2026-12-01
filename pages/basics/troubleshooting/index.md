# Basics: Troubleshooting & FAQ

## CrysViz is slow or the tab freezes

- Everything runs on the device itself, so large structures, long trajectories, volumetric fields and in-browser MD all use its own CPU, GPU and memory. A freeze of a few seconds during a heavy step is expected on smaller devices.
- **Ray tracing** and **path tracing** are much slower than the default pipeline. Switch back to **Depth peeling (default)** in the Visual window's **Rendering** section while working, and use the tracers only for the final image (see [Rendering & Display Quality](#visual/rendering-quality)).
- For trajectory playback, keep the Trajectory window's **Render** setting on **Auto**: it moves atoms, bonds and polyhedra in place instead of rebuilding every frame, also while atoms are coloured by force, bonds by length or polyhedra by a property. With polyhedra on a large cell, leave the polyhedra search (Features ▸ **Show Polyhedra** ▸ **Fast | Auto | Advanced**) on **Auto** (or **Fast**) and **Complete Polyhedra** off. On structures of 20,000 atoms or more, **Show Bonds**, **Neighbour Bonds**, **Show Polyhedra**, **Complete Polyhedra** and **Show Periodic Images** are greyed out while a trajectory plays — pause first to change them (see [Trajectory Player](#trajectories/trajectory-player)).
- Firefox and Chrome currently work best.

## The 3D view stays empty or black

CrysViz needs WebGL. Check that hardware acceleration is enabled in the browser's settings, and try another browser. Very old or locked-down machines may not offer WebGL at all.

## Plots, the QR code or the EOS fit don't appear

A few components are downloaded on first use from public content-delivery networks: the plotting library used by histograms and analysis plots, the QR-code library of the Share dialog, and SciPy (via Pyodide) for EOS fitting. Without a network connection — or behind a firewall that blocks those hosts — the plots show "Plotting is unavailable offline" and the fit cannot run. PET-MAD model weights are downloaded the same way. Everything else works offline.

## I can't find a window or a setting

Press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) and type what to look for — the window's name, a button's label, or just the task (*lattice vibrations*, *relaxation*, *screenshot*). The search also finds windows that are not in the main dock yet; choosing one adds it. To see every window at once, click **＋ Add panels** under the search field and then **Add all**. See [Functionality Search](#basics/functionality-search) and [Adding Panels & Functionalities](#basics/adding-panels).

## My structures are gone after a reload

Loaded structures are not stored in the browser; only settings and per-structure styling are. Save a session with **Download ▾ ▸ CrysViz** and drop the `.crysviz` file back in later (see [Storage & Privacy](#sharing-export/storage-privacy)). Once structures have been loaded (or the start-up example changed), <kbd>⌘ <span class="key-sep">+</span> R</kbd>, <kbd>Ctrl <span class="key-sep">+</span> R</kbd> and <kbd>F5</kbd> ask before reloading.

<!-- Not yet in CrysViz (Keep structures after reload needs more testing):
Loaded structures are stored in the browser only while Settings ▸ Storage ▸ **Keep structures after reload** is on; it is off until it is switched on, and otherwise only settings and per-structure styling are kept. Switched on, it stores the loaded structures on this device and loads them back at the next start; or a session can be saved with **Download ▾ ▸ CrysViz** and the `.crysviz` file dropped back in later (see [Storage & Privacy](#sharing-export/storage-privacy)). With keeping on, the structures of a tab that was closed come back in the next new CrysViz tab, which asks first (**Open them**), or with **Open them here** in the Settings window's Storage section. Once structures have been loaded (or the start-up example changed), <kbd>⌘ <span class="key-sep">+</span> R</kbd>, <kbd>Ctrl <span class="key-sep">+</span> R</kbd> and <kbd>F5</kbd> ask before reloading whatever is not kept.
-->

## The windows are in a mess

Open the Settings window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd>) and click **Reset UI** to put every window back in its default place. To go back to the essential windows only, use **Reset to Essentials** next to **＋ Add panels** under the search field. **Clear local data** additionally forgets every stored setting and per-structure preference.

## A file doesn't load

- A **This file could not be loaded** dialog means the file couldn't be read: check that it is complete and in one of the [supported formats](#loading-structures/file-formats).
- CHGCAR and ELFCAR files look identical inside, so CrysViz uses the file name to tell them apart — keep "chgcar" or "elfcar" in the name.
- A CIF that declares a space group opens a dialog asking whether to keep its symmetry; **Load as a normal structure** is the choice for just looking at it.
- A CIF or mCIF that gives standard uncertainties may also ask whether to read its errors; read, they appear on measurements as e.g. `1.6047(17) Å` — see [Errors from CIF Files](#measurement/cif-errors).

## Relax / MD / polyhedra are greyed out

The structure has **fractionally occupied sites** (from a CIF, for example). Interatomic potentials and polyhedra need one species per site; build an ordered approximation with **Order Structure** in the [Cell & Supercell](#loading-structures/cell-supercell) window first.

## EFS, Relax or MD refuse a structure

- *… runs in the browser and is limited to … atoms*: the in-browser potentials take up to 15,000 atoms (NEP) and 1,000 atoms (PET-MAD). Use a smaller cell, NEP instead of PET-MAD, or a model on an ASE server, which has no such limit (see [The Atomistic Window](#backend/backend-modes)). An EOS scan, the phonon mode map's scan supercell and Order Structure's **Compare Energy** are checked the same way before they start.
- *This structure has vacancies (Va) with the Wyckoff lock on…*: under the [Wyckoff lock](#symmetry/wyckoff-mode) MD and relaxations move each orbit of equivalent atoms as one, which a vacancy has no place in. Resolve the vacancies in a supercell first (**Order Structure**), or turn the Wyckoff lock off.
- *… has no parameters for …*: the chosen model does not cover one of the structure's elements; pick another model or potential.
- With **ASE**, nothing is computed until a server runs: start `crysviz-mlip-server` (from `pip install 'crysviz[mlip-server]'`, or `crysviz[mace]` for the default MACE model) and click **Connect**; *no ASE server at http://localhost:5001* means none is listening at the **server** address (see [Connecting an ASE Backend](#backend/ase-backend)).
- An orange *For pressures above 5 GPa, PET‑MAD models are recommended* warning is not an error: NEP89 is not reliable at high pressure, and the run still starts.

## Relax, MD or a scan cannot be started

CrysViz runs an MD run, a relaxation and an EOS scan (**Compute from potential**) one at a time. While one is going, the start buttons of the others are greyed out; stop that run with its own **Stop** button, or wait for it to finish (see [The Atomistic Window](#backend/backend-modes)). A single **EFS** is not held back.

## A large trajectory asks what to load

A trajectory whose frames would take more memory than Settings ▸ **Memory** ▸ **Trajectory memory** (2 GiB by default) opens the **Trajectory above the memory limit** dialog: load every *n*th frame, the first frames that fit, or everything (raising the limit, or only this time). An MD run whose frames would pass the same limit asks before it starts (**MD run above the memory limit**).<!-- Not yet in CrysViz (frames on disk need more testing): ", and can keep its frames on disk instead" --> See [Trajectory Player](#trajectories/trajectory-player).

## An online database lookup fails

Some providers block requests coming from web pages. If CrysViz reports that the provider's CORS policy blocks browser access, download the structure from the provider's website and load the file instead (see [Online Databases](#loading-structures/online-databases)).

## A share link doesn't open

Very large structures make very long links that some messaging apps cut off; send a `.crysviz` file instead. Password-protected links can only be opened over https.

## Reporting a problem

If something still doesn't work, please report it — see [About, Licence & Citing](#basics/about-citing). Include the browser, the device, and if possible the file that causes the problem.
