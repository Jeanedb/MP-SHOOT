# Floor 8 · Final Inspection

Use Python 3, Node, Playwright and Chromium. Run from the repository root. The builder checks the V306 input digest, edits the Floor 8 code, adds floor-specific styling and embeds `polish.js` in the existing closure. The resulting HTML has no external runtime dependencies.

```sh
python3 tools/level8_v307/build.py
python3 tools/level8_v307/tests/source_check.py
MP_SHOOT_TEST_OUTPUT=/tmp/f8-review python3 tools/level8_v307/tests/run.py
```

The source check compares the embedded assets and preserved game sections with V306, syntax-checks the scripts and verifies a byte-identical rebuild. Set `CHROMIUM_PATH` if Chromium is installed elsewhere than `/usr/bin/chromium`.

The runner accepts one or more names to narrow a run. It imports the retained V306 tests into a temporary directory, points the harness at V307 and updates the approach to the warrant screen. The render comparison uses V306. The court comparison keeps the original V305 reference. Each check has a separate output directory.

| Name | Coverage |
| --- | --- |
| polish | Floor 7 handoff with a partial loadout, pressure-first route, checkpoint reload, both secrets, console interaction, point of no return and countdowns |
| tour | Floor plan and 36 camera positions with actors suppressed |
| checks, access, court | Walls, seams, floor heights, door hardware, pickups, IDs and the rostrum |
| live, hard | Automated warrant-first combat routes with native movement, weapons and chute completion |
| mechanics, ending | Sergeant Major attacks, damage, death, retry and the locked elevator and chute |
| profile | Draw calls and vertex counts for the same court camera |
| offline | Exact shipping HTML, menu, pointer lock and movement with requests blocked |

Browser checks use an in-memory HTTPS origin with every unmatched request blocked. The harness injects a test interface into its in-memory copy except for the offline check. The separate command below tests direct file opening on systems where browser policy permits it.

```sh
MP_SHOOT_TEST_OUTPUT=/tmp/f8-review/local node tools/level8_v307/tests/local.cjs
```
