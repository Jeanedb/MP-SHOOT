# V296 — Authority Relieved

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

Level 8 is implemented through actual Sergeant Major defeat and service-lift departure. V295's useful architecture is retained and fitted out, with lethal lava, automatic containment, combat, recovery, original boss artwork, checkpoint failures, secrets and campaign completion. This is a complete review candidate on `level8/autonomous-lockdown`; **main remains V295 and has not been merged**.

[Standalone HTML](MP_SHOOT_V14_6B_296_AUTHORITY_RELIEVED.html) · [Labelled blueprint](docs/level8-v296/blueprint.png) · [Original assignment](LEVEL8_AUTONOMOUS_BRIEF.md) · [Development journal](LEVEL8_AUTONOMOUS_JOURNAL.md) · [Editable source and test instructions](tools/level8_v296/README.md)

## Creative concept

The Sergeant Major controls movement, formation and procedure. The level first presents those rules through processing desks, holding cells, inspection barracks and a formal assembly hall. Once Brock refuses to remain stationary, the institution becomes a weapon: it revokes movement authority, shuts successive barriers and deploys personnel into the escape route. A hydraulic pressure conflict gives the player a believable pause rather than another terminal-started countdown. Breaking containment exposes the Sergeant Major's increasingly personal attempt to restore control.

The final fight develops that idea through marked corrective sectors, alternating lane closures, finite inspection details and, finally, committed charges. Defeat removes local authority and releases the descent toward the Commanding Officer. Ottawa records the result without granting Brock an invented promotion or improved reward.

## Layout and visual identity

The folded route occupies approximately x −14 to 228, z −18 to 86. It changes direction, elevation, enclosure, lighting and room purpose. The V295 union shell, room dimensions, ramps, arena cross-axis and extraction spaces remain the foundation; this is not a replacement map laid over an abandoned prototype.

| Area | Purpose and architectural treatment |
| --- | --- |
| Transfer vestibule / Movement Control | Arrival lift, clerical desks, monitors, paperwork and first opposition; establishes revoked authority. |
| Corrective Holding | Four cells, security thresholds and optional exploration; narrower scale before the assembly hall. |
| Inspection Barracks | Optional institutional green pocket with bunks, pillows, boots, lockers and a reserve-panel secret. |
| Disciplinary Assembly | Taller red/black/gold chamber, raised north command platform, ramp, banners and elevated fire. |
| Containment Control / Observation | Pressure instruments, status displays, supply issue and a view of the machinery route; untimed preparation. |
| Containment corridor / Hydraulic Machinery | First two moving blast barriers, closed hydraulic cylinders, collars, gauge faces, concrete and exposed machinery. |
| Ascent / emergency catwalk / descent | Broad 6 m deck at +4 m; actual lava at −8 m, marked damaged rail spans, rock ceiling formations and a closing elevated barrier. |
| Emergency Relay | Brief safe pressure conflict, supplies and section checkpoint; leaving automatically resumes containment. |
| Final containment / defensive line | Remaining three barriers, forward defenders and a clear turn into the final straight. |
| Failure / Recovery / SM office | Alarms subside, containment reports success despite failure, supplies and optional office/secret exploration. |
| Final approach / The Final Inspection | Pre-boss checkpoint, full-body arena entry, tall command chamber, north platform, central structures and side circulation. |
| Reinforcement pockets / Extraction | Identifiable reserve entrances; locked exit becomes the actual service-lift departure after victory. |

Ceremonial spaces reuse Level 7's red panels, black metal, brass/gold structural bays and blast-door language. Institutional green, concrete and rock interrupt the palette where their functions warrant it. The machinery is metal with closed ends and collars; light fixtures retain opaque backs and physical hangers. Hardware moves with rigid leaves rather than stretching. Signs sit against surfaces or physical headers. The lava cavern provides a different depth and warm focal light beneath the deck.

Representative frames were inspected against the actual [Level 7 reference](docs/level8-v296/reference-level7.png) and [Lab 18 reference](docs/level8-v296/reference-lab18.png). Level 7 supplies the ceremony and material continuity; Lab 18 is a reference for grounded machinery, readable surfaces and a strong environmental focal point. These comparisons inform the review; they do not establish an objective commercial-art quality score.

## Combat and supply progression

