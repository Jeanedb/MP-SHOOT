# V303 — Authority and Repair

Generate from retained V302:

```sh
python tools/level8_v303/build.py
```

- `build.py`: one-count replacements confined to Level8 construction: local furniture constructors, marked terminal parts, entrance/gate sizes, reinforcement threshold/floor, physical gallery bases, wash counter removal and build hooks.
- `repair.js`: normalized new room metadata, continuous cell backs and exterior skins, correctly facing directory/useful native E response, cached Form08-B texture, supported page sizing and deterministic supply/ID relocation within the original room. A post-retry wrapper reconciles old saved pickup coordinates without changing the checkpoint format.
- `furniture.js`: queued legacy desks rebuilt with actual floor heights; open rack/carton models facing into their rooms; split archive approach; seven relocated lockers; fitted basins and physical boot-inspection station.
- `ceremony.js`: grand vestibule, banners/columns/plaques, honours busts/regulations gallery, casualty policy and aspirin cabinet. All are native static procedural geometry/textures.

Existing boss/atlas, bridges, timed controller, shared physics/rendering and earlier floors remain. There are no new external assets, objectives, movement controls or PA voices. Native directory interaction and existing sounds are reused.

Playwright/Chromium checks (`CHROMIUM_PATH` can override `/usr/bin/chromium`):

```sh
python tools/level8_v303/tests/source_check.py
node tools/level8_v303/tests/run.cjs baseline
node tools/level8_v303/tests/run.cjs access
node tools/level8_v303/tests/run.cjs checks
node tools/level8_v303/tests/run.cjs mechanics
MP_SHOOT_TEST_OUTPUT=docs/level8-v303 node tools/level8_v303/tests/run.cjs live
node tools/level8_v303/tests/run.cjs visuals
node tools/level8_v303/tests/run.cjs profile
node tools/level8_v303/tests/run.cjs offline
```

Tests need an allowed local loopback listener. `baseline` uses retained V302. `access` checks all gate approaches/thresholds, native-grid reachability and collection sightlines, actual walking, actual ID/supply collection, wall/shot collision, directory E and old-checkpoint pickup repair. `checks` retains the structural/door/cell/checkpoint/earlier-floor suite. `mechanics` retains the boss regression suite. `live` uses normal supplies and native AI through the complete level. `visuals` captures the supplied viewpoints. `profile` compares with V302. `offline` serves the exact uninstrumented shipping bytes and blocks outbound requests.

Other browser suites inject an eval bridge in memory only; it is absent from the downloadable file. Direct Windows/Edge file launch and hardware/audio review remain manual. Evidence and screenshots are in `docs/level8-v303`; see the [report](../../V14_6B_303_REPORT.md).
