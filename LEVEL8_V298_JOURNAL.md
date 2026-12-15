# V298 — ceremonial inferno feedback pass

User reference: Level 7 monumental MP-crest bulkheads (both faces), red/gold banners and cavern scale, open walk-in lava channels, Level 7 ordinary steel doors, taller Level 8 ceilings, denser thermal pipes/gauges/valves/steam and less transparent grates. Ordinary doors should start closed. Add a boss island with visibly moving bridges. Preserve V297's branching macro facility, objectives, inventory, IDs/secrets, checkpoints and offline distribution. Continue on a review branch; no main merge authorized.

The previous attempts were blocked by a disconnected execution environment. On this retry the environment returned ready and shell access succeeded; V297 checkout7a5f47e is intact. Branch `level8/ceremonial-inferno` created. Existing unrelated untracked notes/tests remain untouched. No implementation had been performed during the connection failures.

## Implementation plan

- Reuse the actual Level7 ordinary door texture and monumental entrance-leaf drawing (08 stamp for this floor), with full-height frames and moving bolts. Normal room doors closed/manual; scripted containment leaves keep their timed standby behavior.
- Raise immediate arrival/public halls, court, command, thermal and boss ceilings; fill partitions and secret headers to the new roofs. Add large original Level7 MP standards, red panels, columns and cavern features, plus warmer light.
- Four open court lava channels leave a broad central crossing and perimeter routes. Boss has central island, lava moat, three visibly tilting bridges and a permanent north ramp. One bridge may lift at a time, after warning; postpone if any live actor/player is on its deck. Use height/nav/ray integration, no invisible walkable bridge after it lifts.
- Replace the thin grate with a denser steel lattice. Add closed/capped pipe circuits, bypass loops, gauge arrays, hand wheels, relief valves and restrained moving steam without filling the walking lanes.
- Validate real E door opening/closed obstruction and rendering, both objective orders, new lava falls, bridge safety/motion/navigation/rays, full live route/boss/extraction, checkpoint carry, earlier-floor source/startup and offline file. Export actual review images and report. Retain prior builds and publish only the review branch.

## Status

Research complete: located `f7EntranceArt285().leaf`, `f7Standard280()`, `f7AtmosphereArt290().door`, `blastPose278`, union shell/floor/nav, current open defaults and scene batching. V297 currently forces the generic division texture on every door; this is why merely reusing blast motion did not match the reference leaf. The new pass must change the visible leaf and physical scale too.

## Implementation and validation

Implemented the preserved macro layout with 80 surface records (69 before this pass), taller 14–30 metre public/industrial ceilings, the original Level 7 MP leaf/standard/crossbar assets, real full-height jambs and matching leaf hardware. Public entrances and ordinary doors start closed; scripted race leaves retain their necessary open standby. Command remains interlocked until warrant plus pressure; reinforcement doors remain controlled.

Four walk-in court channels and an arena moat surround a central island. Three hinged bridges rotate through 90 degrees, one at a time, with a three-second warning and actor-clearance hold. The permanent north ramp avoids stranding either side. Floor height, navigation, rotated hit rays and projectile collision track bridge state; victory lowers all bridges. Pool bottoms remain below visible liquid surfaces. Warning lips are low markings, not hidden safety rails.

Thermal grates now have 75% metal / 25% openings. Added capped pipe networks at four heights, collar/flange circuits, eight hand wheels, thirty additional gauges and six finite steam emitters. The existing lava plant and service loops remain traversable.

Found and fixed a texture-projection issue during native visual review: batching had scaled face normals below the shader's axis threshold, making thin rock ceilings appear striped. New Floor 8 batches normalize transformed normals, and horizontal rock roofs use the existing XZ projection. Combined each leaf's moving bolts/bars into two meshes, reducing the same new court view from 705 to 587 calls before the final isolated sample. Corrected east bridge triangle winding and update its bounds as it rises.

The first QA attempt lost the test-only movement helper after its intentional page reload; reinjecting it fixed the test harness. A bot goal threshold also waited at a rounded navigation-grid endpoint; restored the established 0.65m arrival tolerance. These were automation issues, not changes to game controls. The completed suites use actual movement and E interactions without unlocking all doors.

Passed native normal-wing traversal and reverse objective order; closed-door operation; safe milestones, actual browser save/reload/Continue and intentional restart; thermal rails/fall; all ten ID positions and two secret traversals; startup/render of Floors 1–7; actual court and boss lava falls/retries; bridge actor clearance, pause, alternation, floor/nav/rays and victory restoration; rigid-leaf deadline/full-body/crushing cases; shared weapon damage and bounded CEW; full Standard C8 route, six shutters, boss and actual service lift. Final Hard route, images and exact offline startup are recorded in the report/logs when complete.

Source preservation check: earlier content byte-identical after normalizing title/version metadata and the one material-enable guard extended from Floor 7 to Floors 7/8. Reproducible output, syntax check and absence of shipping hooks verified. V297 geometry checkpoints are rejected by the new build marker; original campaign handling is retained. No merge to main authorized or performed.

Final review: Standard and Hard complete through the actual service lift. Hard boss finish 100 HP / 17.65 armour / 94 C8 rounds; four finite reserves. Native image review exposed four legacy opaque floor decals that crossed the new arena moat despite correctly lethal physics. Removed those decals and old crossing stripes, added a no-cover regression assertion, and separated gauge faces from their metal rims. These final edits affect drawing only. Final file source/hash, native visuals, hazard/bridge checks and exact offline startup are rechecked on the delivered artifact.
