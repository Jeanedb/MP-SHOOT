# V305 — Downward Reassignment

Build the standalone HTML from retained V304:

```sh
python tools/level8_v305/build.py
```

- `build.py` checks each replacement, removes the old service-lift props/use/fade, renames the exit room, cuts native floor/ray tiles, and updates victory/debrief text.
- `station.js` builds the polished processing station, native E anchor/pull handle, retaining bolts, split hatch, guardrails and recessed 34m shaft. Lids are native moving solids. The original floor and ray proxies share the opening; the north ID aisle stays clear.
- `ending.js` gates release on victory, opens the hatch over two seconds, waits for deliberate entry, then runs a 4.25-second slide/drop/fade into native completion. Pause freezes motion; ordinary combat/fall processing is suspended during transfer. This adds no general falling or parkour system.
- Checkpoints store only `reassignment305` released/open state. Geometry and mid-descent camera data are not serialized. Ordinary milestones retain native validation; a bounded dead-boss/reserve extension supports victory saves. Retry/Continue rebuild moving hardware and enforce the rear seal. Old saves default to the sealed chute. Victory and manual release save safe stances.

The complete boss/atlas, containment controller, bridges, structural repairs and earlier-floor source remain. No new external assets, recorded voices, movement controls or playable floor are added. Mechanical sounds reuse native procedural hooks.

Tests use Playwright with `/usr/bin/chromium` (override with `CHROMIUM_PATH`). Test HTML is fulfilled in memory at a synthetic HTTPS origin; there is no HTTP listener or external page fetch, and unmatched requests are aborted. Chromium still requires local IPC socket permission.

```sh
python tools/level8_v305/tests/source_check.py
node tools/level8_v305/tests/ending.cjs
node tools/level8_v305/tests/live.cjs
```

`ending` tests native E/W, locks, moving hardware, shaft rays, waiting/withdrawal, pause, health preservation, completion, Retry, serialized validation, real page reload/Continue, frame-rate agreement, restart and earlier-floor isolation. `live` uses normal Standard supplies and native AI through the entire level/boss/chute. Other retained suites (`access`, `checks`, `mechanics`, `structure`, `profile`, `offline`) are available as additional regressions; see the report for checks actually run on V305.

`ending.cjs --workbench` opens a persistent named-test runner. Type a suite name and wait for its result, then `quit` to close it. Only the fixed allowlist can run. Logs go to `docs/level8-v305`. Other than `offline`, browser tests inject a bridge into memory only; it is absent from the downloadable HTML.

[Report and evidence](../../V14_6B_305_REPORT.md).
