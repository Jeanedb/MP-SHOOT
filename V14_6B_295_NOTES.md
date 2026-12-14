# V14.6B.295 — Lockdown Architecture

Implements **Stage 1 only: Architecture and Greybox** from the supplied [Level 8 development specification](LEVEL8_DEVELOPMENT_SPEC.md). The specification is saved verbatim for subsequent stages. V294 remains available as the earlier timed-shutter prototype.

## What can be reviewed now

The complete architectural route is playable: Arrival → Movement Control → Corrective Holding → Disciplinary Assembly → Containment Control → Containment Corridor → Hydraulic Machinery Hall → Emergency Catwalk → Emergency Relay → Final Containment Line → Containment Failure → Recovery → Final Inspection → Extraction.

Inspection Barracks, the Sergeant Major's office, two reserve secrets and the assembly platform provide optional exploration. The containment route doubles back through the complex rather than continuing as a single straight corridor. Ceiling heights range from the 5.4-metre arrival cabin to the 18-metre arena.

Open the HTML and select **Mission Select → Floor 8 · Lockdown / Stage 1 Layout**. Normal continuation from Level 7 also carries the remaining loadout, health and armour. Follow the amber floor markings. In the arena, climb the broad ramp to the inspection platform and use **Development Release / Boss Not Implemented**. This opens the extraction gate; board and operate the service lift to end the review.

This is explicitly a development exit. It does **not** record a Sergeant Major defeat, mark Floor 8 complete or unlock a nonexistent playable Floor 9. Existing saved campaign achievements are preserved.

## Rooms and purpose

| Space | Change and architectural purpose |
| --- | --- |
| Arrival and Movement Control | Retains the arrival lift and intake concept. Adds processing scale blocks, a status terminal identifying Brock's revoked authority, and access toward holding and barracks. |
| Corrective Holding | New four-cell layout around a clear central aisle. Open northern cells and manually operated southern doors establish optional exploration. |
| Inspection Barracks | New optional accommodation wing with paired bunk blocks, inspection signage and a concealed reserve. No doorway is occupied by a bunk. |
| Disciplinary Assembly | New broad hall with side bays, symmetrical markings and a raised north inspection platform reached by a wide ramp. Separate from the boss arena. |
| Containment Control | Repurposes the old manual-transfer function into an industrial control room, status terminal and observation alcove. |
| Containment Corridor and Hydraulic Hall | Replaces the old straight escape spine with the first two future containment sectors. Large machinery blocks define routes and sightlines without final furnishing. |
| Emergency Catwalk | New six-metre-wide elevated crossing, four metres above the upper floor and twelve metres above the lower cavern. Broad ascent and descent ramps and physical rails support traversal without precision jumping. |
| Emergency Relay | Retains the intermediate checkpoint purpose, relocated after the catwalk. Supplies are accessible without starting a countdown. |
| Final Containment Line | A bent approach and final defensive passage provide three further shutter thresholds. No kill count gates progression. |
| Containment Failure | New transition volume reserved for the later hydraulic failure event. No finalized failure sequence yet. |
| Recovery and SM Office | New quiet preparation area, supplies, second concealed reserve and an optional office footprint. |
| The Final Inspection | New monumental arena with clipped corners, four marked sectors, symmetrical pillars, banners, a raised command platform and two reserved reinforcement entrances. |
| Extraction | Reuses the portable service-lift concept after the arena. The approach identifies the forthcoming CO domain without building Level 9. |

## Implemented systems and deliberate limits

Six major containment shutters occupy the corridor, hydraulic exit, elevated catwalk exit, relay exit, final line turn and containment limit. They use the existing overhead sliding-door rendering, opaque materials and collision. **All six remain open in standby during Stage 1.** There are no active shutter timers or player-operated countdown starts in this build. The previous 40/45-second prototype timings are not the new design's calibrated timings.

The arrival lift, terminals, door controls, height-aware collision/navigation, pickup framework, inventory carry, ten existing Lost ID identifiers, two secret identifiers, map, save handling and section-retry snapshot structure are reused. No engine rewrite, new enemy class or external runtime dependency is introduced.

