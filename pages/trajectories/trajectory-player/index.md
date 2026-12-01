# Trajectories: Trajectory Player

Any structure with more than one frame is a trajectory: a VASP `OUTCAR`, a Quantum ESPRESSO relax/vc-relax/md output, a CASTEP `.geom`/`.md`/`.ts` file, an FHI-aims `aims.out`, an ASE `.traj`, a multi-frame XYZ or extended XYZ, a multi-structure `.res` file, a `.crysviz` session — and the rows that CrysViz itself creates from relaxations, MD runs, EOS scans or **≡ ▸ Make Trajectory**. The **Trajectory** window is only available for such a structure (or while a Relax/MD run is streaming); single-frame structures leave it greyed out.

## Controls

- **⏮ / ⏭ Previous frame / Next frame** — move by the current **Step** (default 1), clamped at the first/last frame — stepping never wraps around.
- **▶ / ⏸ Play / Pause** — auto-advances at the selected speed. Unlike stepping, **playback always loops** — advancing past the last frame wraps back to the first.
- **Speed** — 0.5s / 0.2s / 0.1s / 0.05s (default) per frame. Changing it while playing restarts the timer immediately at the new speed. (A **max** speed, one frame per screen refresh, appears when the app is opened with `?experimental`.)
- **Step** — how many frames each step or auto-play tick advances, not just ±1.
- **Frame slider** — scrub directly to any frame; grabbing it pauses playback first.
- **Frame indicator** — `current / total`.
- **Render** — **Auto** or **Full**. *Auto* moves atoms, bonds and polyhedra in place during playback when the frames are one system in motion (same composition, small steps between frames), which is much faster; unrelated structures packed into one file (an AIRSS dump, a combined dataset) are always rebuilt. Even in Auto, every pause does a full rebuild, and so does playback from time to time (every 20th frame below 5,000 atoms; on larger structures once the atoms have moved far enough), so bonds that form mid-trajectory appear. Atoms coloured by force, bonds coloured by length and polyhedra coloured by a property are recoloured on the fast path as well, so Auto keeps its speed with these colourings. Frames that carry their own per-frame styling are always rebuilt. *Full* rebuilds every frame exactly, with the strict bond cutoffs (see *Polyhedra and the bond breaking tolerance* below).
- **Recenter each step** — re-centres the view on the structure at every frame during playback (keeping the rotation and zoom). Whenever playback settles — pause, slider release, a step button, a plot click, or the Files window's Step box — the view is always recentred and the frame fully loaded, refreshing the Structure, Cell & Supercell and Polyhedra windows.

Forces, spins and stress (where available) update per frame alongside the structure — and are cleanly removed if a given frame's data doesn't include them, even if the previous frame's did. The **Step** box of the row in the Files window is the same frame number: typing there jumps the player, and scrubbing updates it.

## The trajectory plot

