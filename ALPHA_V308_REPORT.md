# MP SHOOT · Holiday alpha V308

[Download the alpha ZIP](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_ALPHA_V308.zip) · [Standalone HTML](MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html) · [Builder and tests](tools/alpha_v308/README.md)

This build is intended for a small alpha playtest. It includes eight playable floors of the planned ten-floor campaign. Give testers the ZIP link, have them extract it, then open `PLAY_MP_SHOOT.html`. The offline game needs a desktop browser with WebGL, a mouse and a keyboard. It requires no installation, account or game server.

The package contains the game, a short `START_HERE.txt` guide and a `FEEDBACK.txt` template. The HTML inside the ZIP is identical to the standalone HTML. The ZIP is approximately 40 MB. [File sizes and checksums](docs/alpha-v308/manifest.json) identify the tested build.

![The new floor menu](docs/alpha-v308/choose-floor.png)

The main menu offers Start Campaign, Continue when a save exists, Choose a Floor, How to Play, Settings and Playtest Feedback. Armoury, IDs and credits sit below them. Choose a Floor has one entry per floor, with a number, name and short description. Historical previews, arena shortcuts and the all-weapons toggle are hidden from the player interface.

I made direct floor selection a practice mode so testers can reach any floor without overwriting campaign progress. Each practice run uses issued equipment, and a separate in-memory campaign contains any changes made during that run. Campaign mode continues to carry earned equipment between floors. Settings can back up and restore the saved campaign from either mode, including compatible Floor 8 checkpoints.

Difficulty moved from the old briefing screen into Settings. The new controls guide is also available while paused. The startup screen explains unavailable graphics and can download an error report. The game detects unavailable browser storage and explains how to back up a save. At the end of Floor 8, the debrief tells testers they reached the end of this alpha.

Feedback reports include the tester's notes, build, browser, difficulty, floor, objective and position when available. Reports and backups are local downloads. Testers send them to the person running the playtest. There is no automatic transmission or configured feedback destination.

[Main menu](docs/alpha-v308/main-menu.png) · [Controls](docs/alpha-v308/how-to-play.png) · [Settings](docs/alpha-v308/settings.png) · [Feedback](docs/alpha-v308/feedback.png) · [Pause menu](docs/alpha-v308/pause.png) · [Graphics help](docs/alpha-v308/graphics-help.png)

The menu, save and offline checks are recorded in [UI results](docs/alpha-v308/ui.log), [shipping HTML results](docs/alpha-v308/offline.log) and [package results](docs/alpha-v308/package.log). The package checker verifies JavaScript syntax, asset identity, ZIP integrity and reproducible output. The existing rendering, level and combat source is retained apart from the graphics startup and menu keyboard adjustments. The alpha interface is added around the existing campaign controllers.

Testing uses Chromium on Linux, including every practice floor, campaign launch, save preservation, actual file imports, pause returns, reports, graphics failure and unavailable storage. The shipping HTML also runs without test instrumentation with external requests blocked. This machine's managed browser blocks direct file URLs, so local Windows Edge launch and hardware performance remain unverified. Safari, mobile and gamepad input are outside the tested configuration.

All work is on `main`. Previous builds remain available.
