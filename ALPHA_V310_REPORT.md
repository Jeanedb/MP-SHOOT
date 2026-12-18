# Alpha V310 · All-weapons option

[Download V310 ZIP](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_ALPHA_V310.zip) · [Standalone HTML](MP_SHOOT_V14_6B_310_ALPHA_LOADOUT.html) · [Builder and checks](tools/alpha_v310/README.md)

Start with All Weapons is available beside New Campaign, in the new-campaign confirmation and on Choose a Floor. It is off by default for a fresh browser and remembers the tester's preference.

Enabling it supplies all nine weapons, loaded magazines and finite ammunition. The option changes starting equipment. Campaigns continue to save IDs and completion, and carry remaining weapons and ammunition between floors. Changing the menu checkbox does not change an existing campaign's Continue loadout. The campaign choice is retained in backups. Practice keeps its existing separation from the saved campaign.

[Main menu](docs/alpha-v310/main-option.png) · [New campaign](docs/alpha-v310/new-campaign-option.png) · [Choose a Floor](docs/alpha-v310/floor-option.png) · [Practice HUD](docs/alpha-v310/practice-hud.png)

[Loadout and save checks](docs/alpha-v310/loadout.log) cover both option states, the Floor 2 handoff, all eight practice starts, selecting all nine weapons, restarts, finite ammunition and backup import. The [package check](docs/alpha-v310/package.log) verifies that the retained game source and embedded assets match V309, the scripts parse, the ZIP contains the exact HTML and the rebuild is reproducible. The archive contains the updated launch guide and feedback template.

This build retains V309's email button. FormSubmit activation, live delivery and local-file email submission remain unverified here. Download Report works as the fallback. Browser testing uses Chromium on Linux. Windows Edge remains unverified.
