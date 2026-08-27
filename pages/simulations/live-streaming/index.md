# Simulations: Live MD Streaming

Separate from the built-in Relax/MD compute modes, CrysViz has a **Live** backend mode that turns the viewer into a real-time display for a simulation running completely outside CrysViz — for example a long-running MD job driven by your own Python script.

This is not ASE- or NEP-specific: it's a raw, minimal binary protocol over a WebSocket, so any script that speaks it can drive the viewer.

## How it works

- CrysViz connects to `ws://localhost:8765`, where a companion script you run separately is expected to be serving frames.
- The first frame triggers a full rebuild of the 3D scene for the incoming atom count; every frame after that writes straight into the render pipeline without recomputing bonds, so it stays smooth even at a high frame rate. If you only care about watching atoms move, this is intentionally lighter-weight than the normal trajectory pipeline — bond recomputation is skipped while streaming.
- If more frames arrive than the browser can draw, only the newest frame is kept — CrysViz never falls behind by queuing stale frames.
- The Live panel shows a connection status dot, **Connect**/**Disconnect** buttons, and live counters for the current step, atom count, and viewer frame rate.

## How to use it

1. Switch the Backend panel to **Live** mode.
2. Start your companion streaming script separately (outside CrysViz).
3. Click **Connect** in the Live panel.
4. Watch the simulation update in real time; forces are shown if the Forces display is already enabled.

> **Note:** This mode is aimed at users driving their own external simulation loop and streaming it in — it's a lower-level integration point, not a point-and-click feature like Relax/MD. If you just want to run a relaxation or MD trajectory from inside CrysViz, use [Relaxation & Molecular Dynamics](#simulations/relaxation-md) instead.

> **Shortcut:** <kbd>Shift <span class="key-sep">+</span> Space <span class="key-sep">+</span> F</kbd> toggles the Forces display without opening any panel; the Backend panel's Live mode itself has no dedicated shortcut yet.

> **Note:** Live streaming needs an external script pushing frames over a WebSocket, so it cannot be shown in a static screenshot — the incoming trajectory appears in the [Trajectory player](#simulations/trajectory-player) as it arrives.
