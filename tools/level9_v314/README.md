# Field Office · Floor 9

Run these commands from the repository root. Keep the V313 game in place as the base for the offline build.

```sh
python3 tools/level9_v314/build.py
python3 tools/level9_v314/tests/package.py
node tools/level9_v314/tests/boundaries.cjs
node tools/level9_v314/tests/clearance.cjs
OUT=../mp-shoot-v314 EDGES=1 node tools/level9_v314/tests/browser.cjs
OUT=../mp-shoot-v314 CHECK=1 node tools/level9_v314/tests/browser.cjs
OUT=../mp-shoot-v314 VIEWS=turn,inbox,gallery,wall,command,narrows node tools/level9_v314/tests/browser.cjs
node tools/level9_v314/tests/smoke.cjs
```

The browser checks use Playwright and Chromium. Override the default `/usr/bin/chromium` with `CHROMIUM_PATH`. The browser receives the local HTML at an intercepted address. Other requests are blocked. The camera and route checks use an in-memory test hook and a fixed simulation step. The smoke test runs the original HTML with normal frame timing and keyboard controls. Set `PLAY_FILE` to the path of an extracted copy to test the release.

Use `CAMPAIGN=1` to check the transfer chute separately. The campaign check starts from a simulated post-boss state on Floor 8. Use `EARLIER=1` for launch checks on Floors 1–8.

## Editing the level

- `build.py` checks the base game digest, installs the new geometry, integrates the map, lighting and checkpoints, and writes the single-file game and deterministic ZIP.
- `passage.js` defines the trail edges and builds the two chasms. The opening shares its half-metre cross sections with the map and movement checks. The second crossing uses the existing straight corridor axis.
- `rock.js` builds the tileable rock texture and irregular stone surfaces. The existing wall solids remain behind the stone. `basalt.glsl` handles the new materials in the shared fragment shader. Only Floor 9 assigns them.
- `hands.js` generates the hands in local coordinates. The existing reach animation blends from the authored pose towards a closed grip. The hands are scenery.
- `office.js` builds the field office and other office props, with task lighting and ground contact shadows.

[Build notes and gameplay captures](../../V14_6B_314_REPORT.md)
