# V14.6B.294 — Lockdown First Playable

Adds Floor 8 as a complete playable blockout. Level 7 keeps its V293 layout and wall correction, with a new Continue to Floor 8 button after extraction. The separate Level 6 visual lab is unchanged.

## Playable route

- Arrival lift, Movement Intake and an untimed approach to Manual Transfer introduce the lockdown before the first countdown.
- The local release opens Shutter A for 40 seconds. The escape spine has forward defenders, rear pursuit and an optional service bypass with supplies.
- Crossing Shutter A seals pursuit behind the player and saves a protected Emergency Relay checkpoint. There is no timer in the relay; collect supplies before using the next release.
- Shutter B opens for 45 seconds through the final service tunnel. Cross into Extraction, board the service lift and use its departure control to finish.
- Missing a shutter or dying offers Retry Checkpoint. The current section's enemies, ammunition, pickups and shutter state are restored. A new release starts the full timer again.

The map and pause menu stop the countdown. Shutter lights and the timer warn during the final ten seconds. Clearing all enemies is optional.

## Campaign and presentation

Mission Select includes Floor 8 for direct testing. Normal campaign play unlocks it after Floor 7 and carries the remaining loadout, health and armour. Browser saves and imported progress recognize Floor 8, including its ten Lost IDs. Two optional reserve panels contain supplies. The collection screens now show eight deployed floors and 80 IDs.

The first pass uses a restrained industrial palette, sealed room shells, opaque shutters, route markings and broad combat cover. It establishes movement, timing and checkpoints; it is not the final visual or balance pass. Each timed run can be learned independently.

## Validation

JavaScript syntax, Chromium startup and WebGL checks passed. Scripted checks covered:

- Actual movement and control interactions from arrival through both runs and lift completion.
- A full normal-health C8 combat traversal without teleporting or removing enemies. It reached extraction and departed with 75 health; this is a feasibility check, not a substitute for human balance feedback.
- Both missed-shutter retries, death retry, restored supplies and actor counts, repeated release input, pause/map timing and crossing on the final timer frame.
- The optional service bypass, both reserve-panel entrances, collectible accessibility and the protected relay interval with live enemies outside.
- Normal Level 7 completion into Level 8 with remaining health/armour, Floor 8 completion, save/reload continuation and recovered cards.
- Return to the Level 7 and Level 6 scenes, plus Floor 8 HUD/map rendering at desktop and 1024-pixel widths.

Shared collision and navigation handling now applies the existing height-aware obstacle checks to Floor 8, so overhead headers and roofs do not block the playable floor.
