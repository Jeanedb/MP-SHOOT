# V306 — Enclosed Court

Build the standalone HTML from retained V305:

```sh
python3 tools/level8_v306/build.py
```

`build.py` checks every replacement. It aligns `dispatch` with `courtWest` at world z0, rotates/recentres the statue and its native cover, retains one north plaque, removes public-facing brass cell skins, opens the gallery rail at the rostrum join, and adds the supported floor profile. Original room footprints, guards and embedded assets stay intact.

`court.js` closes the Processing/West Service and Reading/Orders shortcuts, partitions the north gallery ramps from circulation, and supplies complete west/east/south court walls with native door apertures. It uses the existing wall-rectangle union to remove overlapping core panels. The north side remains the raised gallery. A projecting 3m-high rostrum shares its floor, foundation, navigation and ray collision, with side rails and a south-facing lectern. The statue faces north toward it.

The boss, six-shutter lockdown, lava, nonlinear objectives and V305 chute ending remain. This pass creates no playable Floor 9 or new movement mechanic.

Tests use Playwright and `/usr/bin/chromium` (override with `CHROMIUM_PATH`). HTML is fulfilled in memory at a synthetic HTTPS origin, with no local HTTP listener and all unmatched requests aborted. Chromium requires permission for local IPC sockets. Except `offline`, tests inject a development bridge in memory only; the shipping HTML contains no bridge.

```sh
python3 tools/level8_v306/tests/source_check.py
node tools/level8_v306/tests/court.cjs
node tools/level8_v306/tests/access.cjs
node tools/level8_v306/tests/checks.cjs
node tools/level8_v306/tests/live.cjs
node tools/level8_v306/tests/ending.cjs
node tools/level8_v306/tests/profile.cjs
node tools/level8_v306/tests/offline.cjs
```

`court` compares all eight supplied camera positions with V305, samples native wall rays, tests actual E/W through the opposed doors, walks onto the rostrum and checks floor-shot collision/checkpoint reconstruction. `access` audits every gate, room and collectible and actually collects all ten IDs. `checks` covers cells, speakers, weighted doors, shell/furniture and earlier-floor isolation. `live` completes the Standard route with native AI, normal supplies, actual boss combat and chute transfer. `ending` covers release, pause, descent and real reload/Continue. `profile` compares the same court view against V305. `offline` runs the exact shipping HTML without instrumentation. The retained `mechanics` suite is available but was not rerun for this structural pass.

`run.cjs` is an optional fixed-allowlist queue worker for these suites. Write `{"jobs":[{"id":"unique-id","suite":"court"}]}` to `/workspace/mp-shoot-v306/jobs.json`; results append to `docs/level8-v306/runs.jsonl`. Write `{"stop":true}` to stop it. It accepts no arbitrary commands and exits after 30 minutes idle.

[Changes, screenshots and validation](../../V14_6B_306_REPORT.md).
