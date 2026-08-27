# Online Databases

Instead of uploading a file, you can pull a structure straight from an online structure database using [`OPTIMADE`](https://www.optimade.org/), a common API standard used by many materials databases.

- Point `CrysViz` at any  [`OPTIMADE`](https://www.optimade.org/)-compatible endpoint. A list can be found here: [`OPTIMADE Provider`]( https://www.optimade.org/providers-dashboard/)
- Use the built-in shortcut for  [`Alexandria`](https://alexandria.icams.rub.de/) IDs to skip typing a full endpoint URL.

## How to use it

1. Open the structure input panel and switch to the "paste text" tab.

<img src="FileBrowser_Past_Text.png" width="400">

2. Paste an OPTIMADE endpoint URL, or a [`Materials Project`](https://next-gen.materialsproject.org/) / [`Alexandria`](https://alexandria.icams.rub.de/) ID, then click **Load Structure**.

<img src="Past_Text_Window_Annotated.png" alt="CrysViz Panel Structure" width="750">



3. CrysViz fetches the structure and loads it into the viewer — you then have the same options as for a local file.

> **Note:** This is the one place where a request has to leave your device **by design** — it goes to the database provider you choose, not to any `CrysViz` server. At the moment, [`Materials Project`](https://next-gen.materialsproject.org/) is blocking requests from websites, so we can't provide easy access to that database. We are working on a solution!

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> opens the Files panel, where the "paste text" tab lives. 
