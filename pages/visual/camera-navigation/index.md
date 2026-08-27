# Visual: Camera & Navigation

The viewer uses trackball-style controls, so the camera orbits the structure rather than being constrained to a fixed up-axis. Camera controls are split across two separate surfaces: the docked **View** panel, which allows to align the view to cartesian and crystal axis, and the Visual panel's **Camera** section, which controls the projection and motion behavior.

- **Rotate** — click and drag anywhere in the scene.
- **Pan** — right-click and drag (or two-finger drag on trackpads/touch devices).
- **Zoom** — scroll wheel or pinch gesture.
- **Background** — pick a solid color or gradient background from the background picker.
- **UI Scale** — the font/UI scale control adjusts panel and label sizing for small screens or presentations (see [Themes & Display](#basics/themes)).

CrysViz is built to work as well on a phone or tablet as it does on a desktop — touch gestures mirror the mouse controls above.

## The View panel — axis snapping

Six buttons ( <kbd>**x**</kbd>, <kbd>**y**</kbd>, <kbd>**z**</kbd>, <kbd>**a**</kbd>, <kbd>**b**</kbd>, <kbd>**c**</kbd>) align the camera to look straight down the Cartesian axis (x/y/z) or the structure's lattice vector (a/b/c). The button picturing a small box clears zoom/pan/rotation and reframes to a fixed isometric-style (1,1,1) view, centered on the structure.

**Long-press** any axis button (about half a second) reveals a pair of step-rotate arrows (<kbd>▲</kbd>/<kbd>▼</kbd>) . Each click rotates the camera 5° around that axis, so  a precise off-axis view can be chosen. The arrows fade away again after a couple of seconds of no further interaction, or immediately if you click elsewhere.

## The Visual panel — Camera section

Three toggles, reachable via the **Visual** panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) rather than the View panel:

- **Perspective ⇄ Parallel**  switches between a perspective camera and an orthographic (parallel) projection, reframing to the same (1,1,1) view either way. *Note:* The perspective is for now fix but will be adaptable in the future. 
- **Damped ⇄ Rotation**  toggles whether dragging the camera has inertia/damping (default, smoother feel) and rotation stops  or if the structure maintains the momentum when you release the mouse and keeps rotating. *Note:* Turning damping off also disables scroll-to-zoom, since zooming without damping results in uncontrollable zoom actions. Ths is unfortunately a limitation in `THREE. We are working on a  solution.
- **Push & Release ⇄ Random** — the actual auto-rotation switch. Switching to **Random**  leads to a slow random rotation of the structure. 

<img src="rotation.gif" alt="The Rotation + Random camera toggles spinning a loaded structure" width="500">

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> X</kbd> / <kbd>Shift <span class="key-sep">+</span> Y</kbd> / <kbd>Shift <span class="key-sep">+</span> Z</kbd> — snap to the Cartesian x/y/z axis.
- <kbd>Shift <span class="key-sep">+</span> A</kbd> / <kbd>Shift <span class="key-sep">+</span> B</kbd> / <kbd>Shift <span class="key-sep">+</span> C</kbd> — snap to the lattice a/b/c vector.
- <kbd>Shift <span class="key-sep">+</span> R</kbd> — reset the camera view.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd> — open the Visual panel for Perspective/Parallel, Damped/Rotation, and Push & Release/Random — none of those three individually has its own shortcut.
