# V297 facility redesign tools

The game is the repository-root `MP_SHOOT_V14_6B_297_DISCIPLINARY_COMPLEX.html`. Only that HTML is required to play. These files are development tools, not new runtime dependencies.

The correction directive and macro plan were committed before construction in e253dff. The data now includes the landing/ramp corrections found during actual movement tests.

## Rebuild

From the repository root, using Python 3 standard library:

```sh
python tools/level8_v297/map.py
python tools/level8_v297/build.py
```

The builder reads retained V296, keeps its engine/earlier floors and reusable late mechanics, replaces the normal Level 8 map/progression, and produces the single HTML. It does not modify V296. The original Sergeant Major artwork is already embedded in that input; no external image request is needed.

- `layout.json`: final world-space rooms, labels, ID positions and macro connections. New facility authoring helpers use scale 0.8 about x108; the late annex keeps its established coordinates.
- `architecture.js`: partitions, functional room entrances, both command gates, terminals and secrets.
- `floor.js`: ground heights, ramps, upper galleries and both lava voids.
- `populate.js`: supplies, IDs, finite guard placement, lamps and late route markings.
- `dressing.js`: court landmark, lived-in north rooms, cistern machinery/rails, command room and procedural cloth.
- `progression.js`: any-order objectives, activation, guidance, checkpoints, campaign continuation and validated Floor 8 save extension.
- `batching.js`: existing static-mesh algorithm with larger chunks for this facility; moving parts/screens stay dynamic.
- `map.py`: SVG map and geometric benchmark JSON. The native game map is also exported by the visual suite.
- `build.py`: reproducible module assembly against V296.

Edit these files, then rebuild. Direct changes to the output HTML are overwritten.

## Verification

Node.js, Playwright and Chromium are test-only dependencies. The development environment already supplied them. Set `CHROMIUM_PATH` if Chromium is not `/usr/bin/chromium`; `MP_SHOOT_TEST_OUTPUT` controls screenshot output (defaults to the OS temporary directory under `mp-shoot-v297-tests`).

```sh
node tools/level8_v297/tests/topology.cjs
node tools/level8_v297/tests/qa.cjs
node tools/level8_v297/tests/regression.cjs
node tools/level8_v297/tests/offline.cjs
node tools/level8_v297/tests/edgecases.cjs
node tools/level8_v297/tests/live.cjs
MP_SHOOT_DIFFICULTY=hard node tools/level8_v297/tests/live.cjs
node tools/level8_v297/tests/visual.cjs
node tools/level8_v297/tests/batching.cjs
```

POSIX shell syntax is shown. Run individually when measuring rendering.

The topology suite uses continuous native movement without jumping, with actors cleared to isolate geometry. QA traverses the reverse objective order, central bridge and alternate ascent, then tests actual E interactions, retry, real browser save/reload, restart, lava, rails, IDs/secrets and earlier-floor startup/render. Regression checks section failure retention, shared damage profiles and exact standalone startup with external requests blocked. Edge cases isolate rigid-leaf deadlines/crushing and boss rays/targeting. Live runs use actual enemy AI, C8 firing/bursts/reloads, normal health and native movement with a known route and accurate aim. They are not human playthroughs or all-weapon balance tests.

Scripts insert a test hook only into the in-memory page used for automation. The shipping HTML has none. Managed browser policy prevents direct `file://` testing here; the offline check serves the exact uninstrumented HTML over loopback with every external request blocked. Windows/Edge local-file startup remains human verification.

Visual screenshots are staged camera poses of the actual running level. They show geometry and composition, not a claimed continuous combat recording. See [the report](../../V14_6B_297_REPORT.md) for results and limitations.
