# Loading, Building & Modifying Structures: Examples

The examples gallery holds ready-made CrysViz sessions: a structure or a trajectory together with its colours, display settings and camera, each set up to show one thing. It is a way to try CrysViz without files of one's own, and to bring a prepared structure into a lecture: **Browse examples →** in the Files window opens the gallery, and a link ending in `#example=<id>` opens one example as CrysViz starts.

## Opening the gallery

**Browse examples →**, the link under the [Files window](#loading-structures/files-window)'s buttons (**Open**, **Paste Text**, **Download ▾**, **Share**), opens the **Examples** gallery. The [functionality search](#basics/functionality-search) reaches it as well: typing *examples* (or *gallery*, *demo*, *tutorial*) lists the action **Examples** (*Files · Browse examples · ready-made sessions to explore (gallery)*), and <kbd>Enter</kbd> opens the gallery.

The gallery opens over the app with the note *Ready-made CrysViz sessions: structure, colours, view and data. Opening one adds it to the Files list; your structures stay.* Each example is a card with:

- a thumbnail, a picture of the session's view;
- its title, for example **YBa₂Cu₃O₇ superconductor**, and one line on what it shows;
- a few tags (*oxide*, *polyhedra*, *trajectory*, …) and where its data come from (*Structure: doi:10.1126/sciadv.aay8361*, *Synthetic data*).

Clicking a card opens that example; from the keyboard, <kbd>Tab</kbd> or the arrow keys move between the cards and <kbd>Enter</kbd> or <kbd>Space</kbd> opens one. **×**, <kbd>Esc</kbd> or a click beside the dialog closes the gallery without opening anything. The list of examples is downloaded the first time the gallery opens; if that fails, the gallery says *The examples could not be loaded.* and offers **Try again**.

## What opening an example does

Choosing a card closes the gallery and opens the example's `.crysviz` file just as **Open** would open it: the load progress shows over the 3D view while the file downloads and is drawn, and the session arrives as a new row at the end of the Files list, selected and named after its file (`YBa2Cu3O7-polyhedra.crysviz`). The structures already loaded stay in the list.

What comes with it is what a [`.crysviz` session file](#sharing-export/export-share) keeps: the structure or every frame of the trajectory, with the frame it was saved on, the colours, the display settings and toggles (bonds, polyhedra, force arrows, …), the rendering settings, the camera and the background colour of the 3D view. A session that shows forces opens the Forces window, so that its colour bar is on screen, but window layout is not part of a session: **Vibrating silicon**, for instance, does not add the Trajectory window.

These settings replace the ones in use, and they apply to the whole view rather than to the example's row: with **Shared view for all structures** on, as it is at start-up, selecting oP28-C3N4 again after opening the YBa₂Cu₃O₇ example shows it on a white background with its polyhedra drawn too. All three examples shipped now have a white background, which they bring in the dark theme as well; switching to another theme sets the theme's background again.

Like the start-up structure, an example that has not been changed does not count for the [reload warning](#sharing-export/storage-privacy).

## The examples

The gallery shows these examples, in this order:

| Id | Title | What it shows |
| --- | --- | --- |
| `ybco-polyhedra` | **YBa₂Cu₃O₇ superconductor** | The high-T<sub>c</sub> cuprate as a 2×2×1 supercell (52 atoms) with **Show Polyhedra** on: blue CuO₅ pyramids around Cu and green polyhedra around Ba and Y. File `YBa2Cu3O7-polyhedra.crysviz`. |
| `srb3c3-clathrate` | **SrB₃C₃ clathrate** | The boron–carbon cage framework around Sr as a 2×2×2 supercell (112 atoms), in colours of its own (Sr yellow, B pink, C dark grey) and with the bonds to Sr switched off, so only the framework's B–B and B–C bonds are drawn. File `SrB3C3-clathrate.crysviz`. |
| `si-vibration` | **Vibrating silicon** | A synthetic 12-frame trajectory of 64 Si atoms (a 2×2×2 supercell of diamond-structure Si) with forces on every frame and **Show Forces** on. It opens on its last frame; ▶ in the [Trajectory](#trajectories/trajectory-player) window plays it. File `Si-vibration.crysviz`. |

The id is what a link to the example names (see the next section).

<img src="example_srb3c3.png" alt="The SrB₃C₃ clathrate example in the 3D view: a 2×2×2 supercell of the cage framework, pink B and dark grey C atoms bonded to each other, large yellow Sr atoms in the cages without bonds, the cell edges in black on a white background" width="692">

## Opening an example from a link

Adding `#example=<id>` to CrysViz's address opens that example as CrysViz starts, for example:

```
https://crysviz.org/#example=ybco-polyhedra
```

Put on a slide or in teaching material, such a link opens the structure in the state the session was saved in, ready to be turned and explored.

- The example is then the only row in the Files list: it takes the place of the start-up structure.
- CrysViz removes `#example=…` from the address once it has read it, so a reload starts with the start-up structure and a share link made afterwards does not carry it.
- The link is read only when CrysViz starts. In a tab that already shows CrysViz, changing the `#example=` part of the address does nothing until the page is reloaded.
- Ids are written in lower case and must match exactly. An id the catalogue does not list (`#example=perovskite`, or `#example=SI-VIBRATION`), or none at all (*The link names no example.*), brings up **Example not found**, which lists the ids there are; after **OK**, CrysViz starts normally with its start-up structure. If the example or the list of examples cannot be downloaded, *This example could not be opened* says so, and CrysViz starts in the same way.

<img src="example_not_found.png" alt="The Example not found dialog: There is no example “perovskite” in the examples catalogue. The catalogue lists: ybco-polyhedra, srb3c3-clathrate, si-vibration., with the button OK" width="498">

## How to use it

1. Click **Browse examples →** under the Files window's buttons, or search for *examples*.
2. Click a card: the example opens as a new, selected row, and the structures already loaded stay.
3. Explore it like any other structure. Clicking another row goes back to that structure; the example's display settings stay in use.
4. For slides or teaching material, link to `https://crysviz.org/#example=<id>`, with an id from the table above.

## Walkthrough: open two examples

1. Click **Browse examples →** ① under the buttons of the Files window.

   <img src="wt_examples_1.png" alt="The Files window: the buttons Open, Paste Text, Download ▾ and Share, below them the link Browse examples → marked 1, the structure list with the start-up row oP28-C3N4, and the folded Parameters section" width="380">

2. The **Examples** gallery opens with one card per example. Click **YBa₂Cu₃O₇ superconductor** ②.

   <img src="wt_examples_2.png" alt="The Examples gallery: the note Ready-made CrysViz sessions: structure, colours, view and data. Opening one adds it to the Files list; your structures stay., and three cards, each with a thumbnail, title, description, tags and credit: YBa₂Cu₃O₇ superconductor (marked 2), SrB₃C₃ clathrate and Vibrating silicon" width="760">

3. The gallery closes and the session opens. A new row, `YBa2Cu3O7-polyhedra.crysviz` ③, is selected below oP28-C3N4, which stays in the list. The 3D view shows the session as it was saved: the 2×2×1 supercell, *Ba₈Y₄Cu₁₂O₂₈ (52 Atoms)* in the formula box, from the saved direction on a white background, with the CuO₅ pyramids in blue and the polyhedra around Ba and Y in green. It can be turned, measured and changed like any other structure.

   <img src="wt_examples_3.png" alt="The Files window after opening the example: the rows oP28-C3N4 and, selected and marked 3, YBa2Cu3O7-polyhed… with 1 frame on step 1" width="404">

   <img src="example_ybco.png" alt="The YBa₂Cu₃O₇ example in the 3D view: the 2×2×1 supercell on a white background, blue Cu atoms in translucent blue CuO₅ pyramids in two layers, red O atoms at their corners, large green Ba atoms in translucent green polyhedra above and below, the Y layer in the middle, and the cell edges in black" width="650">

4. Click **Browse examples →** again and choose **Vibrating silicon**. A third row, `Si-vibration.crysviz`, opens with **12** under **Traj.** and **Step** 12: the session was saved on its last frame, with the force arrows on. **+ Add panels** now reads **2 with data**, for the Trajectory and Lattice Analysis windows. Press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>: the **Trajectory** window is added below the Files window, at *12 / 12*. Click ▶ ④ to play the vibration; the force arrows follow every frame, and playback loops until ⏸ (see [Trajectory Player](#trajectories/trajectory-player)).

   <img src="wt_examples_4.png" alt="The Files window with three rows, the selected one Si-vibration.crysviz with 12 frames on step 12, and below it the Trajectory window with its play button marked 4, the frame slider at the end, 12 / 12, Speed 0.05s, Render Auto and Step 1" width="404">

In short: the gallery adds a prepared session next to the structures already loaded, with its view and display settings, and the Trajectory window plays an example that is a trajectory.

## Adding an example to a CrysViz of one's own

For those who host CrysViz themselves: the examples are the files in `docs/examples/` of the CrysViz repository, listed in `docs/examples/catalog.json`. The folder ships with the web app and the Python package as it is, and nothing else has to be registered. `docs/examples/README.md` gives the details; in short:

1. **Make the session.** Open the structure in CrysViz, set it up as it should be shown (colours, polyhedra, supercell, camera, the trajectory frame, …) and save it with **Download ▾ ▸ CrysViz**. Keep the file small, since it is downloaded when its card is clicked: well under 300 kB is good, and 512 kB is the limit the repository's unit test enforces.
2. **Put the file in `docs/examples/`** under a plain name: letters, digits, `-`, `_` and `.`. The file name becomes the row's name in the Files list.
3. **Add an entry to `catalog.json`**, in the order the cards should appear:

   ```json
   {
     "id": "perovskite-tilts",
     "title": "Octahedral tilts in CaTiO₃",
     "description": "One line on what to look at.",
     "file": "perovskite-tilts.crysviz",
     "thumbnail": "thumbnails/perovskite-tilts.webp",
     "tags": ["oxide", "polyhedra"],
     "credit": "Structure: where it comes from"
   }
   ```

   The `id` (lower-case letters, digits and `-`, unique) is what `#example=` names, so it should stay the same once links to it are out. `title`, `description` (one line), `file` and `thumbnail` are required, with paths relative to `docs/examples/`; `tags` and `credit` are optional and shown on the card. An entry the gallery cannot use (a malformed or repeated id, no title, a path that leaves the folder) is left out of the gallery, with a warning in the browser console, rather than breaking it.
4. **Make the thumbnail**, a 16:10 PNG, JPEG or WebP under 150 kB. The repository's browser tools render it from the session (one-time setup: `make browsertest-setup`):

   ```bash
   CRYSVIZ_BROWSER=chromium tools/browsertest/run.sh gen_example_thumbnails.js
   ```

   This makes every thumbnail that is missing, at 480×300, by opening `#example=<id>` and using the app's own image export; `EXAMPLES=<id>` in front remakes that one, `FORCE=1` all of them (`CRYSVIZ_BROWSER=chromium` is for a machine where Playwright's Firefox is not installed). Any 16:10 picture saved under the `thumbnail` path works as well.
5. **Check** with `node --test tools/unittest/examplescatalog.test.mjs` (valid JSON, required fields, unique ids, every file present and a session CrysViz opens, sizes within the limits), then open the gallery and click the new card.

To remove an example, delete its entry and its two files.
