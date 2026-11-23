# Basics: Windows, Docking & Layout

Every feature in CrysViz — Files, Atomistic, Features, Visual, Structure, Bonds, Symmetry, Polyhedra, and so on — lives in the same flexible window system, so the interface can be arranged around the way it is actually used.

## Which windows are in the main dock

The main dock starts with the essential windows only. Add the others with the **＋ Add panels** button under the search field at the top of the left panel ([Adding Panels & Functionalities](#basics/adding-panels)), or find any window, button or setting with <kbd>Ctrl <span class="key-sep">+</span> F</kbd> / <kbd>⌘ <span class="key-sep">+</span> F</kbd> ([Functionality Search](#basics/functionality-search)), which adds the window to the main dock.

## The title bar

Each window has a title bar with, from left to right: a **⦀** drag grip, a **▶/▼** fold button, the title, an **i** info button, a **≡** options menu, a **―** button that hides the title bar, and (for closable windows) **✕**.

- **Collapse** a window to just its title bar with the fold button, or by clicking the title.
- **Hide the title bar** with **―** to reduce the window to a thin strip. Restore it by double-clicking the strip (mouse), tapping it (touch), or pressing and holding it for about half a second. The Measure, View, Structure and Files windows start with their title bars hidden.
- The **≡ menu** has a **Position** section — **Float**, **Main dock**, **Side dock**, **Default** — plus window-specific items (the View window adds its **Stepwise buttons** setting), **Close** for closable windows, and **Remove from sidebar** for the windows that can be added and removed (see [Adding Panels & Functionalities](#basics/adding-panels)).

## Three homes for a window

- **Main dock** — the left column. Docked windows stack in whatever order they are dragged into.
- **Floating** — freely draggable anywhere over the 3D view, anchored to the nearest screen edge when released so it stays on screen when the window is resized.
- **Side dock** — a wide pane on the right (or bottom) of the scene. Side-docked windows appear as **tabs** in the pane's header: click a tab to bring that window to the front, drag tabs to reorder them, or drag a tab out of the strip to float the window. The pane can be resized by dragging its splitter, moved with **⇩ Dock to the bottom** / **⇒ Dock to the right**, and collapsed with **»** to a pull-tab that reopens it. Plot and analysis windows (Lattice Plots, EOS Fit, Landscape Plots, Phonon Plots, histograms, the Polyhedron Inspector) open here by default.

Drag a window's title bar across the dock boundary to dock or undock it on the fly: a floating window dropped over the main dock docks there, a docked window dragged past the dock's right edge floats, and a window released over the side dock (or along the right or bottom screen edge) joins the side dock — a highlight shows the drop zone. The drag behaviour can be tuned in the Settings window's **Windows** section: **Drag into dock**, **Drag out of dock**, **Only drag windows by handle** (on by default on touch devices), and **Always show small drag handles**.

## Layout persistence

The entire window arrangement — what's docked where, what's floating and its position, what's collapsed, the side dock's size and side — is remembered between visits. If the layout gets into an unwanted state, the Settings window's **Reset UI** button puts every window back to its default position and open/closed state without touching the loaded structures, the other settings or which windows have been added.

## Small screens

- On windows narrower than about 1024 px the left panel becomes an off-canvas sheet opened by the **☰** button; the 3D view fills the screen.
- The Measure and View toolbars fold into round icons when the scene gets crowded; click the icon to unfold them. The Visual window's **Icon-only toolbars** toggle forces this at any size, and **Measurement tool labels** adds text labels under the Measure buttons.
- On phone-sized screens the Structure window becomes a bottom sheet behind a round launcher icon, other floating windows are swept into the main dock, and the About/⌨ buttons are hidden.

## Shortcuts

Most windows in the main dock have their own **Shift+Alt + key** shortcut that opens/focuses it directly — see the full list in [Keyboard Shortcuts](#basics/keyboard-shortcuts) (or press <kbd>Shift <span class="key-sep">+</span> H</kbd> any time to bring it up). <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) opens the [functionality search](#basics/functionality-search), which finds any window, button or setting. The Measure, View and Structure windows have no open shortcut of their own; their actions (<kbd>Space <span class="key-sep">+</span> D</kbd>, <kbd>Shift <span class="key-sep">+</span> X</kbd>, <kbd>Space <span class="key-sep">+</span> S</kbd>, …) reveal them.

## How to use it

1. Drag any window's title bar to reposition it, or across a dock edge to dock/undock it.
2. Click a window's fold button to tuck it away without closing it, or **―** to hide its title bar entirely.
3. Use the **≡ ▸ Position** menu to send a window to the main dock, the side dock, or to float it.
4. Use **Reset UI** in the Settings window to start the layout over from scratch, or its **Windows** toggles to make windows stay put once placed.
5. Press **Shift+Alt + key** (see [Keyboard Shortcuts](#basics/keyboard-shortcuts)) to jump straight to a window instead of scrolling the dock.

<img src="window_menu.png" alt="A window's ≡ options menu with the Position section" width="420">

## Walkthrough: float a window, then send it to the side dock

A window can live in three places: the main dock on the left, floating over the scene, or the side dock on the right. The **≡** menu in its title bar moves it between them. The screenshots move the **Symmetry** window. If it is not in the main dock yet, search for *symmetry* and press <kbd>Enter</kbd> to add it ([Functionality Search](#basics/functionality-search)). Any other window works the same way.

1. Click **≡** ① (*Window options*) in the Symmetry title bar. Its **Position** section lists the places the window can go, and the tick shows where it is now: **Main dock**. Choose **Float** ②.

   <img src="wt_layout_1.png" alt="The Symmetry window in the main dock with its ≡ button marked 1 and the menu open: Position with Float (marked 2), Main dock (ticked), Side dock and Default" width="550">

2. The window leaves the main dock and floats over the scene. Drag its title bar ③ to move it out of the way, here to the right of the structure. On release, the window is anchored to the nearest screen edges (here the top and right edges), so it stays in the same corner when the browser window is resized.

   <img src="wt_layout_2.png" alt="The Symmetry window floating over the right part of the scene, its title bar marked 3, with the C₃N₄ structure to its left" width="720">

3. Click **≡** ④ again. The tick has moved to **Float**. Choose **Side dock** ⑤.

   <img src="wt_layout_3.png" alt="The floating Symmetry window with its ≡ button marked 4 and the menu open: Float (ticked) and Side dock (marked 5)" width="339">

   The window becomes a tab in the side dock, a pane on the right of the scene, and the scene narrows to make room (next picture). The side dock is useful for a window that should stay open next to the structure, such as a plot. When several windows are side-docked, click a tab to bring that window to the front. On a narrow scene the Measure and View toolbars fold into round icons at the top right of the scene; click an icon to unfold its toolbar.

4. To put the window back, click the **≡** ⑥ next to *Symmetry* on its tab and choose **Main dock** ⑦. The window returns to the slot it had in the main dock, and the side dock closes because it has no tabs left.

   <img src="wt_layout_4.png" alt="The side dock with a Symmetry tab, its ≡ marked 6 and the menu open with Side dock ticked and Main dock marked 7; the Measure and View toolbars are folded into two round icons at the left" width="690">

Instead of using the menu, a window's title bar can be dragged onto the main dock or the side dock; a highlight shows where it will land.

> **Fun fact:** Holding <kbd>Ctrl <span class="key-sep">+</span> D</kbd> in the 3D view triggers a hidden "disco" mode that cycles every atom, bond and polyhedron through random colours (complete with a disco ball) for as long as the keys are held. <kbd>Alt <span class="key-sep">+</span> 8</kbd> switches an "8-bit" pixel look on and off. Neither is a real styling tool, neither is in the customisable shortcuts list — they are just small easter eggs.
