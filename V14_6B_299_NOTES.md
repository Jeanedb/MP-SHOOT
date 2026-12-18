# V299 — Relay Bulkhead

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

The exposed emergency catwalk is now clear. Its freestanding containment door has moved into the Emergency Relay building's entrance, where it sits in a full wall at the lower landing. The pickup sightline and the grand red/gold arena from the feedback remain.

[Download V299](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html) · [Clear catwalk](docs/level8-v299/clear-catwalk.png) · [Enclosed bulkhead](docs/level8-v299/relay-bulkhead.png) · [Reward sightline](docs/level8-v299/reward-sightline.png) · [Native map](docs/level8-v299/blueprint.png)

## Focused correction

- S3 moved from the elevated bridge at x116 / floor +4 to the relay facade at x104 / floor 0. The opening is six metres wide, with side walls, a ceiling header and support beneath the room's floor.
- The sixteen-metre descent shifted four metres toward the court crossing, keeping its original 1:4 slope. Rails and floor heights follow the ramp; there is no door, frame or invisible barrier at the old x116 location.
- Crossing S3 is now checked against its actual new plane and opening, including the player's full body. The first lockdown ends after entering the relay. All six containment leaves, Standard/Hard deadlines and checkpoint locations remain.
- Every pickup and guard retains its original placement. The LIDAR cell visible from the high crossing stays at (150,49), with its later access route intact. This visible-before-reachable reward is a design reference for future placements.
- The arena's scale, banners, red/gold treatment, lava island and moving bridges retain the V298 implementation.

## Evidence

[Threshold tests](docs/level8-v299/threshold.log) cover the clear former door position, native descent, open/closed obstruction, actual Standard and Hard combat through both containment halves, full-body deadline behavior, physical sealing before failure, safe retry with completed objectives, and retained pickup access. These runs start at the late section; they are not new full-level or full-boss playthrough claims.

[Compatibility](docs/level8-v299/compatibility.log) saves a real V298 relay checkpoint and loads it through V299's Continue button, checking inventory, objectives, position and the relocated door. V298's checkpoint schema is retained because its saved milestones remain safe.

[Native renders](docs/level8-v299/visual.log) show the clear crossing, closed/open relay frontage, interior, original reward vista and arena direction. Cameras are staged in the running game. [Source checks](docs/level8-v299/source.log) verify reproducibility, syntax, unchanged pickups/guards/other rooms, earlier source unchanged except title/version, and byte-identical containment/boss/dressing code after the relocated crossing check. [Offline startup](docs/level8-v299/offline.log) uses the exact file with external requests blocked. Managed browser policy prevents direct `file://` testing here; Windows/Edge launch and human pacing remain review tasks.

[Validation metadata and SHA-256](docs/level8-v299/validation.json) · [Builder and tests](tools/level8_v299/README.md)

Published on `level8/catwalk-threshold`; main is unchanged. V295–V299 are retained under the five-build policy, with only the V294 numbered HTML retired. Its notes/history, earlier visual labs and unrelated files remain.
