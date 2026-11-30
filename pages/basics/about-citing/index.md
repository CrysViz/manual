# Basics: About, Licence & Citing

## About CrysViz

CrysViz is developed at Linköping University, Sweden, by **[Florian Trybel](https://github.com/ftrybel)** (project lead), **[Abhijith S Parackal](https://github.com/Abhivega)**, **[Oscar Bulancea-Lindvall](https://github.com/oscarlindbul)**, **[Henricus R.A. ten Eikelder](https://github.com/RicktenE)** and **[Rickard Armiento](https://github.com/rartino)**, and is one of the software packages of the [Anyterial.se](https://anyterial.se/) initiative. This manual describes **version 0.11**; the running version is shown in the About dialog (click the CrysViz logo), and the changes between versions are listed in the `CHANGELOG.md` of the repository.

- **Web app:** [crysviz.org](https://crysviz.org)
- **Source code and releases:** [github.com/CrysViz/crysviz](https://github.com/CrysViz/crysviz)

## How to cite CrysViz

If CrysViz contributed to published work, please cite it. This helps us keep developing it.

> **Note:** A paper describing CrysViz is in preparation, and the releases are being archived on Zenodo to give each version a DOI. The entries below will be completed once both are available; until then, please cite the software with its version and URL.

### The paper

> F. Trybel, A. S. Parackal, O. Bulancea-Lindvall, H. R. A. ten Eikelder, and R. Armiento, *[Title to be announced]*, [Journal] **[Volume]**, [Pages] ([Year]). DOI: [paper DOI — to be added]

```bibtex
@article{crysviz_paper,
  author  = {Trybel, Florian and Parackal, Abhijith S. and Bulancea-Lindvall, Oscar and
             ten Eikelder, Henricus R. A. and Armiento, Rickard},
  title   = {[Title to be announced]},
  journal = {[Journal]},
  volume  = {[Volume]},
  pages   = {[Pages]},
  year    = {[Year]},
  doi     = {[paper DOI]}
}
```

### The software

> F. Trybel, A. S. Parackal, O. Bulancea-Lindvall, H. R. A. ten Eikelder, and R. Armiento, *CrysViz — Crystal Structure Visualisation & Analysis*, version [0.11] (2026). https://crysviz.org, DOI: [Zenodo DOI — to be added]

```bibtex
@software{crysviz_software,
  author  = {Trybel, Florian and Parackal, Abhijith S. and Bulancea-Lindvall, Oscar and
             ten Eikelder, Henricus R. A. and Armiento, Rickard},
  title   = {CrysViz -- Crystal Structure Visualisation \& Analysis},
  version = {[0.11]},
  year    = {2026},
  url     = {https://crysviz.org},
  doi     = {[Zenodo DOI]}
}
```

Please give the version used. If the work relies on a specific component — the NEP89 or PET-MAD potentials, the Moyo symmetry library, or the scientific colour maps — please cite those as well (see the credits below).

## Licence

CrysViz is free software: it can be redistributed and/or modified under the terms of the **GNU Affero General Public License v3.0 (AGPL-3.0)** as published by the Free Software Foundation, either version 3 of the License, or (at the licensee's option) any later version. It is distributed in the hope that it will be useful, but **without any warranty**; without even the implied warranty of merchantability or fitness for a particular purpose. See the `LICENSE` file in the repository for the full text.

CrysViz is a scientific tool. While we aim for correctness, results may be incomplete or inaccurate; please verify results independently before relying on them.

## Credits and third-party components

CrysViz builds on the work of others:

| Component | Used for | Licence |
| --- | --- | --- |
| [three.js](https://threejs.org/) | WebGL rendering | MIT |
| [three-wboit](https://github.com/stevinz/three-wboit), [three-depthpeeling-demo](https://github.com/gkjohnson/three-depthpeeling-demo) | Transparency pipelines | MIT |
| [THREE.js-RayTracing-Renderer](https://github.com/erichlof/THREE.js-RayTracing-Renderer), [THREE.js-PathTracing-Renderer](https://github.com/erichlof/THREE.js-PathTracing-Renderer) | Ray and path tracing | CC0 1.0 |
| [Moyo](https://github.com/spglib/moyo) | Symmetry analysis | MIT or Apache-2.0 |
| [httk data-generators](https://github.com/httk/data-generators) | Space-group settings, Wyckoff positions, asymmetric units | CC-BY-4.0 |
| [NEP_CPU](https://github.com/brucefan1983/NEP_CPU) and the NEP89 weights from [GPUMD](https://github.com/brucefan1983/GPUMD) | In-browser NEP potential | GPL-3.0 |
| [mlip.cpp](https://github.com/peterspackman/mlip.cpp) and the PET-MAD weights from [Hugging Face](https://huggingface.co/peterspackman/mlip-gguf) | In-browser PET-MAD potential | BSD-3-Clause |
| [QR Code generator](https://github.com/nayuki/QR-Code-generator) | QR codes in the Share dialog | MIT |
| [Plotly.js](https://plotly.com/javascript/) (downloaded on first use) | Histograms and analysis plots | MIT |
| [Pyodide](https://pyodide.org/) with [SciPy](https://scipy.org/) (downloaded on first use) | EOS fitting | MPL-2.0 / BSD-3-Clause |
| [Scientific colour maps](https://doi.org/10.5281/zenodo.1243862) by Fabio Crameri | Batlow, Hawaii and Managua colour maps | — |

Structures can be fetched from [OPTIMADE](https://www.optimade.org/)-compatible providers including Alexandria. The `NOTICE` and `README.md` files of the repository hold the full attribution details.

## Feedback and bug reports

CrysViz is under active development. Please report bugs and ideas as issues on [GitHub](https://github.com/CrysViz/crysviz), or contact Abhijith Parackal (abhijith.s.parackal@liu.se) or Florian Trybel (florian.trybel@liu.se). When reporting a problem, include the browser and device and, if possible, the file that causes it.

## Related tools

For a desktop application with more features, have a look at [VESTA](https://jp-minerals.org/vesta/en/); for Jupyter notebooks, [Matterviz](https://matterviz.janosh.dev/); for a JavaScript viewer to embed in a web page, [JSmol](https://jmol.sourceforge.net) — or CrysViz's own [widget mode](#sharing-export/widget-mode).
