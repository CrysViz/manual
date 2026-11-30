<picture>
  <source media="(prefers-color-scheme: dark)" srcset="data/CrysViz_logo_clear_back_beta.png">
  <img src="data/CrysViz_logo_clear_back_black_lettering.png" alt="CrysViz" width="400">
</picture>

# CrysViz Manual (draft)

User guide and reference for CrysViz, a browser-based tool for visualising and analysing crystal
structures. The manual describes CrysViz 0.11.

The manual is published with GitHub Pages. It is a static site with no build step: the pages are
Markdown files, and the browser renders them with marked.

## Layout

| Path | Contents |
|---|---|
| `index.html`, `script.js`, `styles.css` | Site shell: sidebar, search, table of contents, light/dark theme |
| `pages/<chapter>/<page>/index.md` | One folder per page, with its screenshots and videos beside it |
| `pages/home/` | Title page |
| `nav-order.md` | Order and titles of chapters and pages (edit this one) |
| `nav.json` | The sidebar the site loads (generated, don't edit by hand) |
| `samples/` | Small structure files used in the walkthroughs (see `samples/README.md`) |
| `data/` | Logos |
| `scripts/generate_nav.py` | Rebuilds `nav.json` from `nav-order.md` |

