# Compassionate Leave · Floor 10

Run from the repository root with Python 3 and the released V318 page. Browser checks need Node, Playwright and a WebGL-enabled Chromium. Set CHROMIUM_PATH to override /usr/bin/chromium.

```sh
python3 tools/level10_v319/build.py
python3 tools/level10_v319/tests/package.py
export OUT=../mp-shoot-v319
unzip -oq dist/MP_SHOOT_V319_COMPASSIONATE_LEAVE.zip -d "$OUT"
node tools/level10_v319/tests/check.cjs
VIEWS=gate,march,ash,discipline,hands,desk,map,freed,balcony node tools/level10_v319/tests/check.cjs
PLAY_FILE="$OUT/MP_SHOOT_V319_COMPASSIONATE_LEAVE/PLAY_MP_SHOOT.html" node tools/level10_v318/tests/smoke.cjs
```

- `build.py` verifies the V318 digest, extends the map, and inserts the new sources and event hooks. Each insertion requires one matching site. Use `--quick` for HTML only.
- `inferno.js` uses the existing rock, bone, lava, hand and ember materials. The original walking surfaces still determine drops and collision.
- `leave.js` creates the hearing room, switches the signs, lifts the cages and manages three states in the checkpoint duty record. Zero means pending, one means contested and two means approved. The command gate still checks only the three original seals.
- `tests/check.cjs` runs the optional loop, reward and retry, then verifies the changed reinforcement order, debrief and fresh replay. It steps the simulation in Chromium, using protected movement and scripted eliminations. VIEWS captures staged in-game screenshots.
- `tests/package.py` compares the embedded media with V318, checks both scripts and the ZIP, then verifies an identical rebuild. The V318 smoke test accepts the extracted V319 HTML through PLAY_FILE and runs it with its original frame loop.
