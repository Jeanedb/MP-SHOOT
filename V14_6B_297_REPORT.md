# V297 — The Disciplinary Complex

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

Level 8 now has a substantial normal facility before the late containment annex. The main map has been rebuilt around an Adjudication Court, interconnected personnel and thermal wings, real upper galleries, optional rooms and two entrances into inner command. The functioning lockdown and Sergeant Major encounter are retained as the final escalation, rather than supplying the whole level's structure.

[Standalone game](MP_SHOOT_V14_6B_297_DISCIPLINARY_COMPLEX.html) · [Final native floor plan](docs/level8-v297/blueprint.png) · [Macro map](docs/level8-v297/redesign-map.png) · [Design delivered before construction](LEVEL8_V297_REDESIGN_PLAN.md) · [Exact correction directive](LEVEL8_V297_CORRECTION_DIRECTIVE.md) · [Editable source/tests](tools/level8_v297/README.md) · [Journal](LEVEL8_V297_JOURNAL.md)

This candidate is on `level8/facility-redesign`. **Main remains V295; no merge has been performed.** V296 remains available as the preceding review candidate and reproducible input.

## What changed structurally

| Measure | V297 / comparison | Interpretation |
| --- | --- | --- |
| Authored room/surface records | 69 versus Level 7's 36 | Includes ramps, landings, platforms and voids; not 69 separate furnished rooms. |
| Walkable union | 18,930.4 square world units | V296 had 7,896; Level 7's full room union is 8,536, including its special surfaces. These measures do not establish visual quality or playtime. |
| Before containment | 14,182.4 square world units, about 75% of the walkable level | The lockdown is physically a late subsection. |
| Major proven circulation | Northern/intake loop, two-ramp court gallery, thermal service loop, dual-entry command loop | Verified by actual native movement rather than inferred solely from adjoining rectangles. |
| Normal progression | Two independent wing objectives, either order | Both orders were traversed and tested. Both command entrances open from the same accomplishments. |

The Level 7 record/area comparison was also checked against its actual runtime room array. [Geometry metrics](docs/level8-v297/geometry.json) and [runtime benchmark](docs/level8-v297/benchmark.log) are provided. Added area is purposeful territory, but whether its length and combat density feel right is a human playtest question.

## Areas, purpose and connections

**Outer administration** contains the arrival lift, processing, kit examination and property returns. North intake and the west service aisle lead away in different directions. Rooms have desks, monitors, paperwork, storage and clear door approaches. The player can return through this sector from the northern circuit.

**Adjudication Court** is the main orientation landmark: red/black/gold structure, a central judgement plinth and crest, inspection markings, seating and a raised gallery. Wide ramps at both ends reach the gallery; its view back over the court is usable architecture. The west landing was widened during testing, and ramp guardrails now lead actors toward real entrances instead of encouraging attempts to climb a raised side edge.

**North personnel** connects barracks, washrooms, archive, casualty room, holding, movement registry and warrant reading room. Bunks have actual cloth/mattresses and pillows, lockers leave circulation clear, archive shelves have stored files, and cells have distinct frontages. The movement warrant is recovered from the registry. The wing reconnects through north circulation, the court gallery ramps and the intake passage. Casualty, property and archive exploration are not compulsory terminal tasks.

**South thermal works** is a second major vista: a lower animated lava cistern, closed metal pressure vessels, gauges, overhead structure, central grated bridge, western/eastern decks, a raised south pressure gallery, workshop and maintenance stores. The main bridge and perimeter routes offer different exposure. Both broad ramps reach the pressure control without jumping. The pump service return reconnects with dispatch and the court, completing the south loop.

**Inner command** is released by recovering the warrant and rerouting thermal pressure. Players can enter through dispatch reception or the north command link. Strategy hall, a tactical table, optional orders archive, observation dais and inner security are substantial destinations after the wing exploration. Both entrances reconnect into the already explored facility. The Sergeant Major becomes alarmed as Brock penetrates command, before the far security threshold starts containment.

**Late containment and climax** reuse the working rigid-leaf route, elevated lava catwalk, relay pause, final line, recovery, office, approach, original Sergeant Major fight and actual service lift. These mechanics no longer dictate the earlier map. Post-lockdown recovery gives the finale a transition rather than placing the boss immediately after a minimal entry corridor.

## Progression and combat

The first objective is explicit: break the command seal using a warrant and independent hydraulic pressure, in either order. The floor plan shows both pending destinations and updates their completion. Completing one does not open command prematurely; completing both opens the main and northern gates. Normal exploration is untimed. Crossing inner security's far threshold around x111.5 starts the involuntary lockdown only after both wing objectives are complete. No E interaction starts its clock.

