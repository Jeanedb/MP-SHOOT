# V298 — Ceremonial Inferno

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

Level 8 now carries the red/gold, monumental character of the Level 7 references through its arrival, court, command and finale. V297's interconnected facility remains, with the requested changes to doors, scale, lava and machinery.

[Download standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html) · [Native floor plan](docs/level8-v298/blueprint.png) · [Editable sources/tests](tools/level8_v298/README.md) · [Journal](LEVEL8_V298_JOURNAL.md)

This candidate is on `level8/ceremonial-inferno`. Main remains **e3fc1ef / V295**; no merge was performed.

## Changes from the screenshots

| Request | Delivered behavior |
| --- | --- |
| Level 7 lockdown bulkheads, both faces | Reuses the actual MP-crest entrance-leaf artwork, stamped 08 / LOCKDOWN, with 10–12m leaves, rigid upward travel, full-height frames, brass bolts and moving crossbars. The six containment deadlines and physical seals remain. |
| Red, grand, bigger than life | Immediate arrival banners; 26m court, 28m thermal hall and 30m arena; giant original Level 7 MP standards, extended columns, structural ribs, cavern roofs/points and warmer light. Smaller personnel rooms remain distinct. Partitions and secret headers fill to their raised ceilings. |
| Open lava pits | Four open court channels leave central and perimeter paths. The boss fights on a central island surrounded by a lava moat, with an outer ring and permanent north ramp. Walking into the exposed pits causes the existing lethal fall and checkpoint retry. Visible liquid sits above the deeper pool bottoms. Low warning lips do not block entry. |
| Moving bridges for the boss | West, east and south decks visibly hinge upward through 90°. One operates at a time, after a three-second warning; it waits for the player and live enemies to clear. Raised decks cease to be walkable, nav routes change, and exact rotated metal slabs block shared shot/projectile/LOS rays. The north ramp remains available. Victory lowers every deck. |
| Ordinary Level 7 doors; closed defaults | Reuses the actual steel crossbar artwork. Ordinary rooms and public entrances start closed and use E. Command and reserve gates retain their progression controls; timed containment leaves retain open standby so the race can function. |
| Less transparent grate | Coarser steel lattice: 75% metal, 25% openings. Physical floors and ramps are unchanged. |
| Excessively complicated thermal works | Four levels of capped pipe circuits and flanges, vertical stacks, eight hand wheels, thirty additional gauges, bypass labels, relief vents and six finite moving steam emitters. Walking routes remain clear. |

The normal facility still supports either-order warrant/pressure objectives, the north/gallery and thermal return circuits, dual command entrances, two secrets and ten IDs. Lockdown remains a late escalation, with recovery before the original three-stage Sergeant Major fight. Four reserves remain the encounter maximum. Original weapons, controls and campaign systems remain in use.

## Actual game views

These are staged native renders, not continuous gameplay recordings. The overview uses an elevated inspection camera.

| Area | Views |
| --- | --- |
| Arrival / ceremonial court | [Arrival](docs/level8-v298/arrival.png) · [Court](docs/level8-v298/court.png) · [Upper gallery](docs/level8-v298/gallery.png) |
| Open lava | [Court pit](docs/level8-v298/court-pit.png) · [Arena moat](docs/level8-v298/boss-moat.png) · [Island overview](docs/level8-v298/boss-overview.png) |
| Exact bulkhead style | [Front](docs/level8-v298/lockdown-front.png) · [Back](docs/level8-v298/lockdown-back.png) |
| Thermal plant | [Crossing / heavy grate](docs/level8-v298/thermal-bridge.png) · [Upper gallery](docs/level8-v298/thermal-gallery.png) · [Gauge bank](docs/level8-v298/thermal-gauges.png) |
| Boss architecture | [Island](docs/level8-v298/boss-island.png) · [Raised west bridge](docs/level8-v298/boss-bridge-raised.png) |

## Verification and practical limits

