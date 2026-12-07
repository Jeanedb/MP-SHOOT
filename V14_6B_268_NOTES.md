# V268 — The Operations Hive

V267 baseline; boss-focused update. The playable floor remains 36 × 38 metres. Levels 1–5, the generator, sprint escape, blast-door containment, cavern traversal, red authority, Exit Release, engineering return and original elevator progression are retained. The approved WO/crawler sprite sheets and all embedded media remain unchanged. Floor 7 remains the existing development placeholder.

## Diagnosis and behavior changes

V267 forced the WO back to a perch after every pounce, strongly favored alternating surfaces, and inserted recovery after relocation. It combined .9s stalking, 1.05s/1.25s landing recovery and a 1.2s transition pause with early ground movement slower than the player's walk. Details inherited ordinary crawler distance limits and a 2.4s initial cooldown. The WO refused to attack while a detail crawler was attacking; idle details were held back during its attacks. They took turns rather than coordinating.

V268 replaces those controller definitions instead of stacking another boss state machine. There is no compulsory retreat after every attack. The WO follows a landing with ground pursuit and short melee chains, then changes elevation for a useful attack angle. Cached navigation routes around the existing island and pillars. Movement between anchors stays continuous and checks body margins.

Five behaviors are implemented: overhead pounce, sustained ground pursuit, telegraphed melee chains, localized impact slam, and rapid repositioning/coordinated assault. Moving around the perimeter can provoke a bounded predictive intercept. Its destination is fixed during preparation; it never homes onto the player throughout the leap.

| Tuning | V267 | V268 |
| --- | --- | --- |
| Boss health | 110 | 110 |
| Detail health | 7 | 7 |
| Phases | Observer / Coordinator / Animal | Hunter / Commander / Beast |
| Thresholds | 68% / 32% | unchanged |
| Boss ground speed, phases 1/2/3 | 2.8 / 2.8 / 4.1 | 4.4 / 4.65 / 5.05 |
| Surface travel speed | 4.5 / 4.5 / 5.4 | 6.2 / 6.7 / 7.0 |
| Post-relocation recovery | .55s, then stalking | .10s acquisition; no separate idle recovery |
| Post-pounce recovery | 1.05 / 1.05 / 1.25s | .65 / .58 / .78s |
| Visible pounce preparation | .90 / .90 / .65s | .66 / .60 / .54s |
| Slam warning | absent | 1.0s plus committed descent |
| Ground melee preparation | absent as a distinct boss attack | .52 / .49 / .45s |
| Full / repeat introduction | 12.3 / .85s | 5.3 / .40s; Enter or shooting still skips |

The Hunter mixes elevations and ground chains. The Commander keeps attacking alongside its detail and can take an overhead position during tasking. The Beast stays primarily on the floor, pursues faster and exposes itself more often. Offscreen attacks use longer warnings. A two-strike melee chain has a longer recovery. Existing weapon damage and the V267 LIDAR boss cap are retained; no new armor, regeneration or invulnerability was added.

## Assault crawlers and Operational Tasking

`assault268` is a local behavioral profile, not a new enemy class. Ordinary crawlers keep their prior AI. Assault crawlers reuse sprites, seven-point health, hit boxes, damage/death, surface movement and evasion. They are immediately aware, visibly emerge for .75s, close distance, reacquire quickly and pursue around obstacles. Ground speed is 3.35 versus the regular crawler's 2.55; ordinary assault recovery is .53s.

Two reserves are triggered at each threshold, with a total pool and live maximum of four. Dead reserves consume the pool. Nest choice avoids spawning within six horizontal metres of the player; an unsafe remaining nest can reduce the number deployed. Recognizable openings light and sound during emergence.

Operational Tasking lasts 4.5s with a nominal 9.5s interval, activates only with living reserves, and uses editable military commands plus creature audio. It refreshes targeting, removes hunt delays, briefly speeds pursuit and tightens attack opportunity/recovery. The Commander can reposition overhead while the detail advances from differing approach roles. No reinforcements are created by repeating tasking.

Fairness limits permit the WO and one crawler to commit together, with .3s commitment staggering and a .42s minimum between this encounter's contact-damage events. Recovery and emergence warnings are retained. Killing the WO does not require killing survivors; red authority and Exit Release still unlock immediately.

## Arena and presentation

The lower command floor keeps its island, structural cover, cabinets, displays and distributed supplies. A tidy desk adds a lamp, coffee, paperwork, telephone, chair, nameplate and task folder. The entrance has ordinary personnel-allocation signage above the doorway.

The original 6.5m ceiling is breached into an irregular vault reaching roughly ten metres. Surviving tiles frame the opening; raised girders, natural rock, calcified ribs/support growth, tendrils, four nests and abandoned husks establish the upper habitat. Wall and ceiling anchors use these spaces. New dressing stays out of the main floor lanes.