Below the transport controls, a plot shows how the run evolves. Each quantity gets a plot of its own — temperature (**T**, K, with the thermostat's **T target** as a dashed line), total energy (**E tot**, eV), the mean force (**mean |F|**, eV/Å) and the pressure (**P**, GPa) — labelled with its unit and with its smallest and largest value on the axis. A relaxation shows E tot, mean |F| and P; an MD run T, T target, E tot and P, with one point per saved frame from the first saved step on (step 0, the frame the run began from, has no point); a loaded file what its frames carry. For a loaded file whose frames carry energies, forces or stress, **Compute step stats** in the plot's toolbar builds the mean force and pressure series from the frames' own data (no potential is run) and then disappears. A cursor marks the current frame, and **clicking a point jumps to that frame**. The toolbar has, from left to right, a font-size slider **A**, a light/dark toggle (🌓), **Compute step stats** while it is offered, **📥** to export the plot as a PNG and **⛶** for full screen. The **A** slider sets the size of the tick labels, 7–28 px (shown beside it); the axis titles, the legend and the other text scale with it, and the plot's margins grow with them. **↺**, or a double-click on the **A** or the size, goes back to 11 px. The font size is one setting for every plot in CrysViz — the EOS, Lattice and Phonon plots, the analysis histograms and this one: moving one slider moves them all, so exported PNGs share one font size. It is remembered across reloads.

<!-- Not yet in CrysViz main (E cons in the MD plot): "A relaxation shows E tot, mean |F| and P; an MD run T, T target, E tot, **E cons** and P; a loaded file what its frames carry. **E cons**, dashed in the energy plot (then labelled *E (eV)*), is the conserved energy of an MD run: the total energy minus what the thermostat and barostat exchanged with the atoms. An MD run's curves start at step 0, the frame it began from, where E tot and E cons are the same; with a sound timestep E cons stays flat, and a slope in it means the timestep is too large (see [Relaxation & Molecular Dynamics](#backend/relaxation-md))." -->

The plots are stacked, sharing one step axis, or set side by side, each with its own step axis, when the plot area is wide and short — the side dock along the bottom edge, a landscape phone, or full screen on a wide window.

<img src="trajectory_player.png" alt="The Trajectory window: transport controls at frame 49 of 49, Speed, Render, Step, Recenter each step, and the trajectory plot with the font-size slider at 11 px, the light/dark, export and expand buttons, and three stacked plots, E tot (eV), mean |F| (eV/Å) and P (GPa), against the frame" width="380">

<img src="traj_plot_wide.png" alt="The same trajectory plot in full screen on a wide window: the font-size slider at the top left, E tot (eV), mean |F| (eV/Å) and P (GPa) side by side, each with its own frame axis" width="1350">

## Polyhedra and the bond breaking tolerance

What follows applies to playback with **Render** on **Auto**, and equally to relaxations and MD runs streaming into the viewer from the [Atomistic window](#backend/backend-modes).

### Polyhedra follow their atoms

Between two frames of one run the polyhedra are the same polyhedra: the same centre atoms and the same corner atoms, at new positions. So the polyhedra search ([Fast or Advanced](#polyhedra/coordination-polyhedra)) runs only at the full rebuilds — during playback as described under **Render** above, during a relaxation or MD run at every 20th update of the viewer. On every frame in between, each corner moves with its atom (with the periodic image of the atom nearest its previous place, so an atom that crosses a cell face stays with its polyhedron), and a polyhedron is re-triangulated only when its shape has changed so much that its old faces would fold. Polyhedra coloured by a property ([Colour Polyhedra by a Property](#polyhedra/colour-polyhedra)) are recoloured on every frame, on a colour range fitted over up to 25 frames of the trajectory. The Polyhedron Inspector, focus regions and exports work with the corners of the frame on screen.

Two settings send every frame through a full rebuild, search included, which is slow on a large cell: **Complete Polyhedra** in the Features window, and a crystal plane's atom filter (**Filter/hide atoms**, see [Crystal Planes](#visual/crystal-planes)) while polyhedra are shown. For smooth playback of a large cell with polyhedra, switch both off and leave the polyhedra search (the **Fast | Auto | Advanced** buttons on the Features window's **Show Polyhedra** line) on **Auto**. A polyhedron whose hull cannot be closed at the new positions also sends that one frame down the full path; until the next rebuild has finished, the polyhedra keep their last shape.

### Bond breaking tolerance

A bond exists while its length is within the cutoff of its pair of elements. An atom vibrating about a distance close to the cutoff would cross it back and forth, and its bond, and the polyhedron corner on that bond, would appear and vanish from frame to frame. The **Bond breaking tolerance** in the Polyhedra window, under the **Use WASM (faster)** switch, gives each bond two thresholds:

- a bond that exists breaks only once it is longer than cutoff × (1 + tolerance);
- a bond that does not exist forms only within the cutoff itself.

The tolerance is given in percent, from 0 to 30 in steps of 1; the default is 10 %, and 0 is strict: bonds break and form at the cutoff. A change applies from the next frame. The help text under the box says the same: *While frames play (a trajectory, a relaxation, an MD run) a bond, and the polyhedron corner with it, breaks only once it is this much longer than its cutoff, and forms again within the cutoff. 0 = strict.* No cutoff is widened by more than 1 Å: with a longest cutoff above 3.33 Å the highest settings are reduced for all pairs alike (in SrTiO₃, whose longest default cutoff, Sr–Ti, is 4.26 Å, to about 23 %). The value is remembered in this browser and is not part of share links or `.crysviz` sessions.

A corner of a polyhedron is the bond from its centre and follows the same rule. When the bond breaks, its atom leaves the polyhedron in the same frame and the polyhedron is redrawn over the corners left; when the bond forms again, the corner returns. A polyhedron left with fewer than four corners is not drawn until enough corners return; cages are left as they are between rebuilds. In a test trajectory of a 3 × 3 × 3 SrTiO₃ supercell, with the Ti–O cutoff set to 2.10 Å and one O pulled away from its Ti frame by frame, the octahedron kept its six corners up to 1.08 × the cutoff, became a five-cornered polyhedron at 1.11 ×, stayed so on the way back at 1.08, 1.05 and 1.02 ×, and was whole again at 0.99 ×. At 0 % the corner left at 1.02 × and came back at 0.99 ×. With **Render** **Full** every frame is rebuilt with the strict cutoffs: there the bond broke at 1.02 ×, and the Advanced search drew no polyhedron at all around that Ti until the O was back within the cutoff.

A full rebuild searches with the strict cutoffs, so CrysViz remembers what the last frame showed and keeps, at the rebuild, the bonds and corners the tolerance still holds (a polyhedron needs four of them), and keeps broken corners in reserve so that they can still return. Nothing therefore blinks every 20th frame. This memory exists only after frames have moved the structure, and is dropped when the tolerance is 0, when a bond cutoff changes (the new cutoff then applies strictly), when the atoms change (a supercell, for example) and for a newly loaded structure; the polyhedra also drop it when the search changes (Fast or Advanced, **Use Chemical Filter**, **Detect Cages (slower)**, periodic images on or off).

Known limits:

- An atom that was not a corner of a polyhedron at the last search joins that polyhedron only at the next full rebuild, although its bond appears at once: between rebuilds a polyhedron can only lose corners and get back those it had.
- The periodic images drawn at the cell faces are chosen with the strict cutoffs at each full rebuild, so a bond to such an image, held only by the tolerance, is lost at the rebuild.
- After playback, a rebuild of the still structure (after a style edit, for example) keeps the bonds held in the last frame, consistent with what was on screen.
- With the Advanced search, a corner that was in use can be kept at a rebuild although the Voronoi selection would now leave it out.

## Large trajectories

Large `OUTCAR` files are parsed in a background worker with a progress bar, and every trajectory is held as compact arrays of positions, forces and moments, with only the frame on screen materialised as a full structure — a 1790-frame, 110 MB `OUTCAR` takes tens of megabytes rather than gigabytes. Per-frame styling edits are stored sparsely.

### Trajectory memory limit

The frames still have to fit in memory: 24 bytes per atom and frame for the positions, as much again for forces (and for spins). 100,000 atoms over 200 frames with forces take about 1 GB. Settings ▸ **Memory** ▸ **Trajectory memory** sets how much a loaded trajectory may take: 2 GiB by default, adjustable from 0.5 to 16 GiB in steps of 0.5 GiB. A trajectory above the limit opens a **Trajectory above the memory limit** dialog that says how many frames and atoms the file has and how much memory they would take, and offers:

- **Every <em>n</em>th frame** — every 2nd, 3rd, … frame, chosen so that the frames fit;
- **The first *n* frames** — as many frames from the start as fit;
- **Everything, and raise the limit to *x* GiB** — loads the whole file and moves the Settings slider to fit it;
- **Everything, this time** — loads the whole file and leaves the limit as it is;
- **Cancel** — loads nothing.

For `.xyz` and extended XYZ files the frames are estimated from the start of the file before the rest is read (the dialog then says *about*), and a reduced load reads only the frames it keeps. Other formats are read first and trimmed afterwards.

<img src="traj_memory_dialog.png" alt="The Trajectory above the memory limit dialog for an extended XYZ file of about 3,999 frames of 2,000 atoms (about 549 MiB) against a limit of 0.5 GiB, with the choices Every 2nd frame, The first 3,728 frames, Everything and raise the limit to 1 GiB, Everything this time, and Cancel" width="482">

### MD runs above the memory limit

An MD run in the [Atomistic window](#backend/relaxation-md) is held to the same limit before it starts. Each frame it saves takes 48 bytes per atom for the positions and forces, plus about 1 kB for the cell, stress and plot values; the velocities are kept on the last frame only, which is all **Continue MD** needs. When the frames the run would save (with those a continued trajectory already has) pass the limit, the **MD run above the memory limit** dialog says how many frames of how many atoms that is and offers:

<!-- Not yet in CrysViz (frames on disk need more testing): 
- **Keep the frames on disk** — the frames go to a file in the browser's private file storage on this device as the run saves them, and memory keeps only a little per frame. Offered when the browser storage has room for the file (the dialog says how much is free).
-->
- **Save every <em>n</em>th step** — the smallest save stride whose frames fit the limit;
- **Save every <em>n</em>th step, and raise the limit to *x* GiB** — the stride asked for, with the Settings slider moved to fit;
- **Save every <em>n</em>th step, this time** — the stride asked for, the limit left as it is;
- **Cancel** — the run does not start (*MD not started: it would pass the trajectory memory limit.*).

A tab that runs out of memory loses everything in it, so the dialog is worth taking seriously for long runs on large cells. A structure too large for the potential is refused before the dialog appears.

<!-- Not yet in CrysViz (frames on disk need more testing): 
<img src="md_memory_dialog.png" alt="The MD run above the memory limit dialog: saving every 4th of 250,000 steps keeps 62,501 frames of 864 atoms, about 2.47 GiB, above the limit of 2 GiB; the choices Keep the frames on disk (about 2.41 GiB in the browser's file storage, 10.00 GiB free), Save every 5th step (50,001 frames, about 1.98 GiB), Save every 4th step and raise the limit to 2.5 GiB, Save every 4th step this time, and Cancel" width="478">
-->

<!-- Not yet in CrysViz (frames on disk need more testing): 
A trajectory with its frames on disk plays like any other: the player reads a frame back from the file when it is shown, which can take a moment the first time, and keeps the frames looked at last in memory (up to 256 MB). **Continue MD** goes on in the same file, and **Download ▾ ▸ CrysViz** reads every frame back into one `.crysviz` file. The file is removed when its row is deleted or at the next start.
--><!-- Not yet in CrysViz (Keep structures after reload needs more testing): "With Settings ▸ Storage ▸ **Keep structures after reload** on, the trajectory is kept by naming its file, so it is back at once after a reload (see [Storage & Privacy](#sharing-export/storage-privacy)); otherwise the file is removed when its row is deleted or at the next start." -->

### Playing back very large structures

On structures of 20,000 atoms or more (periodic images included) the player keeps the app responsive: pausing, stepping and releasing the frame slider show the exact frame without rebuilding the whole scene, and dragging the slider moves the atoms and bonds in place. While such a trajectory plays, **Show Bonds**, **Neighbour Bonds**, **Show Polyhedra** and **Complete Polyhedra** (Features window) and **Show Periodic Images** (Cell & Supercell window) are greyed out, and the Trajectory window says *Large structure: pause to change bonds, images or polyhedra*: each of these switches rebuilds every atom and bond, which would stall the playback for seconds. Paused, they work again; at around 200,000 atoms they take a few seconds, with the progress strip at the top of the view running meanwhile.

<img src="traj_large_lock.png" alt="A 20,000-atom trajectory playing: the Trajectory window with the note Large structure: pause to change bonds, images or polyhedra, and the Features window with Show Bonds, Neighbour Bonds, Show Polyhedra and Complete Polyhedra greyed out" width="392">

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> →</kbd> / <kbd>Shift <span class="key-sep">+</span> ←</kbd> — step to the next/previous frame (works from anywhere, not just while the Trajectory window is focused).
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd> — open the Trajectory window.
- Play/Pause, the step buttons, Speed, Step and Render have no dedicated shortcut of their own.

## How to use it

1. Load a multi-frame file, or run a relaxation/MD in the [Atomistic window](#backend/backend-modes).
2. Open the Trajectory window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>) — it becomes available as soon as the selected structure has multiple frames.
3. Use the playback controls to step (<kbd>Shift <span class="key-sep">+</span> →</kbd>/<kbd>Shift <span class="key-sep">+</span> ←</kbd>) or animate through the trajectory, adjusting **Speed** and **Step** as needed; click the plot to jump to an interesting frame.

> **Note:** The window has no export of its own. To save a frame as an image, see [Export & Share Links](#sharing-export/export-share); to record the playback as a video, use the Files window's **Download ▾ ▸ Video…** (see [Video Export & Showroom](#sharing-export/video-export)); **Download ▾ ▸ Extended XYZ (all frames)** writes every frame to one file. For how the cell parameters evolve, see [Lattice Analysis](#analysis/lattice-analysis).

## Walkthrough: play back a relaxation

The trajectory here is a variable-cell relaxation of a strained, rattled 2×2×2 Cu₃Au supercell (32 atoms, 49 frames) computed with ASE's EMT potential and saved as a CASTEP `.geom` file, which carries energies, forces and stress for every frame. A relaxation moves the atoms — and here the cell too — step by step downhill in energy until the forces and the stress vanish.

Sample file: <a href="samples/Cu3Au_vcrelax_EMT.geom" download>Cu3Au_vcrelax_EMT.geom</a>.

1. Load the file (drop it onto the 3D view, or **Open** in the Files window) and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>: the **Trajectory** window is added to the left dock below the Files window. It opens on the last frame, *49 / 49*, and the plot shows **E tot (eV)**, the energy stored in each frame, against the frame number.

   <img src="wt_traj_1.png" alt="The Trajectory window at frame 49 of 49, with the font-size slider, the E tot (eV) plot and Compute step stats in the plot's toolbar marked 1" width="380">

2. Click **Compute step stats** ① in the plot's toolbar. It adds a plot of the mean force **mean |F|** (green, eV/Å) and one of the pressure **P** (purple, GPa) below the energy, from each frame's own forces and stress — no potential is run — and the button disappears. Each plot is labelled with its unit and its smallest and largest value. E tot falls from 1.27 to −0.50 eV, most of it in the first two steps, where the atoms move back from their rattled positions (mean |F| drops from 0.77 to 0.21 eV/Å). After that the cell changes shape: P starts negative (−2.2 GPa, the stretched cell pulls inwards), falls to −4.0 GPa at frame 3, overshoots to +1.5 GPa at frame 15 and settles at 0. At frame 49 the mean force is 0.001 eV/Å — the relaxation has converged.

   <img src="wt_traj_2.png" alt="The trajectory plot after Compute step stats: the font-size slider at 11 px and three stacked plots against the frame, E tot (eV) from 1.3 to −0.5, mean |F| (eV/Å) from 0.77 to 0.00 and P (GPa) between 1.5 and −4.0" width="342">

3. Drag the frame slider ② all the way to the left. The indicator reads *1 / 49* and the cursor line in the plots moves to frame 1: the rattled, strained start, a visibly sheared cell of 423.7 Å³. Then click the last point of the curves ③ to jump straight back to frame 49: the relaxed cell is a cube again, of 407.9 Å³ (the Structure window, opened from the formula box, lists the volume); the default view looks along its body diagonal, so it appears as a regular hexagon.

   <img src="wt_traj_3.png" alt="The Trajectory window at frame 1 of 49, with the frame slider marked 2 and the last point of the E tot curve marked 3" width="380">

   <img src="wt_traj_4.png" alt="The 3D view at frame 1 (rattled atoms in a sheared cell) and at frame 49 (the relaxed cubic Cu3Au supercell)" width="760">

**⏮** / **⏭** (or <kbd>Shift <span class="key-sep">+</span> ←</kbd> / <kbd>Shift <span class="key-sep">+</span> →</kbd>) step one frame at a time, and **▶** plays the run in a loop. To follow the cell parameters frame by frame, see [Lattice Analysis](#analysis/lattice-analysis).
