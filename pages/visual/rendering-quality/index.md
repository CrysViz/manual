# Visual: Rendering & Display Quality

CrysViz can draw the same scene through several different rendering pipelines — trading off visual quality against speed. All rendering happens on the local device (its GPU), so the right choice depends on the hardware and on the task at hand. Everything on this page lives in the **Visual** window's **Rendering** section (which also holds the **Colors** sub-section — see [Colour Maps & Colour Bars](#colors-colormaps/colormaps)); its sibling sections are **Sizes** (atom size, bond diameter, polyhedra edge width), **Scene** (unit cell and axes line widths, background, toolbar options) and **Camera** (see [Camera & Navigation](#visual/camera-navigation)).

## Rendering pipelines

Pick one from the **Rendering pipeline** dropdown:

- **Depth peeling (default)** — a raster pipeline that peels transparent layers front-to-back so overlapping atoms, bonds, and fields composite correctly. The **Peel layers** slider (1–50, default 15) controls how many transparent layers deep it looks before giving up — higher is more correct but slower. **Peel layers while moving** (1–15, default 4) is the number of layers peeled while the camera moves, so a large structure still turns fluidly; the full **Peel layers** count returns as soon as the camera rests.
- **Weight blended (WBOIT)** — a cheaper approximate-transparency raster pipeline; faster than depth peeling but less exact where many transparent surfaces overlap.
- **Simple (no transparency order)** — the simplest raster pipeline, with the least accurate transparency ordering.
- **Ray tracing (slow)** — follows simulated light rays from the camera into the scene, applying reflections, refraction, and shadows. Deterministic, so the image sharpens after just a handful of passes — a good quality/speed balance for a "nicer" final render.
- **Path tracing (slower)** — full global illumination: light bounces between atoms, producing colour bleeding, soft shadows, and true emissive materials. Converges to the most realistic image, but starts noisy and needs many more passes than ray tracing.

Two more raster variants (**Split transparent atoms**, **Sorted transparent atoms**) exist mainly for internal comparison/debugging and are hidden from the dropdown by default.

<img src="rendering_pipeline.png" alt="The Visual window's Rendering section with Depth peeling (default): Peel layers 15, Peel layers while moving 4, Render Style Metallic, Atom detail Auto, the Ground plane checkbox and Reset rendering settings, followed by the Colors sub-section" width="362">

### Ray & path tracing

