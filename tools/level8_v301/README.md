# V301 — Standards and Statuary

Build the offline candidate from retained V300:

```sh
python tools/level8_v301/build.py
```

- `geometry.js`: cached procedural metal/label textures and native mesh helpers.
- `statue.js`: bronze Sergeant Major sculpture, podium, inscription and metal cover inside the former podium footprint. The native point-light path shades four sculpt meshes; the surrounding architecture keeps its room lighting.
- `cells.js`: three brass interiors, fitted linen/cots/cleaning kits and actual barred gate meshes.
- `dressing.js`: 55 mounted horn-speaker props and named future audio anchors, standards cabinet, inspection/performance/office plaques.
- `doors.js`: world-speed interpolation for marked non-containment Floor8 blast doors; barred-gate render/ray adapter. Closed gates still block character movement; rays can pass between individual bars. Native timed containment and boss seal behavior remain.
- `build.py`: auditable small replacements in V300 plus the appended Floor8 helpers. The only earlier-engine edit is one guarded door-interpolation branch for marked Floor8 gates. Other changes replace existing cell/court furniture and install props before native batching/lightmap preparation.

There are no new image/audio dependencies, network calls, controls, objectives or parkour routes. All new art is native procedural geometry/textures inside the single HTML. [IGERALD](../../IGERALD.md) retains deferred work.

Playwright/Chromium test commands (override `CHROMIUM_PATH` if required):

```sh
python tools/level8_v301/tests/source_check.py
node tools/level8_v301/tests/run.cjs checks
node tools/level8_v301/tests/run.cjs mechanics
MP_SHOOT_TEST_OUTPUT=docs/level8-v301 node tools/level8_v301/tests/run.cjs live
node tools/level8_v301/tests/run.cjs visuals
node tools/level8_v301/tests/run.cjs profile
node tools/level8_v301/tests/run.cjs offline
```

Browser checks need a local loopback listener. A sandbox denying it with EPERM requires network permission; these tests do not require remote game assets. Test-only eval hooks are injected in memory and never enter the downloadable HTML. `offline` serves the exact uninstrumented shipping file and blocks outbound requests. Managed Chromium blocks direct file:// navigation; local Windows/Edge launch and hardware performance remain human checks.

`checks` exercises actual door movement/E interaction, hardware alignment, pause, unchanged shutter deadlines, body/bar/ray behavior, walking through all three cell entrances, checkpoint reconstruction, statue metal cover and earlier-floor startup. `mechanics` reuses the V300 boss regression suite against V301. `live` uses normal supplies, native AI, pathfinding/movement, C8 fire/reload, objectives, timed containment and the service lift. `visuals` captures controlled views of the real game. `profile` compares native court render calls/vertices with V300; software timings are diagnostic only. Evidence is written to `docs/level8-v301`.
