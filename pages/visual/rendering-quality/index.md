# Visual: Rendering & Display Quality

CrysViz can draw the same scene through several different rendering pipelines. There is always a trade off between visual quality against speed. All rendering happens on your own device's GPU, so the right choice depends on the hardware.

## Rendering pipelines

Pick one from the **Rendering pipeline** dropdown in the Visual panel:

- **Depth peeling** (default, recommended): a raster pipeline that peels transparent layers front-to-back so overlapping atoms, bonds, and fields composite correctly. The **Peel layers** slider controls how many transparent layers deep it looks before giving up — higher is more correct but slower.
- **WBOIT** (weighted blended order-independent transparency): a cheaper approximate-transparency raster pipeline; faster than depth peeling but less exact when many transparent surfaces overlap.
- **Simple**: the simplest raster pipeline, with the least accurate transparency ordering. Enchanced performance for older devices or very large structure visualisation without need for transparency.
- **Ray Tracing**: Tracing of simulated light rays from the camera into the scene, allowing high resolution rendering of reflections, refraction, and shadows. Recomended as a "nicer" final render for export for talks or publications. 
- **Path Tracing**: Full global illumination: light bounces between atoms, producing color bleeding, soft shadows, and true emissive materials. Converges to the most realistic image, but starts noisy and needs many more passes than ray tracing. This options is very computationally demanding and visual appeal of the rendering strongly depends on the exacts setting, in particular the background color. 

> **Note:** If the strucutre is moved, Ray and Path tracing are deactivated and **Depth peeling**  is used during the rotation. When the structure not rotated for about 0.5s Ray and Path tracing are automatically re-activated.

### Ray & path tracing

Because they simulate light transport, the two tracer modes are be significantly slower than the raster pipelines; especially with fields, planes, polyhedra, transparency all enabled at once. The first time one of these  pipelines is activated, `CrysViz` shows a one-time performance warning (with a **Don't show this again** option) explaining the trade-off.

<img src="raytrace_warning.png" alt="The ray/path tracing performance warning modal" width="700">

There are extra controls for these pipelines:

- **RT resolution** — internal render resolution scale, the main quality/speed knob for the tracers.
- **Tiled rendering** — splits each accumulation sample into scissored tiles across frames so the GPU stays responsive while the image converges (on by default).
- **Interactive raster preview** — while you're actively rotating/panning, CrysViz temporarily substitutes a cheap depth-peeled frame instead of tracing, then resumes tracing once you stop (on by default).
- **Match background color** — pins the traced background exactly to your picked background color rather than tone-mapping it along with the scene.
- **Ground reflect** — an analytic mirror-style reflection off the ground plane, tracer-only.

> **Note:** PNG export always renders at maximum settings (full resolution, full sample count) regardless of your on-screen quality settings, so exporting an image can take up to several minutes at the most advanced settings.

## Render Style

For the raster pipelines, **Render Style** picks the material model used for every atom/bond/polyhedron:

- **Metallic** (default): CrysViz's standard shiny look.
- **Matte**: a flatter, non-reflective look.
- **Cel shading**:  flat toon-style shading with a drawn outline around shapes; enables an additional outline-width control.

> **Note:** Ray and path tracing use their own *physically-based material* settings instead (see per-species **Element Materials Map** in the Colors section).

## How to use it

1. Open the **Visual** panel (<kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> I</kbd>) and find the **Rendering** section.
2. Pick a pipeline from **Rendering pipeline** — Depth Peeling is the safe default; confirm the warning if you switch into Ray or Path Tracing.
3. Adjust the pipeline-specific slider that appears (Peel layers, or the tracers' RT resolution/Advanced controls).
4. Pick a **Render Style** for the raster look, if you're not using a tracer.

<img src="rendering_pipeline.png" alt="The Visual panel's Rendering section, with the pipeline and Render Style dropdowns" width="420">