Because they simulate light transport, the two tracer modes can be significantly slower than the raster pipelines — especially with software/integrated GPUs, or with fields, planes, polyhedra, transparency, or materials all enabled at once. Each switch from a raster pipeline into a tracer shows a **Ray & path tracing performance** warning (with a **Don't show this again** option, also available as **Disable raytracing warning** in the Settings window). It explains the trade-off and recommends setting up orientation, colours, planes, and measurements in Depth peeling first and switching to a tracer only for the final look. **Ok** performs the switch; **Cancel** keeps the raster pipeline.

<img src="raytrace_warning.png" alt="The ray/path tracing performance warning modal" width="700">

While a tracer is active, extra controls appear:

- **RT resolution** — internal render resolution scale (25–100 %), the main quality/speed knob for the tracers.
- **Reflectivity**, **Light softness**, **Light intensity**, **Ambient light**, **Saturation** — the look of the traced image.
- **DoF aperture** and **Focus distance**, with the **Pick** button — an optional depth-of-field blur (see below).
- **Ground reflect** — an analytic mirror-style reflection off the ground plane (tracer-only; the ground plane itself is available in every pipeline, see below).
- **Advanced** (collapsed): **Tiled rendering** (splits each accumulation sample into tiles across frames so the GPU stays responsive while the image converges; on by default), **Interactive raster preview** (while the view is being rotated or panned, CrysViz temporarily substitutes a cheap depth-peeled frame — peeling only the **Peel layers while moving** count — then resumes tracing once the view rests; on), **Match background color** (pins the traced background exactly to the picked background colour rather than tone-mapping it with the scene; on), **Legacy tone mapping**, and a **Denoiser** for path tracing.

Atoms, bonds, polyhedra and arrows at opacity 0 are left out of the traced scene altogether: they cast no shadow and show in no reflection.

Under the tracers, materials are physically based: the **Element Materials Map** dropdown (Chemistry / Standard) picks a per-species material set, and each element, atom or bond row in the Structure window gains a **Material (ray/path tracing)** editor (Standard, Metal, Glass, Emissive, Translucent, with gloss/roughness/index-of-refraction sliders). Switching the map resets manual material edits.

<img src="tracer_controls.png" alt="The Rendering section under Ray tracing (slow): RT resolution, Reflectivity, Light softness, Light intensity, Ambient light and Saturation, DoF aperture 0.05 Å, Focus distance ×1.00 (17.6 Å) with the Pick button, the collapsed Advanced section, Ground plane, and the Colors sub-section with Element Materials Map" width="362">

> **Note:** PNG export always renders tracer images to full convergence regardless of the on-screen quality settings, so an exported tracer image can take noticeably longer than the live view (see [Export & Share Links](#sharing-export/export-share)).

### Depth of field

Both tracers can blur what lies in front of and behind a chosen depth, like a camera lens:

- **DoF aperture** — the radius of the lens in ångström, shown in the label (*DoF aperture: 0.05 Å*). At 0.00 Å (the default) everything is sharp. The slider is quadratic: most of its travel lies below 0.5 Å, where the blur is already strong, and its top end is 2 Å.
- **Focus distance** — the depth that stays sharp, as a factor of the distance from the camera to the centre of the view (0.2–3 in steps of 0.01; ×1.00, the centre of the view, by default). The label also gives that depth in ångström, e.g. *Focus distance: ×1.00 (17.6 Å)*. The sharp region is a plane perpendicular to the viewing direction, so everything at the same depth is equally sharp across the whole picture, at the edges as in the middle.
- **Pick** — click it (it then reads *Click an atom…*), then click an atom in the 3D view: **Focus distance** is set so that the focal plane passes through that atom. <kbd>Esc</kbd> or a second click on the button cancels; a click on empty space ends the mode without a change.

While either slider is dragged, and for a moment afterwards, **focus peaking** marks what will be sharp, as on a camera: the edges of everything inside the sharp band — atoms, bonds, polyhedra, cell lines — are drawn cyan in the raster preview. The band becomes thinner as the aperture opens. The cyan edges are a guide only; the traced image never contains them.

<img src="focus_peaking.png" alt="Focus peaking in C₃N₄ with DoF aperture 0.05 Å and the focus picked on an N atom in the middle of the cell: the atoms, bonds and cell lines at about that depth have thin cyan edges, the nearest and farthest atoms have none" width="540">

## Render Style

For the raster pipelines, **Render Style** picks the material model used for every atom/bond/polyhedron:

- **Metallic** (default) — CrysViz's standard shiny look.
- **Matte** — a flatter, non-reflective look.
- **Cel shading** — flat toon-style shading with a drawn outline around shapes. It adds an **Outline Mode** and an **Outline Color**:
  - **Screen space** draws the outlines over the finished frame. Its **Outline** slider sets their width (quadratic; the default, 0.0125 Å, sits at the middle of the slider and the top end is 0.05 Å). **Outline arrows** (on by default) outlines force, spin and phonon arrows too; switched off, thin arrows coloured by a colour map stay bare. Either way, an arrow hides the outlines behind it.
  - **3D hull** draws the outlines as shells around the shapes, with separate **Outline** and **Polyhedra Outline** width sliders. Transparent objects get no outline (the window says *Note: transparent objects do not get outlines*), and arrows get no outline at all in this mode; **Outline arrows** belongs to Screen space.
  - **Outline Color** applies to both modes — **Auto (contrast)**, **Black**, **White**, or **Custom** with a colour swatch.

The tracers use their own material system instead, so Render Style only applies while a raster pipeline is active.

<img src="rendering_cel_ground.png" alt="The Rendering section with Render Style set to Cel shading: Outline Mode Screen space, the Outline arrows switch, the Outline slider and Outline Color Auto (contrast); below them Ground plane switched on, with Ground position Below (−y), Ground pattern, two Ground colors, Ground distance, Ground size and Tile size" width="362">

## Atom detail

**Atom detail** (raster pipelines only) chooses how atoms are drawn:

- **Spheres** — every atom is a tessellated sphere, the classic look.
- **Imposters** — every atom is one flat square on which the sphere is computed per pixel: exact at every zoom with a fraction of the geometry work, so structures of tens of thousands of atoms stay interactive. Atoms that are large on screen are still drawn as real spheres.
- **Auto (imposters for large structures)** (default) — spheres for small structures, imposters from about 20 000 drawn atoms.

Small, distant imposter atoms get no cel-shading **3D hull** outline and no disorder wedges.

## Ground plane

Independent of the pipeline, **Ground plane** draws a floor beside the structure. **Ground position** chooses its side:

- **Below (−y)** (the default) — under the structure along −y.
- **Below the view** — always under the picture, whatever the rotation; the light follows the view too, so the shadows always fall the same way.
- **Behind the view** — a backdrop facing the camera, for example for a view straight down an axis.
- **Above (+y)**, **Side −x**, **Side +x**, **Side −z**, **Side +z** — a fixed side of the scene.
- **Under a (bc plane)**, **Over a (bc plane)**, **Under b (ca plane)**, **Over b (ca plane)**, **Under c (ab plane)**, **Over c (ab plane)** — a side of the crystal, parallel to the plane of the other two lattice vectors.

Then pick a **Ground pattern** (Solid, Checkerboard, Grid), two **Ground colors** (defaulting to the background), the **Ground distance** between the structure and the floor, its **Ground size**, and the **Tile size** of the pattern. Under the tracers the floor also catches shadows and, with **Ground reflect**, reflections. Share links and `.crysviz` sessions keep the ground position.

## Reset

**Reset rendering settings** at the bottom of the rendering controls restores every rendering control — pipeline, style, tracer and ground-plane settings — to its default.

## How to use it

1. Open the **Visual** window (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) and find the **Rendering** section.
2. Pick a pipeline from **Rendering pipeline** — Depth peeling is the safe default; confirm the warning when switching into Ray or Path tracing.
3. Adjust the pipeline-specific controls that appear (Peel layers, or the tracers' RT resolution and lighting sliders). For depth of field under a tracer, open **DoF aperture** a little and click **Pick**, then an atom, to focus on it.
4. Without a tracer, pick a **Render Style** for the raster look; switch on **Ground plane** for a floor and choose its **Ground position**.
