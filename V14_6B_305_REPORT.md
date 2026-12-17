# V305 — Downward Reassignment

[Standalone HTML](MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html) · [Builder/tests](tools/level8_v305/README.md) · [Journal](LEVEL8_V305_JOURNAL.md)

The Sergeant Major's movement restriction now survives his death. Brock continues downward through the **disciplinary transfer chute**, replacing the service lift inside the existing exit-room footprint.

## The ending

1. The existing boss death sequence opens the station door. The elevator route remains sealed. Movement Control explains that appeals must be submitted to the Sergeant Major in person.
2. The polished processing station has brass rails, a document counter, status lamps, a physical pull handle and **THIS IS A ONE-WAY DEVELOPMENT OPPORTUNITY** on the wall.
3. Native **E** pulls the manual release. Bolts withdraw and the split floor hatch retracts over two seconds. You can inspect the shaft, wait or walk away; opening it starts no completion countdown.
4. Walking into the mouth deliberately starts a short slide/drop. Bronze rings and red lights pass the camera, mechanical clanks sound, and the view fades into the completion screen.

Objectives and the map marker follow the lever/hatch state. Completion requires the finished descent. Native pause freezes both opening and descent; health and inventory carry forward without artificial damage or healing.

## Native screenshots

- [Processing station](docs/level8-v305/station-sealed.png)
- [Open shaft](docs/level8-v305/shaft-open.png)
- [Descent](docs/level8-v305/shaft-descent.png)
- [Debrief](docs/level8-v305/chute-complete.png)
- [Full Standard run completion](docs/level8-v305/live-chute-complete.png)

Controlled ending captures suppress ordinary actors. The full live route retains native AI and normal supplies.

## Validation

- [Ending suite](docs/level8-v305/ending.log): pre-victory release/completion blocked; actual boss death opens the station and preserves lockout; native E, bolt/lever/lid motion and shot collision; indefinite waiting before entry; Retry hardware reconstruction; actual W entry; pausable descent with preserved health; native completion/save; serialized campaign validation and real page reload/Continue; malformed snapshots rejected; 60fps/20fps camera agreement; restart and Floors1/7 isolation. All pass on the final build.
- [Full Standard route](docs/level8-v305/live-standard.log): both objective wings, gallery/thermal/command routes, all six shutters, actual C8 boss victory, E release, W entry, descent, completion and campaign save pass. This run preceded the final restore-only lock/validation tightening; the final ending suite specifically tests that tightening and real reload.
- [Source checks](docs/level8-v305/source.log): deterministic rebuild, JavaScript syntax, no shipping test bridge, embedded assets, earlier-floor/shared source, boss/atlas, containment, bridges, statue, cells/PA, weighted doors, offices and V304 structural helpers preserved. Room coordinates and guards are unchanged; one exit room is renamed.

V304's broader structural/access/boss regression suites remain available but were not all rerun for V305. Native shaft/floor collision and the actual exit path were tested in the ending suite. Direct Windows/Edge local-file launch, hardware FPS and human audio/navigation review remain manual.

## Compatibility and scope

Victory and manual release save safe stances. Retry and real reload/Continue restore release state and the permanent rear seal. Ordinary compatible milestones retain native validation and default to the closed hatch. A bounded defeated-boss/reserve extension supports victory snapshots. Mid-descent positions are not saved.

The boss, lava, nonlinear wings, lockdown and V304 wall/ramp repairs remain. No external assets, recorded voices, new movement controls or playable Level9 are added. The existing eight playable floors and ten-level campaign plan retain their progression handling. Older builds remain as rollback references.

File: **56,456,040 bytes**. SHA256: `dd6d0403c762d574eeff9e91dcbb9b085fadcf0cf970e0f453207693b46c9f44`.
