# Crystallographic Planes: Miller-Index Planes & Field Cross-Sections

The Crystal Planes panel is the crystallographically-aware sibling of the simple [Cut Planes](#planes/cut-planes) tool — it works in Miller indices, renders an actual plane surface (not just a clip), and can show a colored cross-section of a loaded field.

## Defining a plane

Click **Add Plane**, then either:

- Enter **Miller indices** (h, k, l), or
- Enter **Cartesian parameters** — a normal direction plus a distance **d**.

Editing one representation automatically keeps the other in sync, so you can think in whichever makes sense for your structure.

You can also click **Calculate from Selected Atoms**: select three or more atoms in the 3D view first, and CrysViz fits a best-fit plane through them.

## Field cross-sections

If the structure has volumetric field data loaded (see [Fields & Isosurfaces](#fields/charge-density)), each plane gets a **Field & Colormap** section: pick which field to project onto the plane, choose a colormap (several scientific options are available, including perceptually-uniform ones like Viridis and Plasma), set the color range, and control the sampling resolution of the cross-section mesh.

## Using a plane to filter atoms

A crystallographic plane can also double as an atom filter: the **Filter/hide atoms** option lets you hide atoms on one side of the plane (along its normal, or the opposite direction), the same effect as a cut plane but driven by your Miller-index definition instead of a raw normal + offset.

## How to use it

1. Load a structure (and optionally a field dataset).
2. Open the Crystal Planes panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> L</kbd>) and click **Add Plane**.
3. Define the plane by Miller indices, Cartesian parameters, or by selecting atoms and calculating a best fit.
4. Enable **Show Plane**, and set up a field cross-section or atom filter as needed.

<img src="crystal_planes_panel.png" alt="The Crystal Planes panel: a plane's HKL/Cartesian controls plus the Field & Colormap cross-section section" width="380">
