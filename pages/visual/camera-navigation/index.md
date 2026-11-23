# Visual: Camera & Navigation

The viewer uses trackball-style controls, so the camera orbits the structure rather than being constrained to a fixed up-axis. Camera controls are split across two surfaces: the floating **View** window (axis snapping, reset, camera lock) and the Visual window's **Camera** section (projection, motion behaviour and speed).

- **Rotate** — click and drag anywhere in the scene.
- **Pan** — right-click and drag (or two-finger drag on trackpads/touch devices).
- **Zoom** — scroll wheel or pinch gesture.

CrysViz is built to work as well on a phone or tablet as it does on a desktop — touch gestures mirror the mouse controls above.

## The View window — axis snapping

Six buttons — **x**, **y**, **z**, **a**, **b**, **c** — snap the camera to look straight down that Cartesian axis (x/y/z) or the structure's current lattice vector (a/b/c). **Reset** (the cube icon) clears zoom/pan/rotation and reframes to a fixed isometric-style (1,1,1) view, centred on the structure.

**Long-press** **Reset** (about half a second, or touch-and-hold) to bring the structure back to the middle without turning the view. A small menu opens under the button:

- **Recenter** — moves the structure back to the middle of the view and keeps the rotation and the zoom; useful after panning away, editing the structure or building a supercell.
- **Recenter and fit** — the same, and also fits the zoom to the structure.
- **Cancel** — closes the menu (as do <kbd>Esc</kbd> and a click elsewhere).

Both are also in the [functionality search](#basics/functionality-search): type *recenter* to find **Recenter view** and **Recenter and fit**.

<img src="reset_menu.png" alt="The View window with the menu that a long press on Reset opens: Recenter, Recenter and fit, Cancel" width="417">

**Long-press** any axis button (about half a second) to reveal a pair of step-rotate arrows (▲/▼) beside it — each click rotates the camera 5° around that axis while keeping it visually fixed on screen, for a precise off-axis view. The arrows fade away again after a moment. The View window's **≡ menu** has a **Stepwise buttons** setting to keep the arrows always visible (**On**), hide them entirely (**Off**), or reveal them on **Long press** (the default).

### Camera lock

The padlock at the right end of the View toolbar decides whether all structures share one camera. **Locked** (the default): the view is shared across every row in the Files window. **Unlocked**: each structure remembers its own camera, so switching rows restores the orientation last used for that structure. Locking again asks for confirmation, since it makes every structure adopt the current view. The setting is remembered between visits. (The Features window has a matching **Shared view for all structures** lock for the display toggles.)

<img src="view_window.png" alt="The View window: x y z | a b c | reset | lock" width="367">

## The Visual window — Camera section

Reachable via the **Visual** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) rather than the View window:

- **Perspective ⇄ Parallel** — switches between a perspective camera (45° field of view) and an orthographic (parallel) projection, reframing to the same (1,1,1) view either way. There's no separate FOV slider — 45° is fixed.
- **Damped ⇄ Rotation** — despite the label, this doesn't start any rotation by itself: it toggles whether dragging the camera has inertia/damping (default, smoother feel) or stops instantly the moment the mouse is released. Turning damping off also disables scroll-to-zoom, since a zoom drag with no damping to arrest it would otherwise feel like the scene lurching.
- **Push & Release ⇄ Random** — the actual auto-rotation switch. Turning it on gives the camera a single random spin (a fixed axis and speed, chosen fresh each time it is enabled) that continues indefinitely with no decay; turning it off stops the rotation instantly.
- **Rotate & pan speed** — a 0.25×–5× multiplier on how far a drag rotates or pans the camera, with a **Reset** button back to 1×. Useful for very large cells or for fine work; the value is remembered, and **Reset UI** restores it too.

<video src="rotation.mp4" width="660" autoplay loop muted playsinline controls aria-label="The Visual window's Camera section with the Push &amp; Release ⇄ Random toggle marked 1; once it is switched to Random, the Cu₃Au cell keeps spinning"></video>

## Shortcuts

- <kbd>Shift <span class="key-sep">+</span> X</kbd> / <kbd>Shift <span class="key-sep">+</span> Y</kbd> / <kbd>Shift <span class="key-sep">+</span> Z</kbd> — snap to the Cartesian x/y/z axis.
- <kbd>Shift <span class="key-sep">+</span> A</kbd> / <kbd>Shift <span class="key-sep">+</span> B</kbd> / <kbd>Shift <span class="key-sep">+</span> C</kbd> — snap to the lattice a/b/c vector.
- <kbd>Shift <span class="key-sep">+</span> R</kbd> — reset the camera view.
- <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd> — open the Visual window for Perspective/Parallel, Damped/Rotation, Push & Release/Random and the speed slider — none of those individually has its own shortcut, and neither has the camera lock.

## How to use it

1. Open the View window to see the current axis-snap buttons, or just press one of the axis shortcuts above.
2. Drag in the 3D view to rotate; long-press an axis button for fine step-rotation, <kbd>Shift <span class="key-sep">+</span> R</kbd> for a full reset, or long-press **Reset** for **Recenter** / **Recenter and fit**.
3. Open the **Visual** window's Camera section for Perspective/Parallel, damping, auto-rotation and drag speed; adjust the background from its Scene section when preparing a screenshot or presentation (see [Themes & Display](#basics/themes)).
4. Unlock the camera to let each loaded structure keep its own view.
