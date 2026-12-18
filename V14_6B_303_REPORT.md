# V303 — Authority and Repair

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

[Download the standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_303_AUTHORITY_AND_REPAIR.html) · [Builder and tests](tools/level8_v303/README.md)

Level8 now has a more imposing entrance, an honours-and-regulations gallery, physical boot-inspection equipment and the requested casualty humour. The blocked door approaches, backward shelves, paper-textured wash counter, missing cell-wall backing, obstructed supplies and north-arena doorway height have been repaired. Branch: `level8/authority-and-repair`; main is unchanged.

## Your eight views

| View | Repair | Native screenshot |
| --- | --- | --- |
| 1: entrance / reversed terminal | Transfer vestibule raised to 24m, with a 14m ceremonial blast-door leaf, tall columns, oversized standards, red runner and authority plaques. The hanging light is moved clear of the crest. The directory faces the approach; native E explains the warrant/pressure routes. | [Entrance](docs/level8-v303/entrance-authority.png), [Directory](docs/level8-v303/entrance-directory.png) |
| 2: empty intake room | Three bronze Sergeant Major busts celebrate self-awarded accomplishments; the opposite wall carries excessive regulations. Frames and plinths are attached to the room, leaving its route open. | [Gallery](docs/level8-v303/honours-gallery.png), [Busts and commendations](docs/level8-v303/honours-portraits.png), [Regulations](docs/level8-v303/regulations.png) |
| 3: lockers across the entrances | Seven proper vented lockers replace the old door-textured row and sit along the barracks west wall. The main entrance and casualty approach stay clear. | [Entrance](docs/level8-v303/barracks-entrance.png), [Lockers](docs/level8-v303/barracks-lockers.png) |
| 4: casualty joke | The room prescribes aspirin and immediate return to duty, with a treatment cabinet and bottle. Additional policy blames injury on initiative and refuses to excuse a late return after death. | [Treatment](docs/level8-v303/casualty-treatment.png), [Policy](docs/level8-v303/casualty-policy.png) |
| 5: oversized document / textures | The large obstruction was a washroom counter using the paper texture. It is replaced by fitted basins, taps and drains against the north wall, clear of the return doorway. All 55 uses of the shared paper texture in this scene receive an actual Form08-B design; loose pages have modest dimensions and sit on their supports. | [Clear doorway](docs/level8-v303/washroom-door-clear.png), [Basins](docs/level8-v303/washroom-basins.png), [Documents](docs/level8-v303/archive-documents.png) |
| 6: backward shelves | Legacy shelves are rebuilt as open racks with separate backs, posts, shelves and labelled cartons. Each faces into its room. The archive's southern row is split around its entrance approach. | [Archive shelves](docs/level8-v303/archive-shelves.png) |
| 7: inspection joke without a station | A raised heel platform, approved boots, measuring frame, brush cabinet and boot brush now accompany the relocated inspection plaque. These are environmental props, with no added objective or minigame. | [Boot inspection](docs/level8-v303/boot-inspection.png) |
| 8: walk-through brass wall | All three fitted cells receive continuous solid back walls; decorative panel seams now have metal behind them. Movement and native shots stop at the reported wall. | [Solid brass back](docs/level8-v303/holding-back-solid.png) |

Some gallery highlights:

> PERFECT ATTENDANCE — PRESENT AT EVERY INSPECTION HE ORDERED
>
> EXCEPTIONAL HUMILITY — AWARDED UNANIMOUSLY BY THE SERGEANT MAJOR
>
> NO REGULATION MAY BE REMOVED WITHOUT TWO NEW REGULATIONS

Casualty policy:

> INJURY IS A FAILURE OF INITIATIVE
>
> TAKE ONE ASPIRIN / RESUME DUTIES
>
> DEATH DOES NOT EXCUSE A LATE RETURN

## Recurring construction and access issues

The previous structural audit covered the room shell and partitions but missed fitted cell skins and furniture within door approaches. This pass adds native access checks across the facility, rather than relying only on the main-route playthrough.

