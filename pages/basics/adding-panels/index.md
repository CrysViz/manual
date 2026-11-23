# Basics: Adding Panels & Functionalities

CrysViz has a lot of functionality, and most people only need part of it at a time. Each functionality lives in a panel — a window in the main dock on the left — so the main dock starts with the essentials, and the other panels are added as they are needed.

## What the main dock starts with

On a first visit the main dock holds only:

- the **Files** and **Settings** windows, which are always there;
- the essentials **Features**, **Visual** and **Cell & Supercell**, which can be removed like any other panel.

Files and Features start open; Visual, Cell & Supercell and Settings start folded — click a title to open one.

The floating **Structure**, **View** and **Measure** windows over the scene are not affected.

## Adding and removing panels

Every other panel — Bonds, Polyhedra, Symmetry, Trajectory, Forces, Spins, Volumetric Field, EOS Fitting, Phonons, Atomistic and the rest — is added with the green **＋ Add panels** button directly under the search field at the top of the left panel.

<img src="add_panels_button.png" alt="The Add panels and Reset to Essentials buttons under the search field, here showing that 3 panels have data in the loaded structure" width="400">

It opens the **Panels** dialog: one card per panel, grouped by topic (Display, Structure, Vectors & fields, Analysis, Simulation, Customisation), each with a one-line description and an **i** button for its in-app description. **Add** puts the panel into the main dock (folded, in its usual place); **Remove** takes it out again.

<img src="panels_popup.png" alt="The Panels dialog with Add and Remove buttons for each panel" width="560">

- In the dialog, **Reset to Essentials** goes back to the first-visit main dock and **Add all** adds every panel. Both say what they changed, with an **Undo** that puts the dock back exactly as it was.
- A panel can also be removed from its own **≡** menu: **Remove from sidebar**.
- **"3 with data"** on the button (and **Has data** on a card) points out panels the selected structure has data for — a trajectory, forces, spins, a volumetric field, phonon data — that have not been added yet.
- Removing a panel never removes its functionality. It stays reachable through the [functionality search](#basics/functionality-search), its **Shift+Alt** shortcut, if it has one, still opens it, and it comes back by itself when data it needs is loaded (a volumetric field, phonopy output, a running MD simulation).

<img src="reset_to_essentials.png" alt="Reset to Essentials in the Panels dialog, with its Undo button" width="560">

## Back to the essentials

The **Reset to Essentials** button next to **＋ Add panels** does the same in one step, without opening the dialog — but asks first. A popup names every panel it would remove (and any essential panel that had been removed, which it brings back): **Remove N panels** confirms, **Cancel** leaves the main dock as it is. The removed panels stay reachable through the search, and **＋ Add panels** brings them back. With only the essentials in the sidebar already, it just says so.

<img src="reset_confirm.png" alt="The Reset to Essentials? popup naming the 16 panels it would remove, with Remove 16 panels and Cancel" width="480">

## The choice is remembered

The choice of panels is stored in the browser: it survives reloads, browser restarts and **Reset UI** (which only resets where panels sit). **Clear local data** in the Settings window returns to the first-visit main dock. If CrysViz was used in the browser before this feature existed, every panel is kept — click **Reset to Essentials** for the slim dock.

## Or let the search add it

A panel does not have to be added before it is used: the [functionality search](#basics/functionality-search) (<kbd>Ctrl <span class="key-sep">+</span> F</kbd> / <kbd>⌘ <span class="key-sep">+</span> F</kbd>) finds every panel, button and setting, including those in panels not yet added, and adds the panel when one of its results is chosen.

## How to use it

1. Click **＋ Add panels** under the search field at the top of the left panel.
2. Click **Add** on the panels to include, or **Remove** on those to drop; **Reset to Essentials** and **Add all** change everything at once, and **Undo** takes it back.
3. To go back to the essentials in one step, click **Reset to Essentials** next to **＋ Add panels** and confirm.
4. To remove a single panel quickly, use **Remove from sidebar** in its **≡** menu.
5. To find a functionality without knowing which panel it's in, press <kbd>Ctrl <span class="key-sep">+</span> F</kbd> (<kbd>⌘ <span class="key-sep">+</span> F</kbd>) — see [Functionality Search](#basics/functionality-search).
