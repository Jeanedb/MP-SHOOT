# The Chain of Command · Floor 10

Build from the repository root with Python 3 and the V317 HTML. Use Node, Playwright and Chromium with WebGL for the browser checks. Set CHROMIUM_PATH if your browser is outside /usr/bin/chromium.

```sh
python3 tools/level10_v318/build.py
python3 tools/level10_v318/tests/package.py
export OUT=/tmp/mp-shoot-v318
unzip -oq dist/MP_SHOOT_V318_THE_CHAIN_OF_COMMAND.zip -d "$OUT"
PLAY_FILE="$OUT/MP_SHOOT_V318_THE_CHAIN_OF_COMMAND/PLAY_MP_SHOOT.html" node tools/level10_v318/tests/smoke.cjs
ALL=1 EDGES=1 node tools/level10_v318/tests/test.cjs
SAVES=1 node tools/level10_v318/tests/test.cjs
LIVE=1 node tools/level10_v318/tests/test.cjs
VIEWS=menu,entry,central,rotunda,ash,admin,seal,prison,ops,map,office,co1,co2,co3 node tools/level10_v318/tests/test.cjs
```

## Sources

- `build.py` checks the input SHA-256, applies the menu and engine changes, and bundles the three source files into the standalone game. Use `--quick` to skip the ZIP.
- `world.js` defines the room footprints and links, builds the three islands and creates the office walls that descend during the fight. The map, player, shots and AI use the same deck coordinates.
- `campaign.js` sets the roster, supplies, transfer doors, objectives, checkpoints and debrief. The three low bits of the duty mask represent Administration, Discipline and Operations. A value of 7 releases the gate.
- `commander.js` handles pose artwork, targeting, the phase thresholds, warnings, damage and jumping. The Commander uses the existing enemy list. Her attack cycle replaces ordinary soldier AI.
- `tests/package.py` compares embedded media against V317, checks the scripts, unpacks both files in memory and compares a second build.
- `tests/smoke.cjs` runs the unmodified game in a real browser loop. Playwright fulfils the page request from disk and rejects external requests.
- `tests/test.cjs` instruments an in-memory copy, steps at 20 ms, and uses the game's movement and interaction functions. The route test uses protection, scripted squad clears and aimed impacts to isolate progression. EDGES adds a lava death and replay. SAVES seeds a Floor 8 save and a cleared Last Parade to test the handoff and persistence. LIVE isolates an automatically aimed C8 fight with normal damage, magazine limits, reloads, spread and movement. VIEWS uses staged camera positions for inspection.
