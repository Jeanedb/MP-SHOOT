# V296 Level 8 source and validation

The playable deliverable is the standalone `MP_SHOOT_V14_6B_296_AUTHORITY_RELIEVED.html` at the repository root. Download that file to play; these tools are for development only.

## Rebuild

From the repository root, with Python 3:

```sh
python tools/level8_v296/build.py
```

The builder retains the V295 engine and earlier floors, replaces its final Floor 8 module, embeds the original PNG from `assets/level8/sergeant-major-sheet.png`, and updates the title/version. It requires no third-party Python packages. Keep V295 available as the build input.

- `build.py`: module transformations, existing layout reuse, HUD/map, completion and assembly.
- `runtime.js`: lockdown, boss, hazards and guarded compatibility wrappers.
- `update.js`: local progression, retries, lift, warning and audio clocks.
- `presentation.js`: architectural dressing, pickups, materials, telegraphs and sprite fallback.
- `chief-loader.js`: embedded eight-pose sheet extraction into existing WebGL textures.

The source of truth is this directory plus V295 and the asset. Edit these files and rebuild; editing the output HTML alone will be overwritten by the next build.

## Runtime checks

Tests require Node.js, the `playwright` package and Chromium. These are **test dependencies only**; the game has no new runtime dependency. Set `CHROMIUM_PATH` if Chromium is not `/usr/bin/chromium`. Tests use loopback HTTP, headless software WebGL and a test-only in-memory evaluation hook; the shipping HTML contains no such hook. Managed browser policy here blocks direct `file://` navigation, so the offline test loads the exact uninstrumented HTML over loopback and blocks every external request.

```sh
node tools/level8_v296/tests/qa.cjs
node tools/level8_v296/tests/hazards.cjs
node tools/level8_v296/tests/edgecases.cjs
node tools/level8_v296/tests/live.cjs
MP_SHOOT_DIFFICULTY=hard node tools/level8_v296/tests/live.cjs
MP_SHOOT_DIFFICULTY=recruit node tools/level8_v296/tests/live.cjs
node tools/level8_v296/tests/visual.cjs
```

Run suites individually to keep software rendering measurements meaningful. Screenshots default to the OS temporary directory under `mp-shoot-v296-tests`; override with `MP_SHOOT_TEST_OUTPUT`. Shell examples use POSIX syntax.

`live.cjs` uses normal health, native movement, the actual C8 firing/reload path and live enemy AI. It starts a fresh Floor 8 loadout, follows a planned route and aims accurately. It does not establish first-time human navigation, all-weapon balance or subjective difficulty. Other suites deliberately position actors and manipulate encounter state to isolate collisions, timing boundaries, failure/retry, individual attacks, inventory and save behavior. `visual.cjs` uses staged camera poses, including a staged corrective warning; its captures are representative game renders, not a continuous playthrough recording.

See [the report](../../V14_6B_296_REPORT.md) for evidence, test provenance and remaining human review.