Thirty-eight initial guards use existing Shooter, Flanker, Charger and Shield roles: three in intake, four associated with the court, eight in personnel, eight in the thermal sector, six in command, and nine in the two lockdown halves. Groups activate by approach; distant normal-wing navigation is limited to avoid treating the whole facility as one constantly active encounter. Existing enemy behavior, weapon mechanics and damage systems remain in use. There is no required kill count to advance.

An early C8 issue and finite supplies support depleted campaign inventories. The personnel rooms, workshop, pressure gallery and dispatch provide appropriate ammunition, health, armour or shells. Recovery retains its existing pre-boss reserve. The workshop offers a shotgun. Optional rooms contain useful rewards without making a secret weapon necessary. Surviving enemies may be bypassed; four total boss reserves remain the reinforcement ceiling. The authored maximum is 43 actors including all original guards, boss and reserves, not all active in one room.

The intended rhythm is administration → court orientation → either wing → return/cross-connections → other wing → inner command resistance → desperate containment → breakthrough/recovery → final approach → Sergeant Major → departure.

## Lockdown, lava and boss

The six leaves keep Level 7's rigid blast-door motion, full-body crossing logic, real body/projectile obstruction, visible warnings and final physical seal before failure. Standard deadlines from the start of each half remain S1/S2/S3 **12/24/42 seconds**, then S4/S5/S6 **10/19/29 seconds**. Hard uses ×0.90; Recruit ×1.22. The relay pauses the sequence and supplies the player. Missing a leaf restores the relevant untimed section, including completed wing objectives; it does not send the player through the whole facility again.

The new cistern has a real lava floor at −8 and an exposed, marked bridge span. Actual walking off it causes the established lethal fall regardless of armour; the intact rail retains the player. Its upper gallery is +3. The existing late catwalk remains +4 above its own lava cavern. The command observation dais is +2; the court gallery is +3. All mandatory elevation changes use ramps.

The Sergeant Major retains his original eight-pose ceremonial artwork and three behavior stages: Authority, Enforcement and Loss of Control. Corrective zones, aimed volleys, committed charges and alternating temporary lane restrictions force movement. Four finite details enter from identifiable pockets. The boss is always damageable, has no inherited IC relay shield and accepts existing shared weapon damage. Defeat releases actual extraction and campaign completion. The next domain is the Commanding Officer's Floor 9; **a playable Floor 9 is not included**.

## Checkpoints and campaign compatibility

Safe milestones preserve inventory, actors, pickups, gate states, secrets and both wing objectives. Late A failure restores the pre-containment approach; late B failure restores the relay. Boss failure retains the final approach checkpoint.

For the larger level, campaign Continue also restores the saved V297 milestone after a browser reload. The original campaign reader discarded unknown extension fields, so a local wrapper now preserves only a validated Floor 8 checkpoint. Original campaign sanitation still handles IDs, loadouts, completion and all other floors. Malformed checkpoint extensions are discarded. Intentional mission restart clears the saved milestone. Mission Select remains a fresh developer review run and does not save campaign progress.

No pre-Floor-8 source was edited beyond title/version metadata. The new checkpoint reader is implemented inside the Level 8 module; its only data extension is the validated Floor 8 field. Earlier-floor startup/render tests passed. Those checks and source preservation are regression evidence, not full new playthroughs of seven floors.

## IDs and secrets

The ten original Floor 8 ID identifiers remain compatible with campaign collection records; their locations now serve the new map. Coordinates are world x,z; height is the walking surface before the card offset.

| ID | Position | Area / surface |
| --- | --- | --- |
| 1 | (−50.4,4) | Arrival administration |
| 2 | (−29.6,22.4) | Kit examination |
| 3 | (−27.2,−60.8) | Washrooms |
| 4 | (3.2,−45.6) | Holding aisle |
| 5 | (29.6,−48) | Movement registry |
| 6 | (−23.2,51.2) | Thermal workshop |
| 7 | (15.2,70.4) | South pressure gallery, +3 |
| 8 | (98.4,−30.4) | Command observation dais, +2 |
| 9 | (198,76) | Final arena corner |
| 10 | (224,55) | Extraction north side |

The archive service panel at (−36,−59.2) opens a reserve with heavy armour. The recovery panel at (150,52) retains its LIDAR reserve. Both actual panel entrances/interiors and all ten walkable ID positions/heights were checked. Neither secret is required. No ID detour is placed in the timed door run.

