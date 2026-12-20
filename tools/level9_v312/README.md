# Hell on File · Floor 9 exterior art pass

`build.py` verifies the V311 HTML digest, replaces its exterior and applies a small set of scoped substitutions to the Floor 9 renderer, props and version labels. The output is one self-contained HTML game and a reproducible ZIP containing the same game and `START_HERE.txt`. The V311 sources and build stay intact.

- `skyline.js` supplies the ragged horizon silhouettes inside the V311 sky generator.
- `stone.js` generates the material atlas, lit facets, rock sweeps and animated lava streams.
- `bones.js` generates two resolutions of a skull from a signed distance field and builds the jaws, skeletons, cages and chains.
- `inferno.js` places the scenery around the existing deck plan and reuses the original lighting, mesh and rendering paths. Exterior geometry is decorative. The hazard and route definitions still come from V311.

## Rebuild and verify

Run from the repository root with Python 3 and Node.js. Browser tests require Playwright and Chromium. Set `CHROMIUM_PATH` to override `/usr/bin/chromium`.

```sh
python3 tools/level9_v312/build.py
python3 tools/level9_v312/tests/package.py
node tools/level9_v311/tests/boundaries.cjs
node tools/level9_v312/tests/clearance.cjs
OUT=/tmp/f9 CHECK=1 node tools/level9_v312/tests/browser.cjs
OUT=/tmp/f9 EARLIER=1 node tools/level9_v312/tests/browser.cjs
OUT=/tmp/f9 node tools/level9_v312/tests/browser.cjs
node tools/level9_v312/tests/smoke.cjs
```

The clearance check clips exterior mesh triangles against each deck from floor height to 2.35 units up, including ramps. It skips the separately rendered archive interior and prop decorations. The boundary check samples the shared V311 walls and rails. All Chromium tests block external requests. The tests serve local HTML bytes at an intercepted test address. Fixed cameras and movement checks use a temporary test hook in memory. The smoke test runs unchanged production HTML with the normal animation loop. Use PLAY_FILE to point it at an extracted copy.

[Release notes and screenshots](../../V14_6B_312_REPORT.md)
