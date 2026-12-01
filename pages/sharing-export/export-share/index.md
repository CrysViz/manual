# Sharing, Export & Storage: Export & Share Links

CrysViz offers several ways to get results out of the viewer and in front of other people: structure files in common formats, publication-quality images, videos, full session files, and share links. All of them start from the action row of the [Files window](#loading-structures/files-window): **Download ▾** and **Share**.

## Saving a structure

The **Download ▾** menu writes the selected structure (the frame on screen) in these formats:

- **POSCAR** — a VASP5 `.vasp` file in Direct coordinates, written at full precision so symmetry is preserved.
- **CIF (P1)** — a `.cif` in space group P 1. It **keeps fractional occupancy** (one row per species sharing a site), so it is the format of choice for disordered structures.
- **CIF (symmetry)** — opens the **Export CIF with symmetry** dialog (below).
- **CASTEP cell** — a `.cell` file with `LATTICE_CART` and `POSITIONS_FRAC` blocks.
- **FHI-aims geometry** — a `geometry.in` with `lattice_vector` and `atom_frac` lines, plus `initial_moment` per atom when the structure has spins.
- **Extended XYZ (all frames)** — unlike the other entries, **every frame** of the selected row: a trajectory, relaxation or MD run in full, a single structure as one frame. The `.extxyz` file is the format ASE, pymatgen and OVITO read. Each frame holds the cell (`Lattice`, with `pbc="T T T"`; a structure without a cell gets Cartesian positions and `pbc="F F F"`), the species and Cartesian positions in Å in the order of the atom list, and the frame's energy and MD step where they are known. Forces, spins and occupancies are not written.
- **Quantum ESPRESSO…** — not a download: a dialog shows the structural cards (`ATOMIC_SPECIES` with masses and `.UPF` placeholders, `CELL_PARAMETERS angstrom`, `ATOMIC_POSITIONS crystal`, and the `ibrav = 0 / nat / ntyp` values) with a **Copy** button. Namelists, pseudopotentials and k-points still have to be added.
- **CrysViz** — a `.crysviz` session file (below).
- **Image…** — the image export dialog (below).
- **Video…** — opens the **Showroom** window, which records a 360° turn of the structure or a screen recording of the 3D view as an MP4 video (see [Video Export & Showroom](#sharing-export/video-export)).

Formats that can't express occupancy (POSCAR, CASTEP, FHI-aims) write each partially occupied site as its majority species after asking for confirmation; vacancies are dropped. **Extended XYZ (all frames)** writes every site as its most occupied species, without asking.

### CIF with symmetry

The dialog writes the cell **as displayed** with the symmetry found in it at the chosen tolerance, and only one atom per orbit (the asymmetric unit) — so the file is the structure symmetrised to that tolerance. Set the **Tolerance (Å)** (shared with the Symmetry window) or click a rung of the tolerance ladder, which lists the space group and number of sites each tolerance would give. A live preview shows the space group, number of operations, sites/atoms, the largest atomic deviation, and whether the symmetry translations are exact fractions. **Export CIF** writes the file, **P1 instead** falls back to the plain export. With the Wyckoff editor active, the tolerance is taken from the lock.

<img src="cif_symmetry_export.png" alt="The Export CIF with symmetry dialog with its tolerance ladder and preview" width="560">

### The `.crysviz` session file

A human-readable JSON snapshot that holds much more than a structure file. It captures:

- **every frame** of the current trajectory (so a relaxation or MD run is saved in full), each with its site occupancies, oxidation states and per-species colours, its force and spin arrows, and its energy and stress (and so its pressure), together with where these came from — the code that computed them or the potential a calculation in CrysViz ran with, shown again as **Source: …** in the Files window's [Parameters](#loading-structures/files-window);
- for a trajectory from an MD run or a relaxation, what each run was run with (the Files window's **Parameters** ▸ **Run**: settings, outcome), the trajectory plot (temperature, energies, pressure, …) and the velocities of the last frame, so **Continue MD** goes on from an opened session;
- any loaded **volumetric fields**, and the **crystal planes** with each plane's field colouring (colour map, range, scale and legend);
- the colour, material and styling overrides, display settings and toggles, the cell boundary, focus regions and saved selections (see [Selecting Atoms](#measurement/selecting-atoms));
- the **colour bars** as they were: floating at their place or docked, vertical or horizontal, the side of their labels, their legend text, their lock and their length — for Forces, Spins, the Colors window's Atoms (by force) and Bonds (by length) bars and the Planes bar — and the Atoms/Bonds colour range, scale and colour map;
- the rendering settings (including the ground position), the camera, and the measurements (with the errors read from a CIF, and the **Show CIF Errors** setting).

Window layout is not included. This is the only format that round-trips a full session — dropping a `.crysviz` file back onto CrysViz later restores the view where it was left, drawn once when everything is in.<!-- Not yet in CrysViz (frames on disk need more testing): "A trajectory whose frames an MD run kept on disk is read back into the file." --> A trajectory too large to write as one text file stops the download with a message (*This trajectory is too large to save as one .crysviz file …*); **⧉ Copy Range of Steps** in the Files window can copy fewer of its frames into a new row to save instead.<!-- Not yet in CrysViz (Keep structures after reload needs more testing): "The same session format is what Settings ▸ Storage ▸ **Keep structures after reload** stores (see [Storage & Privacy](#sharing-export/storage-privacy))." --> A session that shows forces or spins opens the Forces or Spins window, so that its colour bar is on screen, and one with a plane coloured by a field opens the Planes window on that plane. Older sessions still open; what they did not save stays as it is. Embedded fields can make the file large.

## Image export

**Download ▾ ▸ Image…** opens the **Download image** dialog:

- **Format** — **PNG (bitmap)** or **SVG (vector, editable)**.
- **Width / Height** in pixels (the long edge defaults to 3840), an **Aspect ratio** preset (**Current view**, 16:9, 4:3, 3:2, 1:1, **Free**) and **Lock aspect**.
- **Margin (px)** around the capture, **Transparent background**, and **Frame only structure (not axes, colorbars)**, which leaves out the axes gizmo, colour bars, composition legend and symmetry-element legend (measurement labels stay).
- For SVG, **Structure as**: **Embedded image (recommended)** keeps the structure as a bitmap with labels, axes and colour bars as editable layers; **Vector shapes** draws atoms, bonds, the cell, polyhedra, arrows and measurements as editable shapes (large cells get slow, and volumetric fields, the ground plane, planes and fractional-occupancy wedges can't be vectorised).

**Save** exports the whole view as it appears on screen — gizmo, legends, floating colour bars and measurements exactly where they were placed. **Choose region…** first puts a crop frame over the 3D view that can be dragged and resized (with its own **Lock aspect** box); **Download** in the bar below it exports what is inside. The area chosen is remembered for the browser session, also through a reload of the tab (but not in a `.crysviz` file): the next **Choose region…** starts from it instead of the automatic framing. While a region is remembered, the dialog shows **Forget region**, which drops it so that the frame starts from the automatic framing again.

A region is rendered at the full resolution of the image: CrysViz renders the scene as large as the region needs to fill the chosen width and height, so a region a third of the view across, exported at 3840 pixels, is as sharp as a whole view exported at that size, not an enlargement of the pixels on screen. Large regions are rendered in tiles that cover just the chosen area. Only a very small region (less than about a ninth of the view across, for a 3840-pixel image) is still enlarged from fewer pixels.

Ray/path-traced images are rendered to full convergence (with a progress counter and **Abort**). The other choices in the dialog are remembered across sessions. The Settings window's **Allocated GPU memory** slider (under **Graphics**) sets how large a picture the export renders in one pass; a larger one is rendered in tiles, except with ray or path tracing in a perspective camera, which cannot be tiled: such an image is rendered at the largest size that fits and enlarged.

While the Showroom window records a video, **Image…** is greyed out: an image export would resize or take over the view being recorded.

<img src="png_export_modal.png" alt="The Download image dialog: Format PNG (bitmap), Width 3840 and Height 3381, Aspect ratio Current view with Lock aspect ticked, Margin 0, Transparent background and Frame only structure unticked, the note on Save and Choose region, and the buttons Save, Choose region…, Forget region and Cancel, Forget region drawn like Cancel" width="498">

## Share links

The **Share** button encodes the current view into a link and copies it to the clipboard: the structure (the frame on screen) with its site occupancies, oxidation states and species colours, the force and spin arrows, the colours and styling, display and rendering settings, focus regions, saved selections, measurements and the camera angle, the errors read from a CIF (with the **Show CIF Errors** setting), and the colour bars with the same settings a `.crysviz` file keeps (except the Planes bar). Everything is compressed into the part of the link after `#z=`. Then the **Share link** dialog opens:

- A **QR code** of the link ("Scan to open this view on another device."), downloadable as **PNG** or **SVG** — handy for posters and slides. A QR code holds share links up to about 3 500 characters; for a longer link the dialog says so.
- The link itself with **Copy link**.
- **Password (optional)** — typing a password replaces the link and the QR code by an encrypted version of the same kind (AES-256-GCM with a PBKDF2-derived key). Recipients are asked for the password when they open it, so the password has to be passed on separately. Encryption needs a secure (https) page.

Opening a link elsewhere reconstructs the same view; a link that shows forces or spins also opens the Forces or Spins window, with its colour bar. Typical links are well under a kilobyte: the C₃N₄ structure CrysViz opens with gives a link of about 490 characters, about 550 with a password. Above 8 000 characters the dialog adds a note that some chat apps shorten or break links that long, and above 64 000 characters CrysViz asks before creating the link at all. Links in the older `?z=`, `?state=` and `?e=` forms still open.

A structure fetched from Alexandria or from the Materials Project's OPTIMADE service (see [Online Databases](#loading-structures/online-databases)) is shared by naming its database entry, as long as its geometry has not changed; the dialog then says that the structure loads from the database when the link is opened.

<img src="share_dialog.png" alt="The Share link dialog with QR code, the link, an optional password field and Copy link" width="558">

> **Note:** Trajectory frames, volumetric fields and crystal planes are *not* included in a share link — of a trajectory, only the frame on screen. A `.crysviz` file keeps all of them.

## How to use it

1. Open **Download ▾** in the Files window and pick a structure format, **Extended XYZ (all frames)** for a whole trajectory, **CrysViz** for a full session, **Image…** for a figure, or **Video…** for a video (see [Video Export & Showroom](#sharing-export/video-export)).
2. In the image dialog, set the size and background, then **Save** the whole view or **Choose region…** to crop.
3. Click **Share** to generate a link — copy it, scan its QR code, or protect it with a password before sending it to a collaborator.

> **Shortcut:** None of Download / image export / video export / Share have a dedicated keyboard shortcut — the buttons are the way in, and <kbd>Shift <span class="key-sep">+</span> H</kbd> shows the full customisable list in case that changes. Scripted PNG and SVG export is available from Python and from MCP clients via `save_image`, and structure files via `export_structure` (see [Command Line, Standalone App & Python API](#loading-structures/CLI_OS)).

## Walkthrough: a slide-ready figure

A picture for a 16:9 slide, cropped to the structure and with a transparent background so that it sits on any slide colour.

Sample file: <a href="samples/C3N4.vasp" download>C3N4.vasp</a>.

1. Load `C3N4.vasp`. Its cell is taller than it is wide, so if it fills most of the height of the 3D view, zoom out a little with the mouse wheel first (six notches here): a 16:9 frame around the whole cell has to fit inside the view in step 3. Click **Download ▾** ① in the Files window and choose **Image…** ②. (The entries above it save the structure as a file, **CrysViz** saves the whole session, and **Video…** below it opens the [Showroom](#sharing-export/video-export).)

   <img src="wt_export_1.png" alt="The Files window with Download marked 1 and its menu open: POSCAR, CIF (P1), CIF (symmetry), CASTEP cell, FHI-aims geometry, Extended XYZ (all frames), Quantum ESPRESSO…, CrysViz, Image…, marked 2, and Video…" width="380">

2. The **Download image** dialog opens with **PNG (bitmap)**, the long edge at 3840 px and the **Aspect ratio** of the current view, so the other edge follows the shape of the 3D view. Set **Aspect ratio** ③ to **16:9**: with **Lock aspect** on, the size becomes 3840 × 2160 (4K, the shape of a widescreen slide). Tick **Transparent background** ④ to leave out the background of the scene (black in the dark theme used here). Then click **Choose region…** ⑤ — **Save** would export the whole view straight away.

   <img src="wt_export_2.png" alt="The Download image dialog: Aspect ratio 16:9 marked 3, Width 3840 and Height 2160, Transparent background ticked and marked 4, and Choose region… marked 5" width="526">

3. A 16:9 frame appears over the 3D view, with everything outside it dimmed; here its top and bottom edges run along the top and bottom corners of the cell, with no room to spare. Drag its top-left corner ⑥ up and to the left and its bottom-right corner ⑦ down and to the right until the whole structure, cell edges included, is inside with a little room; **Lock aspect** keeps the frame at 16:9, and dragging inside the frame moves it. Click **Download** ⑧.

   <img src="wt_export_3.png" alt="The crop frame over the dark 3D view, enlarged to enclose the whole C₃N₄ cell: top-left corner marked 6, bottom-right corner marked 7, and Download in the bar below marked 8; the axes in the lower left corner stay outside the frame" width="1079">

   The browser saves `C3N4.png`, 3840 × 2160 pixels, rendered at that size rather than enlarged from the pixels on screen. It holds only what was inside the frame — the atoms, bonds and cell edges; the axes in the corner of the view were outside — and every pixel of the background is transparent, more than nine tenths of the image here (93 %), because the tall cell leaves wide empty margins in a 16:9 picture. The cell edges keep their colour from the screen, light grey against the dark theme's black scene: right for a dark slide. For a light slide, export from the light theme or with a white scene background (see [Themes & Display](#basics/themes)), which turns the cell edges dark; the background is left out either way.

   <img src="wt_export_4.png" alt="The downloaded C3N4.png shown over a dark grey checkerboard, which marks its transparent background; the atoms, bonds and light grey cell edges fill the middle of the 16:9 picture" width="600">

The frame is now remembered for this browser session: **Choose region…** starts from it next time, and **Forget region** in the dialog goes back to the automatic framing. For a figure to be edited further, **SVG (vector, editable)** under **Format** is the next step; its options are described under **Image export** above.