Sixteen initial enemies use the existing Shooter, Flanker, Charger and Shield classes. Seven opening guards cover processing, holding, assembly and control. Five first-half roles combine forward hydraulic/catwalk opposition with a rear Charger. Four second-half defenders contest the relay exit and final line. Lockdown groups activate with their section. No mandatory kill count forces the player to stop under a timer.

The timed route has an issued C8 and finite ammunition before its trigger, including for a depleted sidearm-only campaign loadout. Intake and holding supplies support early exploration. The relay offers health/ammunition; recovery offers health, armour, C8 ammunition, a shotgun and shells. Optional arena supplies support repositioning. Existing weapon quantities and pickup rules are reused; there is no infinite refill or compulsory secret weapon.

The pace is deliberately exploration → resistance → containment A → relay pause → containment B → recovery → boss → quiet departure. Optional detours and most IDs sit before or after the timed sequence. Surviving ordinary enemies can be left behind; closing barriers physically separate them from the player.

## Lava and physical containment

The lower hydraulic cavern contains the existing animated lava material at y −8.03. The catwalk is at +4 m: a fall has a visible descent before the established lethal lava consequence, regardless of armour. Two marked exposed spans run along x128–136 on the deck's north/south edges; the remainder retains physical rails. The deck needs ordinary movement, not precision jumping. Navigation excludes the lava floor. Enemies entering the hazard receive world damage.

Containment starts involuntarily when Brock crosses the control exit around x111.5. The player never presses E to start a race. The six full-height security leaves reuse Level 7's rigid `blastPose278` translation and steel appearance. Warning lamps, PA text, alarms, status changes and visible descent communicate the event.

| Barrier | Position / direction | Standard deadline from section start | Recruit | Hard |
| --- | --- | ---: | ---: | ---: |
| S1 | x128, east into hydraulics | 12 s | 14.64 s | 10.8 s |
| S2 | z14, south toward ascent | 24 s | 29.28 s | 21.6 s |
| S3 | x116, west on elevated deck | 42 s | 51.24 s | 37.8 s |
| S4 | z42, south out of relay | 10 s | 12.2 s | 9 s |
| S5 | x104, east into final line | 19 s | 23.18 s | 17.1 s |
| S6 | x128, east into containment failure | 29 s | 35.38 s | 26.1 s |

These are absolute deadlines for each half, not extra time awarded on approaching a door. Later leaves begin visible descent after the preceding threshold is crossed. Body clearance uses 1.85 m, matching shared collision; passing requires the whole body to clear the plane. A crossing resolved on the deadline frame succeeds before failure is evaluated.

Crossed leaves seal behind. Closed leaves block bodies, sightlines and actual enemy projectiles. A caught ordinary enemy can be crushed once. Missing a window freezes the section while the leaf finishes its final 0.65 s physical seal, then presents an explicit retry. Retry restores that section's inventory, actors, pickups, shutters and untimed starting position. It does not silently reopen a failed door during play.

After S3, descending into the relay stops the clock and records a checkpoint. Leaving its far exit automatically starts the second half; S4 rises over 1.2 s as it becomes the next closing threshold. After S6, containment fails, alarms reduce, the recovery route opens and the boss approach is released.

## Sergeant Major: The Final Inspection

The boss uses original eight-pose red/gold ceremonial officer artwork, embedded in the standalone HTML. His recognizable uniform and pace stick replace the early procedural placeholder. He spawns clear of the central console, faces the player, uses the existing shared damage/projectile/navigation paths and has a local three-stage controller. The imported art's head and body have an appropriate ray hitbox.

| Stage | Trigger | Behavior |
| --- | --- | --- |
| AUTHORITY | Entry, 96 HP | Targeted corrective sectors and aimed volleys; temporary lane restrictions establish control. |
| ENFORCEMENT | Below 68% health | Two finite inspection reserves enter from identifiable pockets; pressure increases. |
| LOSS OF CONTROL | Below 32% health | Two more reserves, shorter recovery, faster movement and committed charges. |

- Corrective sector: 6.2 × 7.2 m, targeted on the player's current position with 1.7 s warning. Standing inside takes 16 damage; moving outside avoids it. Targeting covers the arena's outer wings as well as the centre.
- Aimed volley: three dodgeable projectiles, 1.2 s tell, existing projectile collision and positional combat sound.
- Charge: 1.05 s warning, fixed endpoint, approximately 7.2 m maximum over 0.9 s, one 20-damage contact. Collision and terrain checks prevent passing through cover or climbing invalid edges.
- Lane gates: telegraphed, temporary and alternating. Side aisles remain open. A leaf avoids closing directly onto the player. Both lanes are never intentionally locked together.
- Reserves: four total, delivered in pairs by phase; no endless spawning. Spawns require distance from the player.

