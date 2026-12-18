# Alpha V310 · Starting equipment

The Start with All Weapons checkbox appears on the main menu beside New Campaign, on Choose a Floor and in the new-campaign confirmation. The three controls share a remembered preference. The default for a fresh browser is off.

The selected kit includes all nine weapons, loaded magazines and finite reserves within the existing inventory limits. Health and armour retain their normal starting values. Campaign runs use the existing save-enabled path. The historical developer loadout flag is left off for campaigns. Equipment and remaining ammo carry into later floors through the existing handoff. The kit is reapplied when restarting Floor 1 at its entrance. Later floor restarts use their recorded entry equipment, and checkpoints retain their captured inventory.

The campaign choice is saved independently of the menu preference, so changing the checkbox for the next run does not change Continue. A validated optional flag survives campaign backup and import. Practice uses a separate in-memory campaign and leaves the saved campaign intact.

```sh
python3 tools/alpha_v310/build.py
python3 tools/alpha_v310/tests/package.py
node tools/alpha_v310/tests/loadout.cjs
```

The browser test uses Playwright and Chromium with the same synthetic origin and blocked external requests as V308. It checks default and all-weapons campaigns, actual Floor 2 handoff with spent ammunition, Continue, cancellation, all eight practice starts and weapon selections, restarts, finite C8 ammo, turning the option off and save-file import. Set `CHROMIUM_PATH` if Chromium is elsewhere than `/usr/bin/chromium`. The package check verifies source and asset preservation, script syntax, ZIP contents and deterministic rebuilding.

V309's email integration is retained. Its activation and live email delivery remain unverified from this workspace. Download Report remains available offline.
