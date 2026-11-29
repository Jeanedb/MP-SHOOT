# V14.6B.251 — Integrated Terminal Interface

- Removed the separate status panel above mission monitors.
- Replaced sign-like monitor textures with a single integrated MP/OS display: system bar, navigation tabs, authorization menu, session log, command prompt and E-key action footer.
- Current-objective emphasis, security hold, processing and completion appear inside the display. A blinking block cursor accompanies the ready prompt.
- Access colors remain visible in the interface and monitor lights; ordinary office computers remain distinct.
- Existing mission handlers still control progression. The interface refreshes after handler screen updates, so it does not revert to the old placard textures.
- Cached interface textures include floor, task and state; transfer progress updates in ten-percent steps to limit texture allocations.

Validation: rendered front/side/rear and standby views; verified no separate status panel and distinct cursor frames; tested security hold, readiness, completion and next-objective selection. Access interactions/security requirements across Floors 1–4 and Level 5 sabotage, return route, completion and replay regression passed. All five floors render without browser errors.

Retains V247–V251. Older builds remain in Git history.
