# MP SHOOT V14.6B.316 · The Chair

[Download V316](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V316_THE_CHAIR.zip) · [Build and test guide](tools/level9_v316/README.md)

Extract the ZIP, open **PLAY_MP_SHOOT.html** in a WebGL desktop browser and pick **Choose a Floor → 09 Beyond Jurisdiction**. You can also arrive from Floor 8 with your current gear.

## Downward reassignment

You start inside the transfer chute. Walk a few steps after landing, turn around and look up. The Sergeant Major has thoughtfully omitted the return mechanism.

![Bronze transfer chute surrounded by hands in the ceiling of the cavern](docs/level9-v316/chute.png)

## The Blind Turn

Walk up to the skull. The gate rises to reveal the causeway and the black sun. All 17 new gates open from either side and stay open while you're underneath. Press **M** to see them in orange on the floor plan.

![The closed gate looking out of the Blind Turn](docs/level9-v316/gate.png)

![The view from the same passage after the gate rises](docs/level9-v316/reveal316.png)

## Two optional routes

**South from the Observation Gallery**, cross The Queue to Grievances. Take a number. If you're dissatisfied with the wait, Final Disposition handles appeals. Denial Bridge takes you back to Styx Overlook and the Service Walk.

![The Grievances counter and its waiting area](docs/level9-v316/waiting.png)

![A very efficient appeals process in Final Disposition](docs/level9-v316/furnace.png)

**North from Risk Analysis**, visit the Office of Omens for tomorrow's forecast. Cross The Dead Line to the Listening Station and return by the long bridge to Briefing. The new routes add four rooms and five exposed suspension bridges. Watch your footing.

![Brass model of the black sun and a forecast at the Office of Omens](docs/level9-v316/omens.png)

![Suspension bridge leading to the Listening Station](docs/level9-v316/wire.png)

![The Listening Station, where all prayers are recorded for training](docs/level9-v316/radio.png)

## Executive Conference Chamber

Ten ordinary chairs. One approved ergonomic exception.

![The head of the conference table](docs/level9-v316/chairman.png)

You can walk behind the throne to Executive Access. The passage to Last Parade still repeats until you collect the posting order at Central Registry. The gold route on the map will take you there. Both the [Eternal Archives and the repeating passage](V14_6B_315_REPORT.md) remain in this build.

## Preview scope

Floor 9 is a walkthrough. It ends at the Threshold. Combat, collectibles, permanent completion and a playable Floor 10 are still pending. The separate holiday alpha is unchanged.

## Checks

- The scripted walk used normal movement and collision to visit all 61 areas. It covered both new loops, the passage with and without a posting order, the Threshold and replay.
- All 17 gates started closed, opened on approach from either side, held while occupied, and closed after the player cleared the opening. The gold route can still cross a closed automatic gate.
- Geometry checks covered 72 joins, 5,000 bridge heights and 6,880 points on the upper and lower faces of the archive walkways. The edge test exercised 80 falls, including both sides of every suspension bridge, and a safe drop from a parade balcony.
- The campaign check supplied the defeated boss state on Floor 8. It exercised the transfer and Continue paths, inventory carryover and the separate all-weapons practice option.
- The package check compared the embedded assets against V315, checked both scripts, extracted the archive and verified a byte-identical rebuild. Screenshots use fixed in-game camera positions.
- Chromium ran the exact HTML extracted from the ZIP with external requests blocked. Startup, mouse capture, movement input, the floor plan and WebGL passed. The managed browser blocks direct `file://` navigation, so Playwright supplied the bytes at a test address. Software WebGL was slow. Performance on a hardware-accelerated patrol laptop is unverified.
- Floors 1 through 8 each launched from the practice menu and rendered without a WebGL error.
