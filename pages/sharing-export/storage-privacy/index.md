# Sharing, Export & Storage: Storage & Privacy

CrysViz is a static page that runs entirely on your device. By default, nothing you load or create ever leaves your browser — the only exceptions are features you explicitly opt into, like an OPTIMADE database lookup or an ASE backend connection.

## Local storage options

You choose how much CrysViz remembers between visits, from the storage settings panel:

- **None** — nothing is kept. Every reload starts from default settings, as if it were your first visit.
- **Minimal** (default) — settings and color choices are kept; structures are not.
- **Structure** — settings *and* loaded structures/trajectories are kept in browser storage (typically up to ~50MB, depending on your browser). A reload restores exactly where you left off.

Whatever level you choose, the **Settings** panel has a **Clear local data** button that wipes everything CrysViz has stored in your browser (after a confirmation prompt) — a full reset back to a first-visit state. It also has a separate **Reset UI** button that only resets panel positions/layout, without touching your stored structures or settings.

## Privacy notes

- No cookies, local storage, or similar mechanisms are used for advertising, analytics, profiling, or cross-site tracking.
- If you connect an ASE backend, structure data does leave your device — see [Connecting an ASE Backend](#backend/ase-backend). Server logs may exist for performance/error tracking and are periodically deleted.
- Click the **(i)** info button in the storage panel any time for the current, authoritative statement of what is and isn't stored or sent.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Alt <span class="key-sep">+</span> G</kbd> opens the Settings panel, where **Clear local data** and **Reset UI** live.

<img src="settings_panel.png" alt="The Settings panel — Reset UI and Clear local data live at the bottom" width="400">