The boss is always damageable. There are no mandatory IC shield relays or invulnerable stage transitions. A Level-8-only compatibility wrapper suppresses the older IC relay trigger below 18 HP while retaining the shared weapon/death routine. CEW disruption is capped at 0.6 s instead of freezing the local controller indefinitely.

Defeat cancels active attacks/projectiles, freezes surviving reserves, opens arena/extraction gates, changes control displays and confirms Ottawa's message. Boarding and operating the service lift records Floor 8 completion and remaining inventory. Floor 9 is an explicit narrative destination, **not a playable level supplied by this build**. There is no development-release victory bypass.

## Secrets, IDs and personality

| Secret | Entrance / contents |
| --- | --- |
| Barracks inventory reserve | Panel at (17,28), interior (17,31); heavy armour. |
| Recovery maintenance reserve | Panel at (150,52), interior (150,49); LIDAR cell. |

| Lost ID | Position | Area |
| --- | --- | --- |
| 1 | (3,−3) | Transfer vestibule |
| 2 | (20,6) | Movement Control |
| 3 | (20,25) | Barracks aisle, clear of bunks |
| 4 | (42,−12) | North holding cell |
| 5 | (52,9) | South holding cell |
| 6 | (68,15) | Assembly south bay |
| 7 | (99,14) | Hydraulic observation, before lockdown |
| 8 | (150,74) | Sergeant Major's office |
| 9 | (198,76) | Arena corner, available after victory |
| 10 | (224,55) | Extraction north side, outside cabin |

Neither secret is needed to finish. Existing ID/secret tracking and campaign persistence remain in use. Desks, personal storage, inspection records and strict reserve labels make the facility inhabited. Procedural absurdity appears in movement authority being revoked, shortfalls being reportable before death, failed containment remaining “fully functional,” and Brock treating damage as an inspection finding. His confidence remains intact; the humour is tied to institutions and consequences.

## Assets and technical changes

New assets/features are the original transparent Sergeant Major sheet; local eight-pose loader; room dressing and warning overlays built with existing primitives/textures; automatic containment plans; local boss controller; lava/retry integration; completion; and editable audio/subtitle cues. The sheet is 1774 × 887 RGBA, 1,287,914 bytes. Runtime extracts normalized 448 × 448 pose textures. The simple fallback is used while the embedded sheet decodes.

Audio reuses the game's tones, noise and positional combat system, with restrained procedural cadence, alarms and door impacts. Named `mpshoot:level8` events expose voice/music hooks. Subtitles implement the announcements. Final recorded voices, a newly composed metal soundtrack and human audio-mix approval are not included.

No new engine, framework, online service or runtime library is introduced. The V295 source preceding the Floor 8 module is byte-for-byte preserved after title/version normalization. Guarded wrappers for enemy updates, boss damage/death/rays and lava collision activate only in Floor 8. Existing geometry batching is reused; moving doors, hardware and warning elements remain dynamic. The editable builder keeps these changes recoverable outside the large HTML.

The final HTML is **51,285,247 bytes**, up **1,745,202 bytes (3.52%)** from V295, largely original embedded art. SHA-256: `a095ceb32d04c0cd1bac97de270f65f825e92fff10608d7e173bf38bc08226c8`. A clean rebuild from the packaged source reproduces it.

## Validation and evidence

Tests run the actual game in headless Chromium with software WebGL. Their in-memory test hook is not shipped. Boundary tests deliberately manipulate state to isolate behavior; the live suite uses actual movement, C8 shots, bursts, reloads, normal health and live AI with a planned route and accurate aim. No human playthrough is claimed.

