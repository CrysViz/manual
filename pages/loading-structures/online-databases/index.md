# Loading, Building & Modifying Structures: Online Databases

Instead of uploading a file, it is possible to pull a structure straight from an online structure database using [`OPTIMADE`](https://www.optimade.org/), a common API standard used by many materials databases.

- Point `CrysViz` at any [`OPTIMADE`](https://www.optimade.org/)-compatible endpoint. A list of providers can be found on the [`OPTIMADE providers dashboard`](https://www.optimade.org/providers-dashboard/).
- Use the built-in shortcut for [`Alexandria`](https://alexandria.icams.rub.de/) IDs (`agm…`) to skip typing a full endpoint URL.

## What the text box accepts

The **Paste Text** box in the [Files window](#loading-structures/files-window) understands three kinds of input:

- **An OPTIMADE structures URL** — any `http(s)` URL whose path contains `/v1/structures`, either a single-structure URL or a filtered query; the first returned entry is loaded.
- **An Alexandria ID** such as `agm002153` (`agm2153`, `agm-2153` and `agm_2153` are normalised too). CrysViz tries the PBE endpoint first and falls back to PBEsol.
- **The contents of a structure file** (POSCAR, CIF, …), which loads under the name `pasted`.

A fetched structure is converted to a POSCAR named after its ID and appears in the Files window like a local file.

## How to use it

1. Open the Files window and click **Paste Text**.

<img src="FileBrowser_Past_Text.png" alt="The Files window with the Paste Text button outlined and the note: Click Paste Text to open the text box" width="400">

2. Paste an OPTIMADE structure URL or an Alexandria ID, then click **Load Structure**.

<img src="Past_Text_Window_Annotated.png" alt="The Paste Text dialog" width="750">

3. CrysViz fetches the structure and loads it into the viewer, where it offers the same options as a local file.

> **Note:** This is one of the few places where a request has to leave the device **by design** (all of them are listed in [Storage & Privacy](#sharing-export/storage-privacy)) — it goes to the chosen database provider, not to any `CrysViz` server. Some providers block requests coming from web pages; in that case CrysViz shows a **Structure could not be loaded** dialog explaining that the provider's CORS policy blocks browser access — download the structure from the provider and use **Upload** instead. Materials Project IDs are not resolved directly; use an OPTIMADE URL for providers other than Alexandria.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> F</kbd> opens the Files window, where the **Paste Text** button lives.