## Visuals, assets and rendering

Level 7's ceremony is retained in the court and command architecture. Institutional green and occupied room details distinguish personnel spaces; industrial concrete, metal pressure machinery and lava distinguish thermal works. Signs attach to surfaces/headers, light housings retain opaque backs, and raised routes have visible support and rails. The new cloth is procedural. Existing embedded materials, sounds, officer artwork and engine primitives are reused; no new online asset or runtime dependency was introduced.

The larger facility raised static draw-call cost. A scoped version of the existing batching algorithm now uses 72-unit chunks for Floor 8, keeping collision objects and excluding moving hardware, screens and alpha props exactly as before. The same court view measured **680 calls with the old 18-unit chunks, 546 with 48, and 493 with 72**: about 27.5% fewer calls at the selected size. [Batching experiment](docs/level8-v297/batching.log).

Software-WebGL timings varied sharply with shader warm-up and host load; the chunk experiment's 90.45/2.81/2.71 ms samples are not a controlled hardware speed comparison. The final [visual log](docs/level8-v297/visual.log) records its own sample. No target-hardware FPS guarantee is made. The level has 3,086 authored objects and 12 custom surface meshes; all checked mesh coordinates were finite. Finite group activation and original static batching avoid replacing the engine to accommodate the larger map.

The final standalone file is **51,313,994 bytes**, an increase of **28,747 bytes (0.056%)** over V296. SHA-256: `c5b4cfed2106b5243d9e6c65f4ea9d052704cf3ae5cf9a08e485e57faca62794`. [Validation metadata](docs/level8-v297/validation.json) records the delivered hash. The packaged builder reproduces the file; existing embedded artwork is reused.

## Runtime evidence

All automated runs execute the real game. Test-only evaluation hooks are inserted into an in-memory page, never shipped. Geometry tests clear enemies to isolate movement. Live tests use actual AI, C8 shots/bursts/reloads, normal health, finite pickups and native movement, with a known route and accurate aim.

| Evidence | Verified scope |
| --- | --- |
| [Topology](docs/level8-v297/topology.log) | Continuous intake/north circuit, both real court ramps, gallery return, thermal perimeter/upper control, service return, both command approaches and raised dais; command blocked until both prerequisites; still normal exploration before the annex. |
| [QA](docs/level8-v297/qa.log) | Thermal-first route over central bridge/east ascent, reverse order opening both command entrances, retry resources/flags/actor count, actual browser save/reload and Continue, malformed checkpoint rejection, intentional restart, actual lethal cistern fall/safe retry, physical intact rail, ten IDs, two secret traversals, seven earlier-floor startup/renders. |
| [Fresh Standard live route](docs/level8-v297/standard-combat.log) | New facility, both objectives, gallery/thermal/command routes, automatic lockdown, all six leaves, actual boss defeat, four reserves, actual lift and campaign completion. Boss finish: 100 HP, 22 armour, 92 C8 rounds. |
| [Hard live route](docs/level8-v297/hard-combat.log) | Same full campaign route and extraction, boss finish 78.5 HP / 0 armour / 92 rounds. This preceded the final validated reader wrapper; the later final QA specifically tests that extension. |
| [Regression](docs/level8-v297/regression.log) | Both late failures preserve wing progress/resources, actual shared profiles for eight weapons, bounded CEW disruption, exact uninstrumented HTML startup with all external requests blocked. The [final offline check](docs/level8-v297/offline.log) repeats startup on the delivered file without any test hook. |
| [Boundary cases](docs/level8-v297/edgecases.log) | Physical seal before retry, full-body deadline-frame crossing, one caught-enemy crush score, clear boss reveal/head ray, perimeter targeting. |
| [Visuals](docs/level8-v297/visual.log) / static checks | Native renders, full-map export, final batching/finite meshes, no observed page/WebGL error; syntax, byte-preserved earlier source, no shipping hook and reproducible build. |

The final batching change affects static rendering only; subsequent boundary/render checks cover it. Full routes precede that rendering-only adjustment. No human playthrough, full V297 Recruit run, full fight with each weapon, Windows/Edge hardware benchmark or seven-floor replay is claimed. The earlier supported Recruit timing/damage settings are retained; the new full-route evidence is Standard and Hard.

Managed browser policy prevents direct `file://` validation here. The exact standalone HTML rendered over loopback with zero external requests while all such requests were blocked. Local-file launch on the user's Windows/Edge setup remains human verification.

## Representative renders

These are staged camera poses of the actual running game, not a claimed continuous gameplay recording.