| Evidence | Result / limits |
| --- | --- |
| [Final Standard combat run](docs/level8-v296/standard-combat.log) | Full opening route, both timed halves, actual C8 boss kill, four reserves, actual lift and campaign completion on the final gameplay revision (the later changes only resize and space the small-screen boss HUD). Finished boss with 100 HP, 26 armour and 91 C8 rounds. |
| [Hard run](docs/level8-v296/hard-combat.log) / [Recruit run](docs/level8-v296/recruit-combat.log) | Full live routes and extraction passed during refinement. Hard boss finish: 78.5 HP / 0 armour; Recruit: 100 HP / 41.5 armour. These preceded the final small body-clearance/perimeter-target refinements; final boundary checks and final Standard cover those changes. |
| [Hazard checks](docs/level8-v296/hazards.log) | Actual walking off an exposed span causes lethal fall and safe retry; protected rail retains player. Corrective hit/evasion, phase/reserve cap, below-18-HP compatibility and all six rigid barriers pass. |
| [General QA](docs/level8-v296/qa.log) | B timeout/resource/actor restoration, map/pause clock freeze, depleted-loadout rifle, actual projectile blocking, eight damage profiles, bounded CEW effect, ten IDs, two real secret traversals, earlier-floor startup/render, carry/save/reload and external-request-free launch pass. |
| [Final boundary checks](docs/level8-v296/edgecases.log) | Physical seal before failure, full-body deadline-frame success, one enemy crush score, unobstructed boss reveal/head ray, outer-wing targeting pass. |
| Source/syntax checks | JavaScript parses; pre-Floor-8 source preserved after metadata normalization; no shipping test hook; embedded textures and custom mesh vertices finite. |
| Exact uninstrumented HTML / offline requests | Started and rendered with every external request blocked: zero external requests and no page/WebGL errors. Managed browser policy prevented direct `file://` validation; Windows/Edge local-file launch remains human verification. |

The difficulty runs show achievable routes under an accurate automated player, not a guarantee that deadlines suit first-time humans. Eight damage profiles passing does not mean eight complete boss fights were played. Earlier-floor startup/render plus preserved source is regression evidence, not a new full playthrough of all seven floors.

Representative arena samples with software WebGL varied from 3.77 to 31.47 ms average render time over ten frames / 292 draw calls, with 1,861 authored objects, five custom surface meshes, 17 actors at initial boss reveal and eight loaded boss frames. The 31.47 ms sample occurred during capture work; a subsequent final capture measured 23.71 ms. The checked-in [visual log](docs/level8-v296/visual.log) records its own run rather than implying stable performance. A preceding isolated static-batching experiment reduced one chief-view sample from 229 to 216 calls and 2.85 to 2.34 ms. These variable software-rendering samples are diagnostic, not target-hardware frame-rate promises. The authored encounter ceiling is 21 actors including all initial guards, boss and four finite reserves; dead actors may remain in the array.

### Representative renders

These are actual runtime renders from staged camera/encounter poses, not a claimed continuous gameplay recording. The warning image stages a specific corrective attack for readability.

| View | Evidence |
| --- | --- |
| Movement Control | [Processing room](docs/level8-v296/movement-control.png) |
| Formal assembly | [Assembly](docs/level8-v296/assembly.png) |
| Physical closing barrier | [Shutter](docs/level8-v296/closing-shutter.png) |
| Industrial/lava contrast | [Catwalk](docs/level8-v296/lava-catwalk.png) |
| Boss reveal | [Sergeant Major](docs/level8-v296/sergeant-major.png) |
| Targeted corrective attack | [Warning sector](docs/level8-v296/corrective-sector.png) |
| Smaller viewport | [1024 × 768 HUD](docs/level8-v296/hud-1024.png) |
| Whole route | [Labelled blueprint](docs/level8-v296/blueprint.png) |

## Twenty-category quality review

This table separates implemented corrections from judgements that still need a human player. It is not a set of invented numerical ratings.