- Cell back walls are built even where another room adjoins the cell; an interior room boundary does not automatically generate a lower shell wall. Their exterior panelling is retained, with solid metal behind the seams. Gallery bases are also solid.
- The holding and registry gates are aligned to the actual holding corridor: centre `z=-43.2`, opening width 5m. Their earlier openings intruded into the cell-front walls at one edge. New jambs, labels and wall cuts use the corrected geometry together.
- The north reinforcement room and its gate now share the inspection platform's +1.8m floor. The open door has a level threshold instead of discharging into the elevated platform edge. [Threshold](docs/level8-v303/arena-door-threshold.png).
- Legacy desks are rebuilt with the existing furnished-desk model and placed at their actual floor height, including the command dais. Shelf fronts face the room. The archive approach is kept open by splitting its row.
- The old entrance desk obstructed the health pickup; relocating/rebuilding that desk clears it. Two remaining supplies obstructed by desks are moved into clear space within their original rooms. Old checkpoint pickup positions are reconciled after restoration, retaining their taken state and inventory/progression data.

V302's aligned room coordinates, structural union cleanup, centered monument and office dressing remain. Office placement still rejects interfering candidates; this scene contains 82 of those filing cabinets, ten additional office desks and two counters alongside the rebuilt legacy furniture. [Retained court](docs/level8-v303/court-retained.png).

## Verification

- [Access audit](docs/level8-v303/access.log): **40 gates, 600 sampled approach points**, no blocked lanes or threshold-height mismatches. All **52 authored supplies/IDs** have a connected, unobstructed collection position on the native navigation grid, with native step limits and sightlines. Actual walking through the barracks, washroom return and raised reinforcement doorway passes. The directory responds to actual E. All ten IDs and the three formerly obstructed supplies are collected through native collection functions. Compatible checkpoint restoration repairs an old obstructed pickup coordinate. [Audit data](docs/level8-v303/access-audit.json), [V302 baseline](docs/level8-v303/baseline-access.json).
- [Construction/door/cell checks](docs/level8-v303/checks.log): 877 structural-union samples, zero coplanar structural overlaps, 889 exterior wall/roof contacts, no sliver roof tiles, retained statue centring/grounding, native cabinet collision, real door speeds and E handling, scripted shutter deadlines, walking through all three barred-cell gates, checkpoint reconstruction and Floor1/Floor7 startup/update/render.
- [Full Standard live route](docs/level8-v303/live.log): normal health/ammo, native AI, both wings, gallery circuit, thermal loop, command, six timed shutters, recovery, two-phase Sergeant Major combat, actual service lift and campaign completion. The automated driver aims accurately; this does not measure human difficulty. [Victory](docs/level8-v303/live-victory.png).
- [Boss regression](docs/level8-v303/mechanics.log): stomp jumping/double stomp, bridge obstruction, melee evasion, Phase2 tell/strike/recovery, lava projectiles/cooling pools, transition, hit reactions, weapon damage, pause, three-stage death, one-time progression, checkpoint/retry and 60/10Hz simulation agreement. Boss/atlas code is retained.
- [Render comparison](docs/level8-v303/profile.json): the same court view changes from 786 to 777 draw calls and 262,215 to 277,227 submitted vertices (+5.7%). Static additions use native batching. Concurrent software-rendering timings are diagnostic, not Windows hardware FPS measurements.
- [Exact offline HTML](docs/level8-v303/offline.log): uninstrumented shipping bytes start Floor8 with outbound requests blocked, no external dependencies and no page errors. [Source verification](docs/level8-v303/source-check.log): deterministic rebuild, valid JavaScript, no shipped test hooks, shared renderer/physics and earlier floors unchanged apart from build metadata; original boss, bridges, lockdown controller, checkpoint format, IDs and campaign footprint retained.

Native browser suites finish without page/WebGL errors. The screenshots use the actual renderer with controlled cameras; the separate live route exercises normal play systems. This checks structural/access defects and the supplied views; human visual review can still find decorative seams or composition improvements elsewhere.

## Launch and scope

Download the HTML, open it in Chrome/Edge and choose **Mission Select → Floor 8 · Ceremonial Inferno**. Compatible milestones retain the existing format. The ten-level campaign order remains; the repository still contains eight playable floors and the existing Floor9 narrative destination. The boss, lava hazards, nonlinear branches and pre-boss lockdown are preserved. Broader jumping/parkour, other sprite revisions and new PA voices remain in [IGERALD](IGERALD.md).

Managed Chromium blocks direct `file://` navigation; Windows/Edge double-click launch, hardware/audio behaviour and human difficulty remain manual review. No browser/GPU configuration is changed by this build.

HTML: **56,431,507 bytes**. SHA-256: `a14fed7656a20dcf652a1a4b66ecd05753bdce95c76f31cba91eebb501d011b0`.

V299–V303 are the five newest numbered builds. V298 is retained as an additional rollback for this pass; no older build was removed. Unrelated workspace notes and root tests remain untouched.
