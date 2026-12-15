# V300 Sergeant Major runtime

Build the portable game from retained V299 plus the original supplied WebP/manifest:

```sh
python tools/level8_v300/build.py
```

`sprites.js` selects manifest rows and eight unmirrored directions, anchored at (160,468). `boss.js` replaces only the Floor 8 boss controller/damage feedback/body trace. `effects.js` reuses native meshes, collision rays and enemy projectiles for waves, tells and expiring pools. `integration.js` scopes Space jumping to the boss arena and wraps native HUD/update/restart paths. Earlier source is preserved except title/version metadata.

The source atlas is embedded once in the generated HTML so downloading that single file remains sufficient. Source WebP/manifest are build inputs; no PNG fallback, individual frame copies or preview art is shipped in the runtime. The old eight-pose boss image is removed. A decode failure emits one diagnostic and uses the existing procedural boss fallback.

Tests use Node, Playwright and Chromium (`/usr/bin/chromium`, override `CHROMIUM_PATH`). No installation is required to play the game. Each browser test serves a test-only in-memory copy over loopback; the eval bridge never enters the generated HTML. `offline.cjs` instead tests the exact uninstrumented shipping bytes and blocks outbound requests. Managed Chromium does not permit direct `file://` navigation, so local Windows/Edge launch remains a human check.

```sh
python tools/level8_v300/tests/source_check.py
node tools/level8_v300/tests/mechanics.cjs
node tools/level8_v300/tests/directions.cjs
node tools/level8_v300/tests/regression.cjs
node tools/level8_v300/tests/boss-live.cjs
MP_SHOOT_TEST_OUTPUT=docs/level8-v300 MP_SHOOT_DIFFICULTY=standard node tools/level8_v300/tests/live.cjs
node tools/level8_v300/tests/visuals.cjs
node tools/level8_v300/tests/offline.cjs
```

Browser tests produce evidence in `docs/level8-v300`; set `MP_SHOOT_TEST_OUTPUT` for an alternate directory where supported. `driver.js` is test-only native pathfinding, movement, C8 trigger/reload and timed Space input. It does not refill supplies, freeze enemies, grant invulnerability or alter damage during the live fight. The full route uses actual doors/objectives/shutters and service-lift completion. Isolated mechanic fixtures intentionally arrange actors/states to test one interaction at a time. The screenshot fixture invokes the real renderer in controlled states; it is not evidence of a human playthrough.

See [report](../../V14_6B_300_REPORT.md), [art issues](../../docs/level8-v300/ASSET_REVIEW.md) and the [invoked original implementation document](../../docs/level8-v300/CODEX_PROMPT.md).
