# V14.6B.275 — Level 6 final review

Reviewed V274, including the Operations Atrium expansion, then validated the final V275 build. This is a stabilization and presentation pass; boss tuning, swarm timing, room layout, rewards and progression requirements are preserved.

## Fixes

- Reworked the full map with shorter room names, labels fitted and clipped to room bounds, one atrium label instead of repeated walkway labels, and markers for the two credential computers and optional stock terminal. The legend explains the new markers.
- Return guidance now points to the original entrance elevator when the player walks back into the western facility. It no longer keeps directing a player who chose the walking route toward the optional maintenance transfer.
- Raised the cavern-transit sign above the return-door opening and moved the blue-duty placard clear of the command doorway. The 53-sign sweep then reported no sign/door overlaps under the tested alignment and height checks.
- Found a second legacy decorative cavern wall crossing Lift Services at z=-2, x=60–68. Opened that section while preserving rock above and below it. The V274 service-spine opening remains intact.

## Progression and interactions

| Area | Verification |
| --- | --- |
| Campaign entry | Floor 5 continuation retains equipment, health, armour and ammunition; Floor 6 objective dispatch restores correctly. |
| Opening | Generator presentation checked; immediate blackout, motor at 2 seconds, scream at 4 seconds, lights and swarm at 4.18 seconds; repeated activation is ignored. |
| Escape | Actual Shift+W retreat and blast closure survive the controlled trial; swarm continues pursuit and remains contained after closure. |
| Annex | Fourteen navigation segments cover the spine, both wings, atrium and excavated loop; the central fissure remains outside the walkable floor. |
| Route choice | Response-only and field-support-only credentials can each authorize command access. The hub terminal denies access before a credential is recovered. |
| Optional stock | Both credentials are required; the five supply pickups spawn once. Enemy clearance is not required. |
| Doors | Nineteen return/annex doors open and close from both sides using interaction, including the new wing connections. Actual movement across the return catwalk and into the overlook passes. |
| Collection | Placement audit found a free approach within 1.25 m for every authored control, all ten IDs and all 39 standing pickups; both concealed maintenance panels and secrets are discoverable. This proximity audit is supplemented by route and interaction tests, rather than treated as proof of every possible approach. |
| Boss and release | Arena restrictions prevent bypass; the WO takes shared weapon damage; surviving crawlers do not prevent release. |
| Return | Original dispatch/stores/catwalk route remains connected; optional maintenance transfer reaches Lift Services; the original elevator completes the level. |
| Save and replay | Campaign completion and inventory persist through serialization; restart resets power, credentials, cache, transfer, swarm and boss state. |

## Combat and stability

- Nine weapon damage paths across six boss combat poses; pounce and slam warnings permit evasion; finite four-crawler reinforcement budget and staggered coordinated pressure.
- Ordinary crawler hit-grip behavior, sustained-aim evasion, cooldown, airborne damage, stable landing and one-time lethal scoring. Closed blast doors prevent aim reactions and evasive escapes through the barrier.
- Height-specific shots damage enemies below floor zero. Both elevated overwatch positions can fire at the player, take return damage and retain their platform bounds and stun behavior. Solid cliffs and floors still block fire.
- Player weapon range boundaries checked across all six floors, including aimed rifle range; ranged enemies detect, fire and damage at the extended distances. Charger health remains eight.
- Forty simulated seconds with interleaved rendering at the original slam-freeze location completed without an exception. Real animation-loop checks cover nearby slam shake, normal rocket debris, advancing gameplay and pause/resume.
- Fullscreen map pauses simulation and firing; Escape closes it. Representative cavern, generator, annex, hive and return views render without reported browser or WebGL errors. Mesh vertex data is finite; no duplicate door positions were found.

## Performance and practical limits

An 800-update controlled encounter test recorded approximately 5.1 ms mean simulation update and 7.8 ms p95, with at most four assault crawlers and 23 particles. The scene contains 508 meshes and 3,146 objects. These are headless Cloud test measurements, not a frame-rate guarantee for the player's computer. Rendering stability was tested separately.

The expanded map, supplies and routes are ready for continued development toward Level 7. Human first-play completion time, subjective audio mix, navigation comprehension and difficulty at ordinary player health still need a normal playthrough; automated and controlled high-health trials cannot establish those. The earlier proposed 8–12 additional minutes remains an unmeasured design target. Floor 7 itself is not implemented in this build.
