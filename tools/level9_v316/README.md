# The Chair · Floor 9

Run these commands from the repository root with the V315 HTML in place. The builder uses standard Python 3. The geometry checks use Node. Browser checks require Playwright, Chromium and WebGL.

```sh
python3 tools/level9_v316/build.py
python3 tools/level9_v316/tests/package.py
node tools/level9_v316/tests/boundaries.cjs
node tools/level9_v316/tests/clearance.cjs
export OUT=../mp-shoot-v316
NO_SHOTS=1 CHECK=1 node tools/level9_v316/tests/browser.cjs
NO_SHOTS=1 EDGES=1 node tools/level9_v316/tests/browser.cjs
EARLIER=1 node tools/level9_v316/tests/browser.cjs
VIEWS=chute,gate,reveal316,viewSouth,waiting,furnace,omens,wire,radio,head,crown node tools/level9_v316/tests/browser.cjs
unzip -oq dist/MP_SHOOT_V316_THE_CHAIR.zip -d "$OUT"
PLAY_FILE="$OUT/MP_SHOOT_V316_THE_CHAIR/PLAY_MP_SHOOT.html" node tools/level9_v316/tests/smoke.cjs
```

Set `CHROMIUM_PATH` if the executable is outside `/usr/bin/chromium`. The route, view and fall tests load a local copy through Playwright, add a test hook in memory and advance the game in fixed steps. The campaign check starts at the end of Floor 8 with the boss already defeated. Use `CAMPAIGN=1` to run that check alone. The smoke test serves the unmodified extracted HTML from memory at a test URL and runs the regular frame loop. External requests are blocked.

## Source guide

- `build.py` checks the V315 digest, extends the Floor 9 plan, updates the map and route search, and builds a standalone HTML file and reproducible ZIP. The two extra routes connect Observation Gallery to Styx Overlook and Risk Analysis to Briefing.
- `chute.js` matches the Floor 8 outlet. The arrival animation adds a downward pitch that unwinds near the landing.
- `foundry.js` supplies local geometry helpers for the gates, throne and room details. `gate.glsl` clips the sliding leaves at their lintels, opens the chute in the roof and shades the throne.
- `gates.js` builds double-sided, proximity-operated doors. The collision body follows the moving leaf. The route search ignores those bodies so the gold line can lead through automatic doors. The posting order still controls Executive Access.
- `chair.js` builds the conference throne. `offices.js` furnishes the four new rooms. `islands.js` builds the rock below each outpost, the roof formations and the surrounding scenery.

[Release notes and screenshots](../../V14_6B_316_REPORT.md)
