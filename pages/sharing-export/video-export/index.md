# Sharing, Export & Storage: Video Export & Showroom

**Download ▾ ▸ Video…** in the [Files window](#loading-structures/files-window) opens the **Showroom** window, which turns the 3D view into a video for talks, lectures and slides. It has two modes:

- **Showroom 360°** turns the structure once all the way round and renders every frame offline, so the clip loops without a jump when a presentation program plays it on repeat.
- **Free recording** records the 3D view like a screen recording while the structure is rotated, zoomed, played as a trajectory or restyled.

The video is encoded in the browser, as MP4 (H.264) where the browser can do that, and saved like any other download; nothing is uploaded.

<img src="showroom_360.png" alt="The Showroom window on Showroom 360°: Axis Lattice c, Direction Counter-clockwise, Speed 45 °/s at 8 s per turn, Size 720p, Quality Small file, Detail Normal, Frame rate 30 fps, Area Region 1:1, Structure only ticked, the line MP4 (H.264) · 720×720 · 30 fps · 240 frames (8 s, loops) · ~1.4 Mbit/s, ≈1.4 MB, the note Record / Start first lets you frame the region, and the buttons Preview and Record" width="328">

## Opening the Showroom

**Download ▾ ▸ Video…** opens the window; in the [functionality search](#basics/functionality-search), *video* finds **Video…** (Files › Download) and the **Showroom** window, and *screen recording* the window alone. It floats over the top right of the 3D view and can be moved or docked like any other window (see [Windows, Docking & Layout](#basics/panels-layout)); its ⓘ button shows the help text. The two buttons at its top, **Showroom 360°** and **Free recording**, switch the mode. Both modes share the frame rate, the area and the **Structure only** box; each keeps its own **Size** and **Quality**, and **Detail** is for Showroom 360° only. All settings are remembered in the browser across sessions.

## Showroom 360°

The structure turns once around an axis. The clip is exactly one turn long, and its last frame is one step short of the first, so a player that repeats it (in PowerPoint, **Loop until stopped**) goes from the end into the start without a stutter.

- **Axis** — **Screen vertical** is a classic turntable and **Screen horizontal** tumbles the structure over the top, both taken from the view at the start. **World x**, **World y**, **World z** and **Lattice a**, **Lattice b**, **Lattice c** turn it about that direction: an axis that points out of the screen spins the picture in place, a tilted one makes the structure precess.
- **Direction** — **↺ Counter-clockwise** or **↻ Clockwise**, as seen looking down the axis from its tip (for **Screen vertical**, from above: counter-clockwise swings the front to the right).
- **Speed** — the seconds per full turn, from 2 to 60 s (default 12 s), with the slider or the **s / turn** field; the angular speed in °/s is shown beside the heading.
- **▶ Preview** plays the turn in the view at that speed, over and over, and the button reads **■ Stop preview**, which puts the view back exactly where it was. Axis, direction and speed can be changed while it plays. Grabbing the view (a click, a drag or the mouse wheel) or anything else that moves the camera ends the preview where it is, with the line *Preview stopped: the view was moved.*; selecting another row ends it too.
- **● Record** renders every frame of the turn at the chosen size, independent of the screen and of how fast the computer is, then downloads `<structure>_showroom.mp4`. A progress bar counts the frames (*Frame 57 / 240*) next to a **Cancel** button; meanwhile the view cannot be turned with the mouse. Afterwards the view is put back exactly, and the status line names the file, its size and how long the rendering took. Selecting another row or closing the window cancels the recording (half a turn would not loop).
- **Detail** — **Normal** renders each frame at the video's size. **Fine (2×)** renders it at twice the width and height (the structure, axes, colour bars and legends alike) and scales it down, each video pixel the average of four, as an image export at twice the size looks on screen: thin bonds and cell edges come out smooth. It takes about four times as long; the video's size and file size stay those of **Size** and **Quality**. Where twice the size is more than the graphics card renders in one pass (Settings ▸ Graphics ▸ **Allocated GPU memory**) or more than 4096 × 4096 pixels, which some browsers cannot draw, **Fine** renders at the largest scale that fits, and the window says so; below 1.25× **Record** uses **Normal**.

## Free recording

**● Start recording** starts recording the view as it is drawn on screen, at a steady frame rate; then work as usual — rotate, zoom, play a trajectory in the [Trajectory window](#trajectories/trajectory-player), switch settings, select other rows. A floating Showroom window folds up to its title bar, which shows **● REC**, so that it does not cover the view (a docked one stays as it is, beside the view). A small **REC** pill with the elapsed time and a **■ Stop** button appears above the recorded area (below it, or inside along the top of the view, when there is no room), and a dashed outline marks a region; the pill can be dragged elsewhere when it is in the way. Neither the pill, the outline nor any window is in the video.

**■ Stop** in the pill, **■ Stop recording** in the window, or <kbd>Esc</kbd> ends the recording and downloads `<structure>_recording.mp4`. <kbd>Esc</kbd> counts only when no dialog, menu or search is open and no text field has the cursor (there it does what it always does). Closing the Showroom window, or loading a new structure, also stops the recording and saves what was recorded; switching between rows that are already loaded, or between the frames of a trajectory, is recorded like anything else. The status line then names the file, its length and its size.

The recording also stops by itself, and saves, when:

- it reaches **250 MB** of video, or **30 minutes**. The video is kept in memory until it is saved; the note under the settings says roughly how many minutes 250 MB lasts at the chosen size and quality, and a mostly still view lasts much longer;
- the view is resized (the browser window, a side panel opening or closing): the recorded area would no longer show the same part of the scene;
- ray or path tracing is switched on (see below);
- the video encoder fails: the window says what went wrong and saves what was encoded until then.

If the computer cannot encode as fast as the view is drawn, frames are dropped (the frame before stays on screen a little longer) and the status line says how many; a smaller size or frame rate helps.

## Settings of both modes

| Setting | Choices |
|---|---|
| **Size** | **As on screen**, **½ of screen**, **480p**, **720p**, **1080p**, **4K**. The presets set the short side of the video (1080p: 1920 × 1080 for a 16:9 area, 1080 × 1080 for a square one); **As on screen** takes the area's own pixels, **½ of screen** half as many in each direction. Showroom 360° starts at **1080p**, the free recording at **As on screen**, which records the view pixel for pixel; a free recording at a size well above the screen's is enlarged from it, and the note says so. No side is made longer than 4096 pixels. |
| **Quality** | **Small file**, **Balanced** (default), **High**: how many bits per second the video may use. **Balanced** keeps thin bonds and cell edges sharp while everything moves (12 Mbit/s for 1080p at 30 fps in H.264), **Small file** takes 40 % of that (lines soften a little in motion), **High** twice that. |
| **Detail** | **Normal**, **Fine (2×)** — Showroom 360° only, see above. |
| **Frame rate** | **24 fps**, **30 fps** (default), **60 fps**. |
| **Area** | **Whole view**, **Region 16:9**, **Region 4:3**, **Region 1:1**, **Region, free shape** — see *The region* below. |
| **Structure only (no axes, colour bars, legend)** | leaves the overlays out of the video (see *What the video shows*). |

The line under the settings sums up the video before anything is recorded: the format, the size in pixels, the frame rate, for a 360° turn the number of frames (*240 frames (8 s, loops)*), the bitrate and the expected file size — for a free recording per minute of motion (*up to ≈… MB/min*), since a still view takes far less. For example, a 10-second turn at 30 fps is about 15 MB at 1080p **Balanced**, 6 MB at 1080p **Small file** and under 2 MB at 480p **Small file**. With **Fine (2×)**, the line adds the size the frames are rendered at.

## The region

With a **Region** area, **● Record** or **● Start recording** first puts the crop frame of the image export over the 3D view (see [Export & Share Links](#sharing-export/export-share)); the Showroom window steps aside meanwhile. The frame starts at the chosen shape and keeps it while **Lock aspect** is ticked (**Region, free shape** starts unlocked); drag inside it to move it and at its corners to resize it, then click **● Record** or **● Start** in the bar below it, or **Cancel**. The region is remembered until the tab is closed, also through a reload, and the next recording with the same shape starts from it. It is kept apart from the image export's region, since a video is usually framed wider than a figure. Without a remembered region, a 360° recording starts with a frame centred on the point the structure turns about, large enough for the structure's outline in every direction, since the outline changes as it turns; a free recording starts around what is on screen. Either way the starting frame takes in the axes and the other overlays as well, unless **Structure only** is ticked, and it is never larger than the view; the walkthroughs below show both.

## What the video shows

Everything drawn in the 3D scene is in the video: atoms, bonds, polyhedra, fields, planes, symmetry elements, atom labels, charges and measurements. The overlays are drawn into every frame the way **Download ▸ Image…** draws them: the axes gizmo (turning with the view and rendered sharp at the video's size) with its legend, the floating colour bars with their own limits and ticks, the composition legend and the symmetry-element legend, each where it sits on screen. A colour bar docked in a window is not over the view and so not in the video. **Structure only** leaves all of them out. Labels laid over the view as page elements, such as the Bond Length histogram's **Show distances** labels, are not in the video, as in image exports. The background is the scene's background: a video has no transparency.

While a video is being recorded, **Download ▸ Image…** is greyed out (its tooltip says why): an image export would resize or take over the view being recorded. The other way round, **● Record** and **● Start recording** do not start while an image export is still running; the status line says *An image export is running. Record once it has finished.*

## Formats and browsers

The browser does the encoding, so what a video can be depends on the browser. The window asks it for each size, frame rate and bitrate and names the result at the start of the line under the settings:

- **MP4 (H.264)** where the browser can encode H.264 through its video encoder (WebCodecs). This plays in PowerPoint, Keynote, QuickTime and web browsers.
- **WebM (VP9)** or **WebM (VP8)** where it can encode only those. The file is then `.webm`.
- **MP4 (recorded in real time)** or **WebM (recorded in real time)** where WebCodecs is missing (an older browser, or a page the browser does not count as secure, such as CrysViz served over plain `http` from another computer): the browser's media recorder takes the frames instead.
- **No video encoder in this browser**: **Record** then says *This browser cannot record video.*

The MP4 and WebM files are written in the browser with the Mediabunny library; an MP4 has its index at the front of the file, the layout QuickTime and PowerPoint expect. The pictures on this page were taken in Chromium, which recorded MP4 (H.264).

## Ray and path tracing

With **Ray tracing** or **Path tracing** chosen in the Visual window's **Rendering** section (see [Rendering & Display Quality](#visual/rendering-quality)), the window shows a warning. Showroom 360° traces every frame fully, which takes a long time without a dedicated graphics card; a video at **Normal** detail is less sharp than an image export, which is usually made at a larger size, so for the same sharpness the warning suggests **Detail: Fine** and **Quality: High**, which keeps the tracer's fine grain from costing sharpness. Free recording is off while a tracer is on, because the view is grainy whenever it moves; switching to a tracer during a free recording stops it and saves what was recorded. A raster pipeline gives a quick video.

## Which mode for what

- **A slide or a poster screen**: Showroom 360°, in a **Region 16:9** or **Region 1:1** for the place on the slide, set to loop in the presentation program. Every frame is rendered at the chosen size, whatever the computer, and the view comes back exactly afterwards, so the same turn can be recorded again with other settings.
- **Teaching material and comparisons**: Showroom 360° about a lattice axis (**Lattice c** for a layered structure) or a screen axis, at the same speed for each structure.
- **Trajectories, relaxations and MD runs**: Free recording while the Trajectory window plays the run, or while the view is turned by hand to follow what happens. It records what the screen shows, at the screen's pace.
- **A guided tour**: Free recording of a sequence of views, toggles and selections, as in a screen recording but without windows or the mouse pointer in the picture.

## How to use it

1. Click **Download ▾ ▸ Video…** in the Files window.
2. For a turn: stay on **Showroom 360°**, choose **Axis**, **Direction** and **Speed**, check with **▶ Preview**, set **Size**, **Quality** and **Area**, and click **● Record**.
3. For a screen recording: click **Free recording**, set **Size**, **Quality** and **Area**, click **● Start recording**, work in the view, and end with **■ Stop** in the REC pill or <kbd>Esc</kbd>.

> **Shortcut:** The Showroom has no keyboard shortcut of its own; <kbd>Esc</kbd> stops a free recording.

## Walkthrough: a looping turn about c for a slide

A square clip of the SrB₃C₃ clathrate that turns about its *c* axis every 8 seconds, small enough to put beside the text of a slide and to send by e-mail.

Sample file: <a href="samples/SrB3C3_clathrate.vasp" download>SrB3C3_clathrate.vasp</a>.

1. Load `SrB3C3_clathrate.vasp` and press <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> P</kbd> to switch the polyhedra on: each Sr atom sits in a B₁₂C₁₂ cage (see [Coordination Polyhedra](#polyhedra/coordination-polyhedra)). Click **a** in the View toolbar to look along *a* with *c* pointing up, long-press **c** and click its **▲** six times (5° each), so that the cages are seen at an angle, drag the view down a little to look at them slightly from above, and zoom out with the mouse wheel until there is room around them. Then click **Download ▾** ① in the Files window and choose **Video…** ②.

   <img src="wt_video_1.png" alt="The Files window with Download marked 1 and its menu open: POSCAR, CIF (P1), CIF (symmetry), CASTEP cell, FHI-aims geometry, Extended XYZ (all frames), Quantum ESPRESSO…, CrysViz, Image… and Video…, the last marked 2" width="380">

2. The **Showroom** window opens over the top right of the view, on **Showroom 360°**. Set **Axis** ③ to **Lattice c**, so that the cages turn about *c* however the view is tilted, and type 8 into the **s / turn** field ④: one turn takes 8 s, 45 °/s. Click **▶ Preview** ⑤ to watch the turn in the view; the button reads **■ Stop preview**, and clicking it puts the view back where it was.

   <img src="wt_video_2.png" alt="The Showroom window on Showroom 360°: Axis Lattice c marked 3, Direction Counter-clockwise, Speed 45 °/s with 8 in the s / turn field marked 4, Size 1080p, Quality Balanced, Detail Normal, Frame rate 30 fps, Area Whole view, Structure only unticked, the line MP4 (H.264) · 1226×1080 · 30 fps · 240 frames (8 s, loops) · ~8.0 Mbit/s, ≈8.0 MB, and Preview marked 5 next to Record" width="343">

3. Set **Size** ⑥ to **720p** and **Quality** to **Small file**, and **Area** ⑦ to **Region 1:1** for a square clip. Tick **Structure only** ⑧: the axes and their legend in the lower left corner of the view stay out of the clip, and the region then starts around the cages alone. The line under the settings now reads *MP4 (H.264) · 720×720 · 30 fps · 240 frames (8 s, loops) · ~1.4 Mbit/s, ≈1.4 MB*. Click **● Record** ⑨.

   <img src="wt_video_3.png" alt="The Showroom window: Lattice c and 8 s per turn, Size 720p marked 6, Quality Small file, Area Region 1:1 marked 7, Structure only ticked and marked 8, the line MP4 (H.264) · 720×720 · 30 fps · 240 frames (8 s, loops) · ~1.4 Mbit/s, ≈1.4 MB, the note Record / Start first lets you frame the region, and Record marked 9" width="343">

4. The window steps aside and a square frame appears over the view, centred on the point the cages turn about and large enough for them in every direction as they turn. Move it or drag its corners if needed, and click **● Record** ⑩ in the bar below it.

   <img src="wt_video_4.png" alt="The square crop frame over the 3D view around the cluster of SrB12C12 cages, with room on every side, and the bar Drag to reposition, corners to resize, Lock aspect ticked, Cancel and Record, Record marked 10" width="1079">

5. The window comes back with a progress bar that counts the 240 frames, and a **Cancel** button. Each frame is rendered offline at 720 × 720 pixels, so the time it takes depends on the computer, not on the speed of the turn. Meanwhile the view turns with the frames being rendered, and **Download ▸ Image…** is greyed out.

   <img src="wt_video_5.png" alt="The Showroom window while the turn is recorded: the settings greyed out, Preview and Record disabled, and below them a progress bar at Frame 18 / 240 next to a Cancel button" width="343">

   When the last frame is done, the view goes back to where it was and the browser saves `SrB3C3_clathrate_showroom.mp4`; the status line under the buttons names it with its size and the rendering time (*Saved SrB3C3_clathrate_showroom.mp4 (1.4 MB, rendered in …).*). The file is 720 × 720 pixels, 240 frames, 8.0 s of H.264. Played on repeat, the clip turns without a jump:

   <video src="SrB3C3_clathrate_showroom.mp4" width="360" autoplay loop muted playsinline controls></video>

   The downloaded `SrB3C3_clathrate_showroom.mp4` as it came out of the Showroom, playing in a loop: the SrB₁₂C₁₂ cages turn counter-clockwise about *c*, seen slightly from above, without axes or legend.

On the slide, set the video to play automatically and to repeat (in PowerPoint, **Loop until stopped**). The same turn can be recorded again straight away with other settings (a larger **Size**, **Detail: Fine**, the axes left in), since the view is back where it was and the region is remembered.

## Walkthrough: record a relaxation as it plays

A screen recording of a variable-cell relaxation playing in the Trajectory window: the strained, rattled Cu₃Au supercell settles into the cubic L1₂ structure.

Sample file: <a href="samples/Cu3Au_vcrelax_EMT.geom" download>Cu3Au_vcrelax_EMT.geom</a>.

1. Load `Cu3Au_vcrelax_EMT.geom` and press <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> T</kbd>: the **Trajectory** window joins the left dock, on the last of the 49 frames (see [Trajectory Player](#trajectories/trajectory-player)). Zoom out with the mouse wheel until the cell takes up about half the height of the view. Click **Download ▾ ▸ Video…** and, in the Showroom window, **Free recording** ①. Leave **Size** at **As on screen**, which records the view pixel for pixel, set **Area** ② to **Region 16:9** and click **● Start recording** ③. Until a region has been framed, the line under the settings counts the whole view: here 2158 × 1900 pixels, the 3D view's own pixels on a screen of twice the usual pixel density. The note below it says that the recording stops by itself at 250 MB, about 2 minutes at this size.

   <img src="wt_video_6.png" alt="The Showroom window with Free recording pressed and marked 1: Size As on screen, Quality Balanced, Frame rate 30 fps, Area Region 16:9 marked 2, Structure only unticked, the line MP4 (H.264) · 2158×1900 · 30 fps · ~22.2 Mbit/s, up to ≈166.2 MB/min, the note Kept in memory until saved: stops by itself at 250 MB (about 2 min at this size; longer while the view is still). Record / Start first lets you frame the region., and Start recording marked 3" width="343">

2. The window steps aside and a 16:9 frame appears, as wide as the view. Drag its top-left corner inwards and then the frame itself onto the cell, until the cell fits with a little room above and below, and click **● Start** ④.

   <img src="wt_video_7.png" alt="The 16:9 crop frame around the Cu3Au supercell seen down its body diagonal, with room on both sides, and the bar Drag to reposition, corners to resize, Lock aspect ticked, Cancel and Start, Start marked 4" width="1079">

3. The recording runs. The Showroom window folds up to its title bar, which reads **● REC** ⑤; the REC pill ⑥ above the region counts the time, and a dashed line marks the region. Click **▶** in the Trajectory window: the relaxation plays in a loop, the atoms moving onto their sites while the sheared cell turns cubic. The view can be turned and zoomed meanwhile; everything inside the dashed line is recorded, the pill and the window are not.

   <img src="wt_video_8.png" alt="The 3D view during the recording: the Showroom window folded to its title bar with ● REC marked 5, the pill REC 0:04 with a red Stop button marked 6 above the dashed outline of the region, and the Cu3Au supercell part-way through its relaxation, some atoms still off their sites" width="1079">

4. Click **■ Stop** in the pill (or press <kbd>Esc</kbd>) when the clip is long enough, here after 12 seconds. The browser saves `Cu3Au_vcrelax_EMT_recording.mp4` and the window unfolds, with the length and size in its status line, here *Saved Cu3Au_vcrelax_EMT_recording.mp4 (0:12, 2.5 MB).* The line under the settings now gives the size of the framed region, 1962 × 1104, and the next recording starts from the same frame.

   <img src="wt_video_9.png" alt="The Showroom window after the recording: Free recording, Size As on screen, Area Region 16:9, the line MP4 (H.264) · 1962×1104 · 30 fps · ~12.5 Mbit/s, up to ≈93.6 MB/min, the memory note, Start recording, and the status line Saved Cu3Au_vcrelax_EMT_recording.mp4 (0:12, 2.5 MB)." width="343">

For a smaller file, **½ of screen** halves the width and height, and **Quality: Small file** takes 40 % of the bitrate; a still view costs far less than the estimate either way.