| Category | Assessment and correction | Human review focus |
| --- | --- | --- |
| 1. Architecture | Reused continuous shell; varied room heights, ramps, platforms, folded route and cross-axis arena. | First-time orientation and whether optional spaces warrant more scale. |
| 2. Visual identity | Discipline expressed through enclosure, symmetry, inspection architecture and pressure machinery. | Distinctiveness over an entire session. |
| 3. Level 7 continuity | Original red/black/brass vocabulary, blast poses, lava consequence and campaign carry retained. | Strength of escalation rather than repetition. |
| 4. Red/gold palette | Strong ceremony; green/concrete/rock pockets interrupt monotony. | Brightness and contrast on the user's monitor. |
| 5. Atmosphere | Authority announcements, mechanical changes, lava depth and quiet recovery produce contrast. | Sustained tension and audio feel. |
| 6. Combat variety | Existing roles, elevation, pursuit, timed defenders, targeted boss attacks and finite details. | Whether opening groups need more surprising combinations. |
| 7. Pacing | Two pressure halves with a real relay pause; optional exploration outside the clock. | First-run time pressure and recovery length. |
| 8. Exploration | Barracks, cells, observation, office, two reserves and ten IDs. | Whether rewards are discoverable without becoming obligatory. |
| 9. Lava environment | Deep animated pool, machinery ribs, rock formations, broad elevated crossing and marked exposure. | Focal lighting and distance readability. |
| 10. Lava function | Actual fall/death/checkpoint and protected-edge collision tested. | Comfort with the marked exposed spans. |
| 11. Lockdown | Involuntary start, rigid six-leaf progression, body-aware deadlines, physical failure seal and retries. | Forgiveness for imperfect aim/navigation. |
| 12. Storytelling | Processing, restriction, pressure failure and final inspection are expressed through spaces and actions. | Whether the facility's purpose reads without reading every sign. |
| 13. Humour | Administrative classifications, reserve policies, denied maintenance and confident Brock replies. | Timing and avoiding announcement fatigue. |
| 14. Sergeant Major | Controls circulation first, then personally attacks; original uniform/pace stick and degrading procedure. | Character presence, silhouette and eventual voice delivery. |
| 15. Boss quality | Three stages, avoidable tells, finite reserves, no invulnerability; reveal and perimeter exploit corrected. | Enjoyment, attack cadence and balance with other loadouts. |
| 16. Audio | Procedural warnings/cadence and existing combat audio; named voice/music hooks and subtitles. | Speaker mix; recorded VO and soundtrack are later polish. |
| 17. Stability | Runtime retries, collision, completion, saves, syntax and guarded regressions pass. | Longer sessions and browser-specific behavior. |
| 18. Performance | Existing batching reused after measurement; finite actors; cached displays; modest distribution increase. | Actual Windows/Edge GPU frame pacing and thermal behavior. |
| 19. MP Shooter consistency | Shared weapons, enemy classes, controls, progression, IDs, secrets, humour and offline distribution preserved. | How the new officer artwork sits beside the older sprites. |
| 20. Overall experience | Complete exploration → escape → confrontation → departure arc with no known blocking defect. | Human creative approval and fun; automation cannot settle this. |

## Remaining limits and recommendations

No known critical or progression-blocking defect remains in the tested route and isolated checks. The candidate is ready for human creative review. The most useful next pass is one first-time Standard run without route knowledge: note missed turns, remaining ammunition, any unread warning and whether the relay pause feels earned. Adjust deadlines from that evidence before adding extra rooms or enemies. Then try a carried campaign loadout and preferred weapon, because the full fights used C8.

Direct local-file startup on the user's Windows/Edge setup, target-GPU performance, long-session stability, actual speaker/headphone mix and subjective fun remain unverified here. Optional future polish includes recorded Sergeant Major/Ottawa voices, bespoke music and more directional officer animations if movement makes the frontal sheet conspicuous. Floor 9 itself remains a separate assignment. These limits do not hide a missing lockdown, hazard, boss, retry or extraction mechanic.

## Changed files and commits

- New playable V296 HTML; V295 remains the reproducible input and stable main build.
- `assets/level8/sergeant-major-sheet.png`: original artwork.
- `tools/level8_v296/`: builder, editable modules, five runtime/visual suites and instructions.
- `docs/level8-v296/`: blueprint, representative renders, references and test logs.
- `LEVEL8_AUTONOMOUS_BRIEF.md`, `LEVEL8_AUTONOMOUS_JOURNAL.md`, this report and branch README.
- Retired only the V291 numbered HTML from this branch to retain V292–V296, following the existing five-build policy. Historical notes, Lab18 and earlier Git history remain available.
- Unrelated pre-existing untracked notes/tests were not staged or changed.

| Commit | Purpose |
| --- | --- |
| `bc2e186` | User brief, research and implementation journal checkpoint. |
| `a504666` | Complete functional Level 8, original boss sheet and core mechanics checkpoint. |
| Final branch HEAD, “Package V296 review candidate, source and validation evidence” | Last timing/collision/perimeter refinements, reproducible source, evidence and reporting. The containing commit identifies this report without a self-referential hash. |

Only the dedicated branch is published. The brief explicitly reserves main-branch merging for later authorization.
