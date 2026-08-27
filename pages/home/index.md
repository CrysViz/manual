<span class="status-pill">Beta Version Manual · Work in progress</span>

# CrysViz Documentation

CrysViz is a light-weight, browser-based crystal structure visualisation and analysis tool. It runs entirely on-device — no backend, no install, no structure data leaving your device — and works on nearly any device or browser, phones and tablets included. Written by **[Florian Trybel](https://github.com/ftrybel)**, **[Abhijith S Parackal](https://github.com/Abhivega)**, **[Oscar Bulancea-Lindvall](https://github.com/oscarlindbul)**, **Henricus R.A. ten Eikleder**, and **[Rickard Armiento](https://github.com/rartino)** from Linköping University, Sweden and one the sofware packages within the [`Anyterial.se`](https://anyterial.se/)  initiative. 

Paste a POSCAR/OUTCAR/CIF snippet, drop a file (ASP/QE input and output, CIFs, cube files and many more), or grab a structure from an OPTIMADE endpoint, and start exploring. This manual explains everything CrysViz can do, chapter by chapter.

<img src="/pages/basics/introduction/Intro_screenshot.png" alt="CrysViz Screenshot" width="800">

## Chapters

<div class="chapter-grid">
  <a class="chapter-card" href="#basics/introduction">
    <span class="chapter-card-num">01</span>
    <span class="chapter-card-title">Basics</span>
    <span class="chapter-card-desc">What can CrsyViz do? The UI, panels, themes, and keyboard shortcuts.</span>
  </a>
  <a class="chapter-card" href="#loading-structures/file-formats">
    <span class="chapter-card-num">02</span>
    <span class="chapter-card-title">Loading, Building &amp; Modifying Structures</span>
    <span class="chapter-card-desc">File formats, online databases, supercells, lattice transforms, and adding atoms.</span>
  </a>
  <a class="chapter-card" href="#visual/camera-navigation">
    <span class="chapter-card-num">03</span>
    <span class="chapter-card-title">Visual</span>
    <span class="chapter-card-desc">Camera controls and rendering quality.</span>
  </a>
  <a class="chapter-card" href="#colors-colormaps/atom-bond-styling">
    <span class="chapter-card-num">04</span>
    <span class="chapter-card-title">Colors &amp; Colormaps</span>
    <span class="chapter-card-desc">Atom/bond styling, custom default colors and radii, and scientific colormaps.</span>
  </a>
  <a class="chapter-card" href="#measurement/distances-angles">
    <span class="chapter-card-num">05</span>
    <span class="chapter-card-title">Viewer Tools</span>
    <span class="chapter-card-desc">Selecting atoms, measuring distances/angles, and hiding or restoring atoms.</span>
  </a>
  <a class="chapter-card" href="#vectors/force-vectors">
    <span class="chapter-card-num">06</span>
    <span class="chapter-card-title">Vectors (Spins/Forces)</span>
    <span class="chapter-card-desc">Force and spin vector visualisation.</span>
  </a>
  <a class="chapter-card" href="#fields/charge-density">
    <span class="chapter-card-num">07</span>
    <span class="chapter-card-title">Fields &amp; Isosurfaces</span>
    <span class="chapter-card-desc">Charge density and ELF viewing.</span>
  </a>
  <a class="chapter-card" href="#planes/cut-planes">
    <span class="chapter-card-num">08</span>
    <span class="chapter-card-title">Crystallographic Planes</span>
    <span class="chapter-card-desc">Cut planes, Miller-index planes, and field cross-sections.</span>
  </a>
  <a class="chapter-card" href="#symmetry/symmetry-refinement">
    <span class="chapter-card-num">09</span>
    <span class="chapter-card-title">Symmetry Analysis</span>
    <span class="chapter-card-desc">Space-group detection, refinement, and Wyckoff mode.</span>
  </a>
  <a class="chapter-card" href="#polyhedra/coordination-polyhedra">
    <span class="chapter-card-num">10</span>
    <span class="chapter-card-title">Polyhedra</span>
    <span class="chapter-card-desc">Automatic coordination polyhedra and cage detection.</span>
  </a>
  <a class="chapter-card" href="#analysis/bond-histograms">
    <span class="chapter-card-num">11</span>
    <span class="chapter-card-title">Analysis</span>
    <span class="chapter-card-desc">Bond/coordination/polyhedra statistics, structure comparison, EOS fitting, and energy landscapes.</span>
  </a>
  <a class="chapter-card" href="#simulations/mlips">
    <span class="chapter-card-num">12</span>
    <span class="chapter-card-title">Simulations</span>
    <span class="chapter-card-desc">Machine-learned potentials, relaxation/MD, the trajectory player, and live streaming.</span>
  </a>
  <a class="chapter-card" href="#backend/backend-modes">
    <span class="chapter-card-num">13</span>
    <span class="chapter-card-title">Backend &amp; Compute</span>
    <span class="chapter-card-desc">Viz/Symmetry/Relax/MD modes and the optional ASE backend.</span>
  </a>
  <a class="chapter-card" href="#sharing-export/export-share">
    <span class="chapter-card-num">14</span>
    <span class="chapter-card-title">Sharing, Export &amp; Storage</span>
    <span class="chapter-card-desc">Exporting results, share links, and what stays on your device.</span>
  </a>
</div>


> **Note:** This documentation and `CrysViz`are under constant development. Screenshots may not show the latest version of GUI element and some described functionalities may change as CrysViz itself evolves.
