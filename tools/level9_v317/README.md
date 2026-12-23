# Proof of Life · Floor 9

Build from the repository root with Python 3 and the released V316 HTML. The test scripts use Node, Playwright and Chromium with WebGL. Set `CHROMIUM_PATH` if Chromium is outside `/usr/bin/chromium`.

```sh
python3 tools/level9_v317/build.py
python3 tools/level9_v317/tests/package.py
node tools/level9_v317/tests/boundaries.cjs
node tools/level9_v317/tests/clearance.cjs
export OUT=../mp-shoot-v317
NO_SHOTS=1 node tools/level9_v317/tests/play.cjs
NO_SHOTS=1 node tools/level9_v317/tests/browser.cjs
NO_SHOTS=1 EDGES=1 node tools/level9_v317/tests/browser.cjs
EARLIER=1 node tools/level9_v317/tests/browser.cjs
VIEWS=appeal,burn,causeway,hq,radio,map,registry,square,guard,summon node tools/level9_v317/tests/browser.cjs
unzip -oq dist/MP_SHOOT_V317_PROOF_OF_LIFE.zip -d "$OUT"
PLAY_FILE="$OUT/MP_SHOOT_V317_PROOF_OF_LIFE/PLAY_MP_SHOOT.html" node tools/level9_v317/tests/smoke.cjs
```

## Source

- `build.py` verifies V316, inserts the Floor 9 changes, enables the engine's elevation-aware tracer here, adds the Threshold gate and builds the standalone game and ZIP. Use `--quick` to skip packaging.
- `detail.js` places the garrison and equipment, constrains pursuit to local areas, checks the edges of exposed decks and handles the Last Parade waves. Positions in the authored lists use world X and Z. The active deck supplies height.
- `orders.js` handles interaction, signs, map targets, checkpoint snapshots and retries. The posting order controls the corridor. The Last Parade state controls the exit gate. Only the parade detail must be eliminated.

## Test scope

The route and combat scripts insert a test hook into an in-memory page and advance the simulation in 20 ms steps. The route test uses a protective effect and scripted enemy removal to isolate traversal and progression. The campaign segment starts with the Floor 8 boss already defeated. `CAMPAIGN=1` runs only the handoff check and `ROUTE_ONLY=1` skips it. The separate combat test exercises C8 fire, return damage, denied interactions, reversed objective order, death, retry and the furnace route. It positions the player for direct sight lines and calls the engine's impact routine against the parade guards.

The smoke test serves the extracted production HTML unchanged from memory, blocks external requests and uses the normal frame loop. The view script stages camera locations and game states for screenshots.

[Play guide and screenshots](../../V14_6B_317_REPORT.md)
