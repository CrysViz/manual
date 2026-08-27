# Analysis: Bond & Coordination Histograms

The Bonds panel's **Histograms** section opens two independent chart windows, both built from the same live bonding data and kept up to date automatically as you change bonding cutoffs, switch structures, or step through a trajectory.

## Bond Length Histogram

A histogram of bond lengths across the loaded structure, so you can spot outliers or check how uniform the bonding is at a glance. Updates live as you change bonding cutoffs in the [styling panel](#colors-colormaps/atom-bond-styling).

The window opens as a scrollable list — an **All Pairs** chart plus one collapsible card per element pair (e.g. `Ba–Cu`, `Cu–O`), each labelled with its bond count. Expand a card (or **Expand All**) to draw its histogram; a **Bin width** slider and a length-range slider control the binning, and each pair is colour-coded with a legend. Toggle **Show distances** to overlay the individual bond lengths.

<img src="bond_length_histogram.png" alt="The Bond Length Histogram window: the All Pairs chart expanded, showing colour-coded bars per element pair with a bin-width slider and legend" width="520">

## Coordination Number Histogram

A grouped bar chart, one series per element, showing how many atoms of that element have each observed coordination number (bond count). Since coordination number is a small discrete count rather than a continuous quantity, there's no bin-width control — one bar per distinct value actually present. Click a bar to highlight every atom of that element/coordination-number combination in the 3D view; click again to clear the highlight.

<img src="coordination_histogram.png" alt="The Coordination Number Histogram: a grouped bar chart with one colour-coded series per element" width="520">

## How to use it

1. Open the Structure panel's **Bonds** tab (<kbd>Space <span class="key-sep">+</span> B</kbd>).
2. In its **Histograms** section, click **Open** next to **Bond Length** or **Coordination Number**.
3. Each window opens independently (right dock by default) and keeps refreshing as bonding data changes — closing the Bonds panel itself doesn't close them.
4. Adjust bond cutoffs in the styling panel if you want to include/exclude certain contacts; both histograms update automatically.

<img src="bonds_histograms_panel.png" alt="The Bonds panel: open the bond-length or coordination-number histogram" width="420">
