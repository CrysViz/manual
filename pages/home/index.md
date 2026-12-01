<span class="status-pill">Manual for CrysViz 0.12 </span>

# CrysViz Documentation

CrysViz is a light-weight, browser-based crystal structure visualisation and analysis tool. It runs entirely on-device — no backend, no upload, no install — and works on nearly any device or browser, phones and tablets included. Written by **[Florian Trybel](https://github.com/ftrybel)**, **[Abhijith S Parackal](https://github.com/Abhivega)**, **[Oscar Bulancea-Lindvall](https://github.com/oscarlindbul)**, **[Henricus R.A. ten Eikelder](https://github.com/RicktenE)**, and **[Rickard Armiento](https://github.com/rartino)** from Linköping University, Sweden, and one of the software packages within the [`Anyterial.se`](https://anyterial.se/) initiative.

Paste a POSCAR/OUTCAR/CIF snippet, drop a file, or grab a structure from an OPTIMADE endpoint, and start exploring. New here? Take the five-minute tour in [Getting Started](#basics/getting-started). The rest of this manual explains everything CrysViz can do, chapter by chapter. If CrysViz helps in your research, please consider [citing it](#basics/about-citing).

<img src="summary_figure.png" alt="CrysViz at a glance: vector fields (ELF and charge density), force visualisation, polyhedra visualisation and analysis, variable-cell structural relaxation and MD, spin visualisation, the selection and building-block inspector, phone mode, and light and dark mode" width="1002">

## Chapters

<div class="chapter-grid">
  <a class="chapter-card" href="#basics/introduction">
    <span class="chapter-card-num">01</span>
    <span class="chapter-card-title">Basics</span>
    <span class="chapter-card-desc">What can CrysViz do? A five-minute tour, the windows, adding panels and the functionality search, themes, keyboard shortcuts, troubleshooting, and how to cite CrysViz.</span>
  </a>
  <a class="chapter-card" href="#loading-structures/files-window">
    <span class="chapter-card-num">02</span>
    <span class="chapter-card-title">Loading, Building &amp; Modifying Structures</span>
    <span class="chapter-card-desc">The Files window, file formats, online databases, the command line, Python API and MCP server, supercells, cell boundaries, and building or editing structures.</span>
  </a>
  <a class="chapter-card" href="#visual/camera-navigation">
    <span class="chapter-card-num">03</span>
    <span class="chapter-card-title">Visual</span>
    <span class="chapter-card-desc">Camera controls, rendering pipelines, display settings, focus regions, and crystal planes with field cross-sections.</span>
  </a>
  <a class="chapter-card" href="#colors-colormaps/atom-bond-styling">
    <span class="chapter-card-num">04</span>
    <span class="chapter-card-title">Colours &amp; Colour Maps</span>
    <span class="chapter-card-desc">Atom/bond styling, hydrogen bonds, custom default colours and radii, and scientific colour maps.</span>
  </a>
  <a class="chapter-card" href="#measurement/distances-angles">
    <span class="chapter-card-num">05</span>
    <span class="chapter-card-title">Viewer Tools</span>
    <span class="chapter-card-desc">Measuring distances and angles, selecting and inspecting atoms, errors from CIF files, and hiding or restoring atoms.</span>
  </a>
  <a class="chapter-card" href="#vectors/force-vectors">
    <span class="chapter-card-num">06</span>
    <span class="chapter-card-title">Vectors (Spins/Forces)</span>
    <span class="chapter-card-desc">Force and spin vector visualisation, reference frames, and force histograms.</span>
  </a>
  <a class="chapter-card" href="#fields/charge-density">
    <span class="chapter-card-num">07</span>
    <span class="chapter-card-title">Fields &amp; Isosurfaces</span>
    <span class="chapter-card-desc">Charge density, ELF, wavefunctions from WAVECAR, and derived fields.</span>
  </a>
  <a class="chapter-card" href="#symmetry/symmetry-refinement">
    <span class="chapter-card-num">08</span>
    <span class="chapter-card-title">Symmetry Analysis</span>
    <span class="chapter-card-desc">Space-group detection, symmetrisation, Wyckoff mode, and the asymmetric unit.</span>
  </a>
  <a class="chapter-card" href="#polyhedra/coordination-polyhedra">
    <span class="chapter-card-num">09</span>
    <span class="chapter-card-title">Polyhedra</span>
    <span class="chapter-card-desc">Automatic coordination polyhedra and cage detection, a fast search for large cells, and colouring by distortion or tilt.</span>
  </a>
  <a class="chapter-card" href="#analysis/bond-histograms">
    <span class="chapter-card-num">10</span>
    <span class="chapter-card-title">Analysis</span>
    <span class="chapter-card-desc">Bond, coordination and polyhedra statistics, structure overlay and comparison, lattice analysis, EOS fitting, energy landscapes, and phonons.</span>
  </a>
  <a class="chapter-card" href="#trajectories/trajectory-player">
    <span class="chapter-card-num">11</span>
    <span class="chapter-card-title">Trajectories</span>
    <span class="chapter-card-desc">Playing back relaxations, MD runs and other multi-frame files.</span>
  </a>
  <a class="chapter-card" href="#backend/backend-modes">
    <span class="chapter-card-num">12</span>
    <span class="chapter-card-title">Atomistic &amp; Compute</span>
    <span class="chapter-card-desc">The Atomistic window, relaxations and MD with the NEP and PET-MAD potentials, and the optional ASE backend, which computes with any ASE calculator on a server of one's own.</span>
  </a>
  <a class="chapter-card" href="#sharing-export/export-share">
    <span class="chapter-card-num">13</span>
    <span class="chapter-card-title">Sharing, Export &amp; Storage</span>
    <span class="chapter-card-desc">Exporting structures and images, share links, embedding CrysViz, and what stays on the device.</span>
  </a>
</div>


> **Note:** This documentation and `CrysViz` are under constant development. Screenshots may not show the latest version of a GUI element, and some described functionalities may change as CrysViz itself evolves. This edition describes CrysViz **0.12**.
