# Holiday alpha V308

This pass packages V307 for external playtesters. The floor and combat implementations are retained. The player interface has a campaign entry, eight independent practice entries, controls, difficulty in Settings, and downloadable feedback reports.

Run these commands from the repository root with Python 3, Node, Playwright and Chromium available.

```sh
python3 tools/alpha_v308/build.py
python3 tools/alpha_v308/tests/package.py
node tools/alpha_v308/tests/ui.cjs
node tools/alpha_v308/tests/offline.cjs
```

The builder requires the exact retained V307 input digest. It adds the early loading and graphics recovery screen before game initialization, appends alpha styles and menu integration inside the game closure, and writes a standalone HTML and a ZIP. The ZIP has a fixed timestamp and contains the exact HTML plus the two tester guides. It contains no development tools or dependencies.

`menus.js` retains the historical mission DOM anchors inside a hidden, inert panel so the existing menu integrations keep working. Players see one entry per floor. Practice creates a separate in-memory campaign and suppresses campaign writes. Fixed equipment prevents a previous campaign loadout from changing a practice run. Backup and restore operate on the real campaign even when accessed from practice. The existing campaign reader validates imported Floor 8 checkpoints.

The UI test checks campaign launch, eight practice starts, campaign preservation and restarts, help, difficulty, keyboard text editing, reports, viewport fit and actual Settings file imports. Its development interface is injected into the in-memory test copy. The offline test runs the exact shipping file without that interface, blocks outbound requests and checks native input, report downloads, unavailable WebGL and denied browser storage. Set `CHROMIUM_PATH` if Chromium is elsewhere than `/usr/bin/chromium`. Chromium requires local IPC access.

The package check verifies the unchanged game source except the graphics startup and menu keyboard adjustments, compares every embedded data asset, syntax-checks both scripts and tests a deterministic rebuild. Browser checks use an in-memory HTTPS origin because this environment's managed browser blocks direct file URLs. Windows Edge, Safari and other hardware configurations have not been verified.

Share `dist/MP_SHOOT_ALPHA_V308.zip`. The stable filename inside it is `PLAY_MP_SHOOT.html`. Players should extract the ZIP and keep that file in the same folder during the test. The game can also be given as the standalone HTML. Feedback and save exports are local downloads. No messages are sent automatically.
