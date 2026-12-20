# Beyond Jurisdiction · Stage 1

Run from the repository root. The builder reads the checked V310 alpha and writes a separate offline HTML file and a deterministic ZIP with a short launch guide. It only needs Python 3. The checks use Node.js, Playwright and Chromium. Set `CHROMIUM_PATH` if the Chromium executable is elsewhere than `/usr/bin/chromium`.

```sh
python3 tools/level9_v311/build.py
python3 tools/level9_v311/tests/package.py
node tools/level9_v311/tests/boundaries.cjs
OUT=/tmp/f9 CHECK=1 node tools/level9_v311/tests/browser.cjs
OUT=/tmp/f9 EARLIER=1 node tools/level9_v311/tests/browser.cjs
OUT=/tmp/f9 node tools/level9_v311/tests/browser.cjs
node tools/level9_v311/tests/smoke.cjs
```

- `layout.js` defines disjoint deck footprints and the only allowable connections. Higher surfaces share edges with ramps. There are no stacked traversable floors.
- `shell.js` builds the floors, ceilings, walls, rails, signage and door jambs. Adjacent vault cells share open air above their decks.
- `horizon.js` and `landmarks.js` draw the skyline, exterior structures and major room features.
- `runtime.js` integrates the level with campaign entry, practice, collision, light mapping, batch rendering, interaction, route display, fall and retry.
- `preview.css` fits nine choices on the floor selector. V310 remains the separate patrol release.

Browser checks serve the local bytes at an intercepted test URL and block external requests. The route harness adds a temporary evaluation hook in memory and drives the game with fixed ticks. It walks using game input flags, including the deliberate fall, and supplies a post-boss state to exercise the Floor 8 handoff. The visual run positions the camera directly. The smoke check reads the shipping HTML without injecting test hooks or changing the frame loop.

[Stage report and screenshots](../../V14_6B_311_REPORT.md)
