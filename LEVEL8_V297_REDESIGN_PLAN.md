# Level 8 redesign first — The Disciplinary Complex

This plan replaces V296's overall map. Its containment and boss systems are reusable components, not the structure around which every room is arranged. The [correction directive](LEVEL8_V297_CORRECTION_DIRECTIVE.md) takes precedence over the earlier instruction to retain V295's layout.

[Proposed spatial map](docs/level8-v297/redesign-map.svg) · [Editable geometry plan](tools/level8_v297/layout.json)

## Benchmark and scale

Level 7 has 36 authored room/surface records and about 8,536 square world units in their union, including special surfaces. V296 has about 7,896 walkable square units, but much of its apparent complexity is a single progression chain. More area alone would not correct that defect.

The redesign has 68 room/surface records, including ramps, landings, side rooms and the late annex. Its planned walkable union is about 18,905 square world units; approximately three quarters precedes containment. These are geometric comparisons, not estimates of playtime or proof of quality. The additional space must earn its size through connected functions, encounters, discoveries and return routes.

## Macro structure

1. **Outer administration.** Arrival, personnel processing, property returns and kit examination establish the facility as a working institution. A north passage and service aisle give this sector more than one exit.
2. **Adjudication Court.** A large ceremonial hub is the orientation landmark. A raised inspection gallery overlooks it. Wide ramps at both ends reach the gallery; circulation continues behind it to the residential/records wing. The court remains recognizable when revisited from another entrance or height.
3. **North personnel wing.** Barracks, washrooms, casualty room, holding, archive, movement registry and warrant reading room form an interconnected sector. The player recovers the movement warrant here. It is accessible through either the intake passage or court/gallery routes.
4. **South thermal works.** A cloister opens onto a lava cistern with north deck, transverse bridge, raised south pressure gallery, two broad ramps, workshop and maintenance stores. The player reroutes pressure here. A service return reconnects to dispatch, completing a substantial loop. Bridge and perimeter routes offer different exposure; neither requires jumping.
5. **Inner command.** Warrant and pressure objectives can be completed in either order. Together they unlock two command entrances: dispatch reception and a northern link. Strategy hall, orders archive, observation dais and security control provide further combat, elevation and mounting resistance. The player has now crossed several substantial zones before provoking lockdown.
6. **Late containment annex.** Crossing inner security's far threshold near the Sergeant Major triggers the involuntary six-door sequence. Reuse the functioning V296 leaves, two pressure halves, lethal catwalk, relay checkpoint and failure handling. This controlled linear sequence is intentionally a contrast to the broader level.
7. **Aftermath and final inspection.** Recovery, the Sergeant Major's office, final approach, original boss encounter and actual extraction conclude the level. The working boss, inventory, ID/secret and completion systems remain reusable.

## Connections that change the experience

- **Northern loop:** processing → north intake → barracks → holding/registry → north circulation → gallery ramps → court → processing. Both ends reconnect; the player does not have to retrace one long corridor.
- **Vertical court loop:** west ramp → gallery overlooking the court → east ramp → court floor → west approach. The gallery is physically reached and traversed, not an inaccessible decorative balcony.
- **Thermal loop:** court → south cloister → north deck → west or central crossing route → south pressure gallery → east deck → service return → dispatch → court. The workshop branches off the western route.
- **Command loop after access:** dispatch → reception → strategy hall → northern link → north circulation → court → dispatch. Both entries open from the same two accomplishments, so exploration is not punished by choosing the wrong return route.
- The north and thermal objectives are independent. Their completion changes displays, guidance and command access; no hidden kill count or terminal starts the lockdown clock.

## Purpose, combat and visual landmarks

The court has a judgement plinth, inspection lanes and a monumental crest, with clear circulation around solid cover. The north wing uses inhabited barracks and processing/cell architecture rather than repeating generic boxes. The cistern supplies the largest environmental transition: red/gold institution above exposed industrial rock and real lava. The command dais overlooks a strategy chamber with tactical tables and security instrumentation. The late annex has a recognizably different emergency rhythm.

Use the existing enemy roles in zone groups, with cover and entrances suited to their behavior. Activate distant groups by approach, retain finite reinforcement counts and avoid turning added size into constant enemy spam. Supplies belong in intake, field reserves, workshops and recovery; optional rewards encourage exploring rooms without making secrets mandatory. Checkpoints should preserve completed wing objectives and prevent replaying the whole facility after a late failure.

Keep the red/black/gold escalation from Level 7, institutional green in living/service spaces, closed metal machinery, opaque fixtures, attached signs and continuous wall/ceiling joins. Add details to usable spaces while retaining broad door and combat clearances.

## Build and verification sequence

This plan and map are produced **before** rebuilding the game. Implementation follows without a routine approval stop, as requested.

1. Replace the normal-level architecture and progression; retain only useful late mechanics/assets.
2. Validate both objective orders, every loop, both command entrances, upper galleries, shortcuts, mandatory gates and absence of bypasses.
3. Add purposeful props, supplies, IDs/secrets, zone encounters, announcements and revised floor plan/guidance.
4. Run live movement/combat through exploration, lockdown, boss and lift. Check inventory/objective retry persistence, lava, closed-leaf collision and prior-floor compatibility.
5. Inspect representative scenes and the final full map; correct defects before publishing a new review candidate on `level8/facility-redesign`. Main remains unchanged.

The final report must state what was actually tested, compare the built topology with this plan, and identify human pacing/navigation judgement separately from automated traversal.

Implementation result: the tested west gallery landing brings the final data to69 room/surface records and18,930.4 walkable square world units. Both wing orders and the planned circuits were traversed. See the [V297 report](V14_6B_297_REPORT.md) for the final map, evidence and limits.