- [Topology](docs/level8-v298/topology.log): continuous native traversal through the normal wings, both court ramps, thermal loop and command entrances, with E opening closed doors and the two-objective seal intact.
- [QA](docs/level8-v298/qa.log): reverse objective order, actual save/reload/Continue, retry resources/flags, mission restart, cistern fall/rail, ten ID positions, both secret traversals and startup/render on Floors 1–7.
- [Bridge/hazard checks](docs/level8-v298/mechanics.log): actor-clearance delay, pause, full rotation cycle, one-at-a-time alternation, changing floors/nav, exact ray obstruction, permanent north route, victory restoration, actual court and arena falls/retries.
- [Door boundary cases](docs/level8-v298/edgecases.log): physical seal before failure, full-body deadline-frame success, single crush score, boss reveal/head ray and perimeter targeting.
- [Regression](docs/level8-v298/regression.log): both containment retries preserve wing progress/resources; eight shared weapon profiles damage the boss and CEW disruption is bounded.
- [Standard live run](docs/level8-v298/standard-combat.log): actual AI, C8 firing/bursts/reloads, normal health, finite supplies, both objectives, six shutters, boss defeat, four reserves, real lift and campaign completion. Boss finish: 100 HP, 29 armour, 94 C8 rounds before fighting through extraction.
- [Hard live run](docs/level8-v298/hard-combat.log): the same complete route, boss and service-lift finish passed at 1.35× enemy damage with shorter containment deadlines. Boss finish: 100 HP, 17.65 armour, 94 C8 rounds.
- [Save compatibility](docs/level8-v298/save-compat.log): valid V298 geometry checkpoint accepted; a structurally valid V297 checkpoint rejected. Equipment, IDs and original campaign completion handling remain. Existing V297 geometry milestones restart from the normal entry rather than restoring into changed pits/doors.
- [Source/rebuild checks](docs/level8-v298/source.log): syntax, reproducible file/hash, no shipped test hook, and earlier content byte-preserved after normalizing version/title plus the single guard that enables the existing Level 7 material finish on Floor 8.
- [Exact offline startup](docs/level8-v298/offline.log): final uninstrumented HTML, no external requests, no observed page error. Managed browser policy blocks direct `file://` validation, so this uses loopback; Windows/Edge local-file launch remains human verification.

Live runs use a known route and accurate automated aim. They establish tested completion, not first-time navigation quality or all-loadout balance. No new full Recruit run, human playthrough, full seven-floor replay, hardware FPS guarantee or audio-mix approval is claimed. The moving bridges are intentionally limited to one at a time, with a permanent north route; this keeps the island fight traversable while changing the available crossings.

Final visual review also removed four legacy arena floor decals and crossing stripes that covered the new moat, and gave the gauge faces separate metal rims. These final changes affect drawing only; full live routes precede them, while final bridge/hazard and offline/render checks use the delivered file.

The rendering pass fixed scaled-normal texture stripes and combined each moving leaf's hardware into two draw meshes. The same new court view dropped from 705 to 587 calls before the final isolated sample. Software-WebGL timing varies with shader warm-up and host load; the final [visual log](docs/level8-v298/visual.log) records its own calls, timings, object count and finite mesh check. Target hardware should decide frame pacing quality.

The standalone is **51,336,543 bytes**, only 22,549 bytes larger than V297. SHA-256: `bbee840fbd694fdb86ac411b9d5d3e1ab20e36dcd7d2010f2f7de6bfe7d66b85`. [Validation metadata](docs/level8-v298/validation.json). Assets remain embedded; there is no runtime network or new package requirement.

V294–V298 are retained under the existing five-build policy; only the V293 numbered HTML is retired, with its notes/history preserved. The Level 6 visual lab and unrelated untracked files are untouched. The next useful review is a fresh Standard run, paying particular attention to the arrival impression, pit visibility, closed-door flow, thermal density and whether the bridge warnings feel clear during the boss fight.
