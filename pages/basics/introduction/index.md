# Basics: Introduction

`CrysViz` is a light weight browser-based crystal structure visualization and analysis tool with on-device rendering developed by **[Florian Trybel](https://github.com/ftrybel)**, **[Abhijith S Parackal](https://github.com/Abhivega)**, **[Oscar Bulancea-Lindvall](https://github.com/oscarlindbul)**, **Henricus R.A ten Eikelder**, and **[Rickard Armiento](https://github.com/rartino)** from Linköping University, Sweden.

**What does browser-based mean?**  `CrysViz` is written in a mixture of `html` and `javaScript`, and calls a range of`Web Assembly Modules (WASM)`; all **running in your browser** like any other website. The actual rendering and all calculations are running **on your device**. This allows `CrysViz` to run on **any device** with a webbrowser, notebooks, tablets, phones, etc., while **no data is send to a backend server or is leavig your device in any other way.** However, this also means that the **performance depends on your device** and the chosen browser.  Firefox and Chrome are currnetly working best. The layout has several auto-setup modes that depend on the device's screen resolution and aspect ratio. In particular, there is a notebook mode, tablet mode and phone mode in order to provide the best possible user experience. Some features might have a slightly different behavior on small screen mobile devices. 

## Key Features
- No backend required; runs entirely in the browser, and no data leaves your device. 

- Runs on nearly every device (in particular smartphons and tablets) and in every browser.

- Visualise Input and output files from VASP, Quantum Espress as well as xyz, CIFs, and many more.

- Visualization of atoms, bonds, and polyhedra. 

- Measure distances and angles.

- Select multiple atoms at once (double-click, Shift-add, or a Shift-drag marquee) and recolour, resize or change opacity for the whole group in one go.

- Use custom bond lengths with the optional ability to display atoms outside the unit cell that are bonded neighbours. 

- Expand the actively rendered fractional coordinate regional on the fly.

- Customizable color schemes can be choosen for atoms based on forces or for bonds based on the bond-lenghts.

- Any individual atom, bond, or polyhedra can be adjusted independently.  

- Forces and spin visualisation directly from calculation output. Dynamic replay for relaxations or MD trajectories

- Load VASP OUTCARs and Quantum Espresso vc-relax output files directly and visualise the trajectories.

- Symmetry anlysis and structure refinement (powered by [Moyo](github.com/spglib/moyo) WASM)

- Relxations and molecular dynamics simulations directly on your device with a range of machine learned interatomic potentials (MLIP) with up to several hundred atoms. [NEP-CPU](https://github.com/brucefan1983/NEP_CPU) compiled to a custom WASM and [UPET](https://github.com/lab-cosmo/upet)  or any other [GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) compatibel potential via a [mlip.cpp](https://github.com/peterspackman/mlip.cpp) compiled to WASM. 

  > **IMPORTANT NOTE:** The provided universial pretrained MLIPs are based on state-of-the-art architectures, but need to be efficient enough to run at reasonable speed in a browser. Therefore, smaller models are selected. While these selected models allow for very quick initial evaluations and exploratory calculations and in general show great performance in wide ranges of chemistries, there is **no guarantee that these models in general reproduce DFT results**. This is in particular important for complex chemistries or high-pressure structures! Use the potentials with care and check the details and cited publications in section [MLIPs](#Simulations/MLIPs)  and [Relaxation and MD](#simulations/relaxation-md).  

- Possibility to activate a calculation backend. This allows structural relaxations with any ASE compatible calculater, e.g., MACE, UPET, VASP, QE; trajectory is added and can be played using the trajectory player.

- Bond length and coordiantion numbers histogram.

- Analyse polyhedra linking, edge count and inspect polyhedra angle and bond distortion.

- Fit Equation of States using scipy via [Pyodide](https://pyodide.org) (currently only 3rd order Birch–Murnaghan)

- Visualise symmetry-restrictied energy landscapes (*c.f.* https://arxiv.org/abs/2602.02237)

- Share your exact view — structure, colours, camera and measurements — as a single self-contained link or QR core that opens in any browser, no upload or account needed. Password protection can be added to the link.

- Almost all features can be driven from the keyboard via [Keyboard Shortcuts](#basics/keyboard-shortcuts). <kbd>Shift <span class="key-sep">+</span> H</kbd> brings up the full, customizable list.

> **Note:**  Loading large trajectories, running MDs with macheine learning interatomic potentials and activating ray-tracing or path-tracing creates a high computational load. Depending on the device `CrysViz` might freeze for a couple of seconds on exection of some features. `CrysViz` is under active development and therefore getting step by step more performant, but some advanced features will always require a sufficiently strong processor and RAM. 







