# V14.6B.267 — WO / Operational Collapse

Baseline: V266 Predator Escape / Engineering Return. Standalone HTML; all assets remain embedded. Floor 7 remains the existing development placeholder.

## Police Operations WO

- Keeps the approved eight-direction red-beret creature sheet and 110 HP. The shared sprite basis and exact crawler hit box remain authoritative on floor, wall and ceiling.
- Observer (100–68%): authored wall/ceiling routes, deliberate stalking, brace/vocalization before a committed pounce, exposed recovery and return to a perch.
- Coordinator (below 68%): two reserve crawlers. Another two arrive below 32%; these are the entire four-animal reserve, never an endless wave. The WO defers its pounce while a detail member is already attacking and delays idle detail members during its own attack.
- Animal (below 32%): faster ground pursuit, shorter stalking/tell, but a longer exposed recovery after the leap. Damage does not increase with each phase beyond the modest final 11-to-13 pounce change.
- Landing points are committed when the tell starts, not steered onto a dodging player. Visible tells last .9s/.65s; an attack from outside the view requires prior stalking and a longer 1.35s warning with a positional cue and rear-contact notice.
- Sustained aim can provoke a continuous authored dodge outside attack/recovery windows. A maximum of one such dodge between attacks prevents perpetual evasion from replacing combat. No invulnerability frames or regeneration.
- Every movement segment checks collision with body margins; ground pursuit reuses existing navigation, throttled when path recovery is needed. No teleporting between anchors.
- Charged LIDAR now uses its existing 12-damage campaign boss cap against this crawler-shaped boss. Other crawler LIDAR interactions remain unchanged.
- Death grants red authority and releases Exit Release even when reserve crawlers survive.

## Introduction and audio

- Approximately 12-second command-link exchange using the supplied WO/Brock lines. Player movement and firing remain available; firing on the WO starts combat immediately. Enter skips; replay introductions shorten automatically within the session.
- Speech uses readable subtitles, separate from the pickup notification queue. No synthesized speech. Boss status names its current phase and warning/recovery state.
- Positional, cached procedural effects cover scratching, movement, tell, impact, command call, pain, transition, aggression and death. A restrained low pulse starts with combat and ducks under important cues.
- `WO267.dialogue`, `WO267.returnDialogue`, `WO267.hooks.sound`, `.voice`, `.music`, and `WO_AUDIO267` are the named integration points for future authored recordings/music. No final voice recordings or external soundtrack assets are implied.

## Arena, containment and return

- Existing Command Remnant dimensions, planning island, pillars, workstations, corruption and beams retained. Added a planning map, shallow perch identifiers and three finite supplies distributed around the arena (C8 ammunition, shells and a small medkit). 33 fixed supplies overall; original ten IDs and two secrets unchanged.
- Generator blackout/startup/scream/reveal timings and V266 pursuit speeds retained. Two restrained one-shot scratching cues on the initial cave walk.
- Blast-door motor, warning indicators, final latch, three contained impacts/scrapes, then quiet. Once sealed, distant brood simulation/spawning sleeps throughout the main level rather than only while the player stands in the refuge. Reopening the door resumes simulation; no cleanup awards kills or drops.
- Existing optional geology/roster logs selectively expanded; one quarantine notice and a small workshop kitchenette add administrative normality. No new rooms or mandatory objectives.
- Return indicators change after the WO's defeat. Existing three backend guards, engineering route, service crossing and original elevator retained. Editable Ottawa/Brock exchange establishes recognition as still under review without assigning a new reward amount or tier.

## Verification

Headless Chromium/WebGL checks covered:

- Full generator/startup, sprint escape, sealing, main traversal, WO damage/death, release, engineering return and original elevator completion; replay reset.
- Sprint with a 1.2s reaction: reached refuge at full 100 health/50 armour; nearest pursuer ~5.9m at arrival. A 1.8s reaction also survived (~2.3m clearance). Walking with 1.2s reaction died before the door. Pursuit tuning was not changed.
- Complete/skip/repeat/interrupted introduction; phase thresholds fire once; four reinforcements maximum; survivor-independent release.
- Exact hit rays and all nine weapon damage paths on floor, wall and ceiling; charged LIDAR cap; surviving-hit grip; normal Level 5 crawler and brood aim evasion.
- Pounce warning, fixed landing, successful strafe dodge and recovery; feral phase ground exposure. Sustained-aim movement test visited both wall and ceiling, attacked, and moved at most .25m per 25ms step.
- Sealed impacts, sleep away from the refuge and reopening, without damage through the blast door.
- All return doors, backend connectivity, campaign inventory/ammunition/IDs/secrets, startup sequence and elevated combat.
- Finite geometry, no WebGL errors in visual captures; finite bounded audio buffers; no browser script errors in completed checks.

These checks establish scripted behavior and route reliability, not final human difficulty balance or a hardware-wide frame-rate guarantee. A first-time human playthrough remains the useful next balance check.

## Preliminary inspection / override boundaries

Before editing, traced F6_ROOMS256 and V261–266 geometry/route overrides; f6Use256/f6Flow256, sequence260/V266 brood pacing; crawler226/228 movement, pose227/229, atlas246, evasion260; weapon hit wrappers198/214/260 and crawlerBox226/basis256; bounded combatAudio221; V265 arena dressing; V266 logs/return; campaign/elevator completion and resource disposal.

Existing functioning geometry, routes, startup, shared damage, rendering, collectibles and completion were reused. Only the old Floor 6 health-threshold detail block and immediate boss toast were retired, avoiding duplicate reinforcement/intro systems. New boss behavior is guarded to `activeLevel === 6 && e.woBoss256`; the Floor 5 bridge presentation actor and ordinary crawler controllers remain intact.
