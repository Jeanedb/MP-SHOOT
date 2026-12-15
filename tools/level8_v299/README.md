# V299 relay threshold correction

Only `MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html` is required to play. The builder uses retained V298 and Python's standard library:

```sh
python tools/level8_v299/build.py
```

It moves S3 into the existing relay boundary, shifts the sixteen-metre ramp and rails to meet its floor, adds facade support and derives full-body crossing from the actual door plane. Existing pickups, enemies, arena and checkpoint schema stay unchanged. Direct edits to the output are overwritten.

Test-only requirements are Node.js, Playwright and Chromium (default `/usr/bin/chromium`, override `CHROMIUM_PATH`). The native movement/combat driver is reused from retained `tools/level8_v298/tests/driver.js`.

```sh
python tools/level8_v299/tests/source.py
node tools/level8_v299/tests/threshold.cjs
node tools/level8_v299/tests/compatibility.cjs
MP_SHOOT_TEST_OUTPUT=docs/level8-v299 node tools/level8_v299/tests/visual.cjs
node tools/level8_v299/tests/offline.cjs
```

Threshold runs isolate geometry, then use actual AI, normal health, C8 shots/reloads, supplies and native movement for both late containment halves on Standard and Hard. They start at the pre-containment checkpoint rather than replaying the unchanged facility. Compatibility creates an actual V298 campaign save and uses V299 Continue. Rendering cameras are staged; instrumentation is inserted only into test pages and never ships. Offline startup serves the exact HTML over loopback while blocking external requests because managed browser policy blocks direct local-file validation.
