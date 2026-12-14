# Level 8 autonomous development journal

## Assignment and baseline

The new user brief in LEVEL8_AUTONOMOUS_BRIEF.md supersedes V295's Stage 1-only stopping point and grants independent design of the complete Sergeant Major encounter. Preserve V295's useful layout, Levels 1–7, existing assets and offline HTML. Mandatory: Level 7 red/gold continuity, lethal readable lava, involuntary six-door lockdown with combat and genuine failure, recovery, distinctive CONTROL boss, secrets, campaign exit. No main merge: work on branch `level8/autonomous-lockdown`; main stays e3fc1ef. Existing unrelated untracked notes/tests remain untouched.

Baseline: MP_SHOOT_V14_6B_295_LOCKDOWN_ARCHITECTURE.html. Scratch/build scripts: /workspace/mp-shoot-v296. New delivery: V296. Prior scratch /workspace/mp-shoot-v295 contains the authored room shell, continuous traversal checks, fixtures and full-map code.

## Research completed

Inspected current effective Level 8 and its late wrappers; Level 7 floor/lava/fall/checkpoint implementations (f7Lava277, fall277, safe retry), rigid blastPose278 and storage pockets, garrison red/black/brass art. Reviewed Levels 1–2 route/authorization, readable ranges and embedded Shift IC sprites; Levels 3–4 punishment/Reader encounters, charge telegraphs and environmental threats; Levels 5–6 vertical crawler/swarm/hive, finite detail budgets, readable slam targets, shared weapon hit paths, return/recognition dialogue. Read V268, V275, V284 and Visual Lab 18 reports. Reusable principles: purposeful room roles, broad circulation, mechanical mass, grounded materials, deep environmental focal points, finite coordinated pressure, clear warnings and section retries. Keep all original embedded art; no borrowed commercial media or runtime libraries.

## Design locked for implementation

- Retain the V295 disciplinary complex, folded route, 6m catwalk, relay, recovery and monumental arena. Restore rich red/black/gold selectively, using existing Garrison materials and brighter focal lighting; detail the already authored purpose blocks.
- Turn lower catwalk cavern into animated lava at -8m. Keep broad 4m-high crossing, expose two readable edge spans. Falling uses Level 7's .85s lethal fall/section retry. No precision jumping. Nav excludes hazard.
- Automatically start containment when crossing the control exit, never an E countdown. First wave closes S1/S2/S3 with deadlines initially 12/30/54s; relay pauses naturally. Leaving relay resumes S4/S5/S6 automatically with 10/23/37s. Recruit margin 1.22; hard .90. Calibrate from runtime trials. Actual rigid leaves descend ahead, seal behind, block actors/projectiles; no silent reopening. Crossing detection requires full-body clearance. Missing a window gets explicit retry. Checkpoints before lockdown, relay/final-line start, before boss.
- Opening encounter groups use existing classes. Forward defenders plus a rear pursuit detail during lockdown; no kill-count locks. Collectibles remain outside timed detours.
- Sergeant Major: an original red/gold ceremonial officer using local sprite treatment; always damageable, finite details (4), telegraphed targeted corrective zones, aimed projectile volleys, committed charges and alternate temporary lane gates. Three behavior stages Authority / Enforcement / Loss of Control. Reuse shared hit/projectile/navigation paths; no global enemy rework. Checkpoint before activation. Defeat releases actual extraction; no development bypass.
- Preserve recognition continuity: Ottawa confirms authority offline and descent to CO, no invented increased reward. Save Floor 8 completion and remaining equipment; Floor 9 is a destination hook, not an invented playable map.
- Original procedural PA/alarm/march cues, editable subtitles/voice hooks, restrained effects; no TTS or outside assets.

## Current verified state

V295 remains the last verified playable baseline. New branch/spec/journal created; implementation not yet written. No V296 success claims yet.

## Next actions

Implement V296 by replacing only the Floor 8 module and a minimal active-8 material shader guard if necessary. Preserve reusable layout/helpers. Build and syntax check. Runtime-test route, actual doors, difficulty timing, failure/retry, lava, boss telegraphs/weapons/finite pressure, collectibles, inventory and offline startup. Inspect representative captures, compare with Garrison/Lab, refine weak presentation. Commit recoverable stages locally, then push only feature branch and verify exact download. Deliver full report/map/screenshots with honest test limits.