Four local nest structures pulse more strongly in later phases. Selected fixtures flicker, one fails, limited emergency amber/red appears, and dust and damaged-terminal sparks increase. These are cosmetic changes, not moving collision barriers. The floor remains readable. Readiness displays show 247 biological assets and 100% readiness, then change to **MINIMUM MANNING NO LONGER MET** after defeat. An older perch label that overlapped the display was removed.

Pounces and slams have fixed ground warning markers; the slam has a 2.4m local damage radius, dust, heavy impact and restrained camera feedback. Markers disappear after the event. Boss warning sounds receive priority in the existing bounded positional audio pool. Subtitle commands, movement/landing cues and escalating procedural pulses are implemented. Final voice recordings and an industrial-metal soundtrack are **not** included; `WO267.hooks.sound/voice/music` remain integration points, and dialogue/tuning live in `WO267` / `HIVE268`.

## Running-game verification

Headless Chromium/SwiftShader ran the game and its AI, physics, rendering and weapon functions. These were not static-only checks.

One controlled 40-second stationary-target sample per phase produced:

| Phase | WO attacks: before → after | Largest attack gap | Ground time: before → after | Detail attacks |
| --- | --- | --- | --- | --- |
| 1 | 5 → 16 | 8.48 → 3.70s | 8.93 → 24.80s | 0 → 0 |
| 2 | 5 → 14 | 8.48 → 4.63s | 8.53 → 21.35s | 9 → 43 |
| 3 | 11 → 19 | 5.60 → 2.45s | 36.00 → 38.48s | 7 → 48 |

The measuring target had inflated health and did not fire; this measures pressure, not survival difficulty. New counts include committed melee/slam attacks, which V267 lacked. Full values and conditions are in [the validation data](V14_6B_268_VALIDATION.json).

Additional checks passed:

- Simultaneous boss/detail commitments, repeatable tasking, four-reserve limit, clean restart and the shortened/skippable/interrupted introduction.
- Avoiding committed pounces and slams by moving during their warnings; maximum sampled airborne displacement .45m per 25ms step, with no anchor teleport.
- Exact hit rays and nine weapon damage paths on floor, wall, ceiling, pounce, slam and reposition poses.
- Original approach and arena navigation, complete generator/escape/main-route/boss/release/backend/elevator traversal, all return doors, inventory/ammunition/save state, ten IDs and two secrets. Fixed supply count stays 33.
- Normal Level 5 crawler surviving-hit grip and sustained-aim evasion, brood evasion, lethal scoring, startup sequencing and containment.
- The unchanged escape still requires sprinting: 1.2s and 1.8s reaction sprint trials survived; the walking trial died before the door.
- Finite meshes, warning visibility/cleanup, post-death readiness display and no browser/WebGL errors in completed checks.

Scripted live-weapon trials used normal health/armor, collision, C8 bursts and reloads. Boss focus won in ~22.2s using 115 rounds; detail focus won in ~27.4s using 141. A 105-round start won in ~22.3s after collecting the existing finite arena ammunition. These scripts track targets precisely and follow planned sprint routes; their zero-damage wins are a limitation of automated difficulty evaluation, not a claim that first-time players will find the fight easy or hard.

## Performance, corrections and remaining balance

A late-development 800-update sample with four reserves averaged 2.13ms per update (95th percentile 2.60ms), peaking at 23 particles. This excludes rendered-frame cost and is not a Windows/hardware-wide FPS result. Four nest transforms animate without creating new meshes each frame; effects and audio use bounded pools and cached textures/buffers. There are no new runtime libraries, downloads or services.

A full-route regression caught overhead solids blocking the engine's two-dimensional navigation raster. Upper sections now use the existing ray-only collision path: shots and airborne movement still encounter them at the correct height, while the original ground route stays open. Cosmetic-marker hiding was also checked against the renderer's actual visibility flag.

Human balance remains open. Continuous sprinting with accurate fire is strong; the next human pass should assess intercept readability, overhead tracking, tasking pressure, supply access and reload windows. Tune these before raising health. Full manual replays of Floors 1–4, listening/mixing review on target speakers, and target-hardware frame-rate profiling were not performed. No full-destructibility system or final authored soundtrack is claimed.

HTML size: **49,310,175 → 49,332,205 bytes**, an increase of **22,030 bytes (~0.045%)**. All original embedded media payloads are retained.

## Recoverable development checkpoints

The stage builds are preserved in Git history. They are intermediate development states; the navigation/visibility corrections and final regression results belong to the current build.

| Stage | Commit |
| --- | --- |
| AI diagnosis/aggression | `1b569b6` |
| Hive architecture | `393d282` |
| Coordinated tasking | `74bd2fb` |
| Presentation / late corrections | `2a785f2` |
| Final validation and reporting | current V268 release commit |

Recover a stage with `git show COMMIT:MP_SHOOT_V14_6B_268_OPERATIONS_HIVE.html > stage.html`. The current tree retains V264–V268; older files remain in history.
