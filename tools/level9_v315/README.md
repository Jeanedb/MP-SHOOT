# In Perpetuity · Floor 9

Keep the V314 standalone game at the repository root and run the following commands there. Building uses Python 3 and its standard library. Browser checks use Node, Playwright and Chromium with software WebGL.

```sh
python3 tools/level9_v315/build.py
python3 tools/level9_v315/tests/package.py
node tools/level9_v315/tests/boundaries.cjs
node tools/level9_v315/tests/clearance.cjs
OUT=../mp-shoot-v315 CHECK=1 node tools/level9_v315/tests/browser.cjs
OUT=../mp-shoot-v315 EDGES=1 node tools/level9_v315/tests/browser.cjs
OUT=../mp-shoot-v315 EARLIER=1 node tools/level9_v315/tests/browser.cjs
OUT=../mp-shoot-v315 VIEWS=long,back,up,down,ramp,lamp,pit,issued node tools/level9_v315/tests/browser.cjs
node tools/level9_v315/tests/smoke.cjs
```

Set `CHROMIUM_PATH` to override `/usr/bin/chromium`. The browser receives the local game at an intercepted address. Other requests are blocked. The route and camera checks inject an in-memory hook and use a fixed simulation step. `CHECK=1` includes a campaign handoff check that can also run separately with `CAMPAIGN=1`. It supplies the post-boss state on Floor 8. The smoke test runs the original HTML with the normal frame loop. Use `PLAY_FILE` to point it to an extracted copy.

## How it works

- `build.py` checks the V314 digest and applies the source changes to the standalone HTML. It packages that HTML and the launch instructions in a reproducible ZIP.
- `passage.js` builds both versions of Executive Access. The entrance is at x = 102. Without a posting order, eastbound movement past x = 105.25 advances a five-metre sequence of archways. A perspective transform fits the distant arches inside the existing bay. Heading back uses ordinary movement. The route and checkpoint restrictions are separate from the geometry.
- `archives.js` creates one mesh for the distant records, galleries, lamps and vertical cables. The active ramps, rails and Registry remain ordinary level geometry. The observation pane has the same collision and height as the adjacent stone.
- `depth.glsl` shades the repeating gallery, filing towers and glass. Only Floor 9 uses these material numbers. The underside plane on a thin pitched slab is optional and defaults to the old horizontal base on earlier floors.

[Gameplay captures and release notes](../../V14_6B_315_REPORT.md)
