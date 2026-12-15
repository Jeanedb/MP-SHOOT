# V298 ceremonial inferno feedback pass

Play the repository-root `MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html`. Only the HTML is required; these tools add no runtime dependency.

Rebuild from the repository root with Python 3:

```sh
python tools/level8_v298/build.py
```

The builder reads retained V297, preserves its branching facility, engine and embedded assets, and assembles this feedback pass. Direct output edits are overwritten.

- `layout.json`: raised ceilings, four court channels, boss moat/island, three bridge surfaces and map labels. Priority surfaces precede their containing rooms.
- `doors.js`: actual Level 7 MP-crest blast art and steel room doors, closed ordinary/public entrances, ceiling infill and full-height hardware. Moving hardware uses two meshes per leaf.
- `arena.js`: hinged bridge geometry, actor clearance, warning/cycle, changing floors/nav and exact rotated ray slabs shared by shots/projectiles/LOS. Permanent north ramp remains open.
- `dressing.js`: exact Level 7 banners, cavern points/structure, visible lava, heavier grate, capped pipe circuits, valves, gauge arrays and finite moving steam.
- `lighting.js`: warm public/industrial light map.
- `batching.js`: existing Floor 8 batching with normalized transformed normals; prevents thin rock surfaces becoming stripes under world-space texture projection.
- `build.py`: repeatable assembly and checkpoint build marker. The only earlier-engine edit extends the existing Level 7 material-finish enable guard to Floor 8; version/title metadata also changes.

Test-only dependencies: Node.js, Playwright and Chromium (default `/usr/bin/chromium`; override `CHROMIUM_PATH`). Set `MP_SHOOT_TEST_OUTPUT` for image output.

```sh
python tools/level8_v298/tests/source.py
node tools/level8_v298/tests/topology.cjs
node tools/level8_v298/tests/qa.cjs
node tools/level8_v298/tests/mechanics.cjs
node tools/level8_v298/tests/save-compat.cjs
node tools/level8_v298/tests/edgecases.cjs
node tools/level8_v298/tests/regression.cjs
node tools/level8_v298/tests/live.cjs
MP_SHOOT_DIFFICULTY=hard node tools/level8_v298/tests/live.cjs
MP_SHOOT_TEST_OUTPUT=docs/level8-v298 node tools/level8_v298/tests/visual.cjs
node tools/level8_v298/tests/offline.cjs
```

Run individually for rendering measurements. Geometry suites clear actors; live runs use normal health, actual AI, C8 firing/bursts/reloads, finite supplies and a known route. `driver.js` reaches closed doors and uses native E; it does not globally unlock them. Hooks exist only in test pages, never in the shipped HTML. Images are staged views of the actual running game, not continuous playthrough recordings. Direct `file://` validation is blocked by managed browser policy, so offline validation serves the exact uninstrumented HTML over loopback with external requests blocked. Windows/Edge hardware performance and human enjoyment remain review tasks.