The architectural pass adds floor-height definitions for ramps and decks, a merged union shell to avoid duplicate overlapping floors, a readable full-floor map, route progress tracking, an arena-entry hook and the development release. Checkpoints are placed at arrival, Containment Control, Emergency Relay, Recovery and the arena approach. Retry restores inventory, actors, pickups, doors, secret state and review/cue flags. Cue arrays are copied independently so entering the arena cannot alter an earlier checkpoint's trigger state.

Seven provisional guards reuse existing Shooter, Shield and Flanker classes. They are sparse traversal references, not the final encounter design. There is no pursuit wave, combat balancing pass or mandatory enemy clearance. The lower cavern is a non-traversable backdrop; its marked catwalk and ramps form the playable crossing.

Named `mpshoot:level8` cue events reserve integration points for arrival, containment control, relay, system failure, arena, victory and descent. They carry a Stage 1 identifier. No synthesized voices, new large audio assets, finalized PA sequence or boss music is added. Victory is a reserved hook and is not emitted by the development exit.

## Boss status

Arena geometry, entry detection, sector space, two side reinforcement entrances, distributed pickup locations, a pre-arena checkpoint and exit-release logic are implemented. There is **no Sergeant Major actor, final appearance, sprite sheet, attack repertoire, health/damage tuning, phase logic or reinforcement schedule**. Those remain for the separately approved Stage 5 creative and combat work. The Stage 1 release is clearly labelled and provides review access to extraction.

## Validation and performance

JavaScript syntax and Chromium runtime checks cover the revised scene. Architectural traversal is checked separately from combat: guards are removed for continuous movement, ramp, doorway and connectivity assertions. The test route reaches the raised arena release and departs through extraction without claiming a campaign victory.

Checks passed for the optional barracks, holding cell, assembly platform, both secret entrances, all ten ID locations, all six shutter openings, recovery checkpoint restoration, arena entry cue restoration, Level 7 handoff and save/reload continuation. Closed shutters were checked against player collision, enemy collision and projectile sightlines at ground level and at the elevated threshold. Return to the Level 7 and Level 6 scenes passed independently. The engine and Levels 1–7 source preceding the Floor 8 module was also compared byte-for-byte with V294, excluding the title/version change.

A separate normal-health C8 combat smoke test reached Containment Control through intake, holding and assembly with live AI and weapon fire. This checks the provisional opening; it does not validate the eventual lockdown combat or boss balance. Final arena/map captures and the HUD at 1024-pixel width passed browser/WebGL checks without page errors.

The managed test browser disallowed direct `file://` navigation. The exact standalone HTML was instead served locally with all external HTTP requests blocked; it launched Floor 8 with no external requests or page errors. Direct file opening remains to be reviewed in the player's browser.

The initial traversal caught a descent too steep for the navigation grid; it was extended to sixteen metres. Collectible checks caught an ID overlapping a bunk; it was moved into the clear aisle.

The scene has 1,561 authored objects, four custom surface meshes, 36 light fixtures and 18 doors, including the six containment shutters. A five-frame headless arena sample at 1440 × 900 averaged about 3.34 ms per render with 264 draw calls in this environment. This is a bounded development measurement, not a frame-rate guarantee on other hardware. A batching experiment produced only a small improvement, so this pass retains the existing simple rendering path.

The standalone HTML is 49,540,045 bytes, up 8,676 bytes from V294 (about 0.018%). Embedded assets are reused. Detailed furnishing, lighting effects, supernatural corruption, final audio and combat balance remain intentionally unfinished.

## Next stage

Review the room purposes, scale, route, catwalk and arena before Stage 2. The next implementation stage is involuntary lockdown activation, progressive closure of the six shutters, physical warnings, hydraulic feedback and section timing/retries with light opposition. The later combat, presentation, boss and final extraction stages remain separate recoverable updates, as requested by the specification.
