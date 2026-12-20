# Unsafe Passage · Floor 9

Build from the repository root with Python 3. The builder checks the V312 HTML digest, changes only the Floor 9 code and version labels, then writes the game and its reproducible ZIP. Keep the V312 file in place.

```sh
python3 tools/level9_v313/build.py
python3 tools/level9_v313/tests/package.py
node tools/level9_v313/tests/boundaries.cjs
node tools/level9_v313/tests/clearance.cjs
OUT=../mp-shoot-v313 EDGES=1 node tools/level9_v313/tests/browser.cjs
OUT=../mp-shoot-v313 CHECK=1 node tools/level9_v313/tests/browser.cjs
OUT=../mp-shoot-v313 node tools/level9_v313/tests/browser.cjs
node tools/level9_v313/tests/smoke.cjs
```

- `spans.js` defines each bridge centreline and the height of every board. Movement, weapon rays and rendering use the same piecewise linear surface. Gaps between planks are cosmetic. Posts, droppers and cables stand outboard of the path.
- `traffic.js` handles the distinction between an open edge and a step onto the lower court. It also keeps the map route back from open edges.
- `quarry.js` wraps the facade in rock, adds the observation slit and builds the hands. The rock faces stop at the exterior wall planes. The hand mesh blends between two poses per arm at 15 updates per second. The geometry is decorative.
- `build.py` installs these changes in the existing offline game. The source HTML and all earlier releases stay separate.

The static tests read the shipping HTML. The browser checks require Playwright and Chromium. Use `CHROMIUM_PATH` to override `/usr/bin/chromium`. Chromium receives the local game at an intercepted test address with other requests blocked. The route and camera harness inserts a temporary test hook in memory. The smoke test uses the unmodified file and normal frame loop. Set `PLAY_FILE` to test an extracted HTML copy.

Use `CAMPAIGN=1` for the Floor 8 handoff in isolation. The test supplies the state after the Sergeant Major fight. Use `VIEWS=gallery,planks,service,wall,plaque,cliff,command` for selected fixed views.

[Release notes and screenshots](../../V14_6B_313_REPORT.md)
