# V302 — Administration and Joins

Build from retained V301:

```sh
python tools/level8_v302/build.py
```

`build.py` applies one-count replacements for the monument origin, structural span/roof metadata and the Level8 build hooks. `walls.js` canonicalizes near-identical room coordinates, unifies selected court/gallery ceilings, cuts overlapping structural spans while preserving their solid union, and adds gallery end framing. Room normalization runs before shared metadata is copied and is idempotent on rebuild. `office.js` builds native static cabinets, desks/chairs, paperwork and counters at authored world coordinates; placement checks protect existing solids, floor, doors, controls, actors and pickups. The monument's existing meshes and collision cover move with its corrected origin.

All additions use existing native textures/meshes/collision/batching/lightmaps. Cabinet section labels are cached/shared. There are no new external assets, ongoing update loops, controls, objectives or audio. Existing boss, timed containment and progression code are preserved.

```sh
python tools/level8_v302/tests/source_check.py
node tools/level8_v302/tests/run.cjs audit
node tools/level8_v302/tests/run.cjs checks
node tools/level8_v302/tests/run.cjs mechanics
MP_SHOOT_TEST_OUTPUT=docs/level8-v302 node tools/level8_v302/tests/run.cjs live
node tools/level8_v302/tests/run.cjs visuals
node tools/level8_v302/tests/run.cjs profile
node tools/level8_v302/tests/run.cjs offline
```

Playwright and Chromium are required (`CHROMIUM_PATH` can override `/usr/bin/chromium`). Browser tests need a permitted loopback listener. They use software WebGL and do not fetch remote game assets. Test-only eval hooks are injected in memory; `offline` tests the exact shipping bytes without instrumentation, blocking outbound requests. Direct Windows/Edge `file://` launch and hardware performance remain human checks.

`audit` records before/after wall spans. `checks` covers native structural occupancy, exterior roof joins, statue grounding, furniture/cell/door collision, shared metadata, checkpoints and earlier-floor startup. `mechanics` is the existing boss regression suite. `live` follows both wings and all required interactions through native AI/combat, lockdown, boss and lift with ordinary supplies. `visuals` records native room views and furniture placement/omission data. `profile` compares the same court view with retained V301; timings are diagnostic only. Evidence is in `docs/level8-v302` and the [report](../../V14_6B_302_REPORT.md).
