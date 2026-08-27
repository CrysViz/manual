# Sharing, Export & Storage: Export & Share Links

CrysViz offers a few ways to get results out of the viewer and in front of other people — a shareable **link**, an image, or a file.

> **⭐ The fastest way to share: the Share link.** Click **Share** in the toolbar and CrysViz packs your *entire view* — the structure, the current frame, all your colours and styling, the display settings, the camera angle, and any measurements — into a single URL and copies it to your clipboard. Send that link to a colleague and they open **exactly** the scene you're looking at, right in their browser, with nothing to install and nothing uploaded to a server. It's the quickest way to say "look at this" about a structure.

## Share your view as a link

The **Share** button encodes your structure, current frame, colors, display settings, camera angle, and measurements into the page URL (base64-encoded after the `#`), copies it to your clipboard, and also shows it in a dialog so you can copy it manually if clipboard access isn't available. Opening that link elsewhere reconstructs the same view.

Because the whole scene lives inside the URL itself, a share link is completely self-contained: there is no CrysViz account, no server-side storage, and no expiry — the link works as long as whoever opens it can reach the CrysViz page.

> **Note:** Trajectory frames are *not* included in a share link (to keep it a reasonable size) — only the currently selected frame. Very large structures produce a very large URL, and CrysViz warns you if a share link gets large enough that some browsers or messaging apps might choke on it. If you need the full trajectory, save a `.crysviz` file instead (see below).

## Saving a structure

The download menu offers two very different formats:

- **POSCAR (`.vasp`)** — a plain VASP5-format structure file with the current frame's lattice and fractional coordinates. Good for taking a structure into another tool.
- **`.crysviz`** — a JSON snapshot that's much more than a structure file. It captures every frame of the current trajectory (so a relaxation or MD run is saved in full, not just the current step), your color and styling overrides, display settings, camera position, and any measurements you've made. This is the only format that round-trips a full session — reopen a `.crysviz` file later and you're back exactly where you left off.

## Image export

**Download → PNG Image…** opens a dialog with real control over the output, not just a raw screenshot:

- **Width / Height** in pixels (up to a 4K-equivalent default on the long edge).
- **Aspect ratio** presets (16:9, 4:3, 3:2, 1:1, current view, or free) with an optional aspect lock.
- **Margin** in pixels around the auto-framed structure.
- **Transparent background**.

The export auto-frames the visible structure; floating panels are excluded, but the axis gizmo and any measurements you've made are included in the image.

## How to use it

1. **Share a link (quickest):** click **Share** in the toolbar to copy a URL that reconstructs your exact view — send it to a collaborator, who opens it directly in their browser.
2. Open the download menu to save a `.vasp` structure file or a full-session `.crysviz` file.
3. Open the image export dialog to save a PNG at the size and framing you need for a figure or slide.

> **Shortcut:** None of Download / PNG export / Share currently have a dedicated keyboard shortcut — use the toolbar buttons, or <kbd>Shift <span class="key-sep">+</span> H</kbd> to check the full customizable list in case that's changed.

<img src="png_export_modal.png" alt="The Download PNG image dialog: size, aspect, margin, transparent background" width="760">
