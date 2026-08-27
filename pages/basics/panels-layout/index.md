# Basics: Panels, Docking & Layout

Every feature panel in CrysViz — Backend, Files, Features, Structure, Bonds, Symmetry, Polyhedra, and so on — lives in the same flexible window system, so you can arrange the interface around how you actually work.

## Docked vs. floating

Panels can be:

- **Docked** — pinned into the left-hand vertical dock, stacked in whatever order you drag them into.
- **Floating** — freely draggable anywhere over the 3D view, and anchored to the nearest edge when you let go.

Drag a panel across the dock boundary to dock or undock it on the fly. (This drag-to-dock/undock behavior can itself be turned off in the Settings panel if you'd rather panels stayed put once placed.)

Independent of docked/floating, any panel can also be **collapsed** to just its title bar to get it out of the way without closing it entirely.

## Layout persistence

Your entire panel arrangement — what's docked, what's floating and where, and what's collapsed — is remembered between visits. If things ever get into a state you don't like, the Settings panel has a **Reset UI** button that puts every panel back to its default position, without touching your loaded structures or storage settings.

## Shortcuts

Every panel window has its own **Shift+Alt + key** shortcut that opens/focuses it directly, without hunting through the dock — see the full list in [Keyboard Shortcuts](#basics/keyboard-shortcuts) (or press <kbd>Shift <span class="key-sep">+</span> H</kbd> any time to bring it up). The drag-to-dock/undock behavior itself has no shortcut; it's a toggle in the Settings panel (see below).

## How to use it

1. Drag any panel's title bar to reposition it, or across the dock edge to dock/undock it.
2. Click a panel's collapse control to tuck it away without closing it.
3. Use **Reset UI** in the Settings panel if you want to start the layout over from scratch, or its **Drag into dock** / **Drag out of dock** / **Only drag windows by handle** toggles if you'd rather panels stayed put once placed.
4. Press **Shift+Alt + key** (see [Keyboard Shortcuts](#basics/keyboard-shortcuts)) to jump straight to any panel instead of scrolling the dock.

> **Fun fact:** Holding <kbd>Ctrl <span class="key-sep">+</span> D</kbd> in the 3D view triggers a hidden "disco" mode that cycles every atom and bond through random colors for as long as you hold it. It's not a real styling tool, isn't in the customizable shortcuts list, and is the one place in the app that actually uses Ctrl — just a small easter egg.

![Panel docking](https://via.placeholder.com/600x300/2c3e50/ffffff?text=Panel+Docking+%26+Layout)
