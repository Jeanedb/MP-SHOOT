# V269 — Operations Hive / Slam Freeze Fix

Fixes V268's rendering crash after a nearby WO impact slam. Menus remained responsive because they use DOM events, while an exception stopped the game's animation loop.

The slam inserted a camera-shake-only record into the shared blast-effect list. The explosion renderer treated it as a launcher explosion, accessed missing `chips` data and threw `TypeError: b.chips is not iterable`. The camera-only record is now explicitly tagged and excluded from explosion rendering. Its camera shake and normal lifetime remain active; ordinary launcher debris still uses the original rendering path.

The original crash was reproduced at the reported position (174.3, 13.6) during the Commander encounter. The repaired build completed 40 simulated seconds at that position with interleaved rendering. Focused live-animation tests cover repeated nearby slam effects, launcher debris, continuing gameplay updates and the pause-menu Resume button. No gameplay tuning, arena geometry, sprites, inventory or progression changes are included.

V268's previous automated checks advanced combat extensively but did not render during the short camera-effect lifetime at the failing location. This regression check explicitly combines simulation and rendering at that point.

Use the V269 file instead of the already-frozen V268 tab. The current tree retains V265–V269; older builds remain in Git history.