| View | Image |
| --- | --- |
| Court / central landmark | [Court](docs/level8-v297/court.png) |
| Return sightline from upper gallery | [Gallery](docs/level8-v297/gallery.png) |
| Occupied personnel wing | [Barracks](docs/level8-v297/barracks.png) · [Registry](docs/level8-v297/registry.png) |
| Central thermal route / machinery | [Bridge](docs/level8-v297/thermal-bridge.png) |
| Alternate upper route / lava vista | [Pressure gallery](docs/level8-v297/thermal-gallery.png) |
| Command buildup | [Strategy hall](docs/level8-v297/strategy.png) · [Dais](docs/level8-v297/command-dais.png) |
| Whole structure | [Native blueprint](docs/level8-v297/blueprint.png) · [Macro map](docs/level8-v297/redesign-map.png) |

## Quality review and remaining human judgement

| Criterion | Result and next judgement |
| --- | --- |
| Architecture | Replaced the macro chain with four tested circuits and layered routes. Human review should assess whether extra length earns its space. |
| Visual identity | Court/discipline, inhabited personnel and thermal infrastructure have distinct roles. Overall visual impact remains subjective. |
| Level 7 continuity | Original ceremony, materials, blast leaves and lava consequences retained; layout presence benchmarked directly. |
| Red/gold palette | Strong in public/command spaces, interrupted by green/concrete service areas. Check monitor brightness. |
| Atmosphere | Institutional buildup precedes the emergency; recovery provides a quieter transition. Judge tension over a full session. |
| Combat variety | Existing roles in six zone groups, elevation and alternate approaches; boss unchanged. Human preferred-loadout balance remains open. |
| Pacing | Most territory precedes lockdown; neither wing order starts a timer. First-run travel and combat density need judgement. |
| Exploration | Side rooms, archives, workshop, two reserves, return routes and ten IDs. Check reward visibility. |
| Lava presentation | Two real environments; the new cistern is a major vista with multiple crossings. Assess lighting on the target display. |
| Lava function | New exposed crossing and intact rail tested through actual walking; safe retry works. |
| Lockdown | Late, involuntary, six rigid leaves, two halves and section failures retained and tested. First-time timing remains human review. |
| Environmental storytelling | Administration, living spaces, thermal interlock and strategy rooms have useful details and clear functions. |
| Humour | Procedural restrictions and Brock's confidence continue; no unrelated narrative shift. Dialogue timing is subjective. |
| Sergeant Major | Escalation follows meaningful infiltration rather than appearing after a short entry. Original characterization is retained. |
| Boss | Always-damageable three-stage finale, finite details, actual victory/exit; full C8 routes passed. Other full-weapon fights untested. |
| Audio | Existing procedural warnings, positional combat and editable announcements retained. No new recorded voices or bespoke soundtrack. |
| Stability | Topology, failures, saved continuation, earlier startup and actual completion pass. Longer sessions/browser specifics need review. |
| Performance | Static calls reduced after measurement; distant normal-wing navigation bounded. Target GPU/frame pacing unverified. |
| MP Shooter consistency | Existing controls, weapons, roles, IDs, secrets, inventory, humour and single-file offline distribution preserved. |
| Overall experience | A substantial facility now leads to the late set piece and climax. Human creative approval and fun cannot be automated. |

The most useful next review is a first-time Standard run without following the test route. Note any wrong turns, dull travel, unread objective, missed warning and ammunition shortage. Adjust circulation length or encounter density from that evidence before adding more rooms. Try the alternate wing order and a preferred carried loadout. Additional VO/music or sprite directions remain optional later polish; no known critical or progression-blocking defect remains in the tested paths.

## Files and commits

- New V297 HTML; V296 remains its unchanged input.
- `LEVEL8_V297_CORRECTION_DIRECTIVE.md`, macro plan, journal and this report.
- `tools/level8_v297/`: authored data, floor/architecture/progression/dressing, scoped batching, builder/map exporter and repeatable suites.
- `docs/level8-v297/`: planned/final maps, screenshots, metrics, logs and hash metadata.
- Branch README updated; only the V292 numbered HTML retired under the existing five-build policy, retaining V293–V297. Historical notes, labs and Git history remain available.
- Unrelated pre-existing untracked notes/tests were not included.

Commit **e253dff** records the directive, revised plan and map before construction. **1dd434a** implements the rebuilt facility and editable sources. The final packaging commit containing this report adds the evidence and review download without a self-referential hash. Main remains at **e3fc1ef**; the brief's separate authorization requirement for merging still applies.
