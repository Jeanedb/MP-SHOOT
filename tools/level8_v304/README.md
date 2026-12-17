# V304 — Structural Enclosures

Generate the standalone game from retained V303:

```sh
python tools/level8_v304/build.py
```

- `build.py` applies checked, one-count replacements to the Level8 build hooks and entrance banner pairs. Earlier-floor/shared source and all embedded assets remain intact.
- `enclosures.js` resolves the North Circulation/Barracks overlap, derives private-room and ceiling-transition boundaries, and makes continuous full-height partitions. Native gate/secret/lift openings remain; open connections use framed arches with level or gradually sloping approaches. Jamb edges sit between native navigation grid lines. Public overlooks, lava and arena features remain open.
- `foundations.js` adds ten closed ramp wedges and two platform plinths. Visible bodies meet the existing slab undersides. Marked invisible colliders use the actual sloping top and native step allowance, and ray clipping follows the wedge instead of an oversized floor AABB. These wrappers apply only to Level8 and its build.

The original wall union runs once after new construction, followed by existing pickup reconciliation. There is no new per-frame geometry allocation, external asset, movement control, objective, audio or campaign level.

Run checks with the installed Playwright/Chromium (`CHROMIUM_PATH` overrides `/usr/bin/chromium`):

```sh
python tools/level8_v304/tests/source_check.py
node tools/level8_v304/tests/run.cjs structure
node tools/level8_v304/tests/run.cjs access
node tools/level8_v304/tests/run.cjs checks
node tools/level8_v304/tests/run.cjs mechanics
MP_SHOOT_TEST_OUTPUT=docs/level8-v304 node tools/level8_v304/tests/run.cjs live
node tools/level8_v304/tests/run.cjs visuals
node tools/level8_v304/tests/run.cjs profile
node tools/level8_v304/tests/run.cjs offline
```

Tests require a local loopback listener. `structure` checks native sightlines at the supplied wall positions, corridor roof ownership, clear arch approaches, actual arch crossings near both jambs, watertight meshes, native shots, ramp side-step/blocking, all ramp/toe/landing traversals and checkpoint reconstruction. Its doors/actors are controlled to isolate geometry; `live` independently exercises real gates, normal supplies, AI, both wings, containment, boss and lift.

`access` audits all original gate approaches, connected rooms and collectibles, and actual ID/supply collection. `checks` retains door, cell, structural union, exterior roof, furniture, checkpoint and earlier-floor regressions. `mechanics` retains the boss regression suite. `visuals` compares native views with V303; `profile` compares native draw counts. `offline` launches the exact uninstrumented HTML with outbound traffic blocked. All other suites inject their bridge in memory; it is absent from the downloaded game.

See the [report](../../V14_6B_304_REPORT.md) and [evidence](../../docs/level8-v304). Direct Windows/Edge file launch, hardware performance and human navigation/audio review remain manual.
