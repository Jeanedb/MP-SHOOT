# Supplied Sergeant Major art review

The WebP and manifest are unchanged from the compact runtime archive. The `frames/...png` names below are **logical frame identifiers from the manifest**, not separate PNGs included in this ZIP. Correct the corresponding cells in the source atlas/full art archive. No mirroring, repainting, alpha filtering or anatomy correction was applied.

All 128 cells were inspected in the native game renderer: eight unmirrored directions for every pose. Columns in every linked strip are front, front_right, right, back_right, back, back_left, left, front_left. The screenshot fixture deliberately positions the same boss on the island and moves the real camera around it.

| Rows | Native contact sheet | Individual full-size strips |
| --- | --- | --- |
| 0–3: idle, walks, pain | [Contact sheet](contact-00.jpg) | [Idle](directions-00.png), [walk A](directions-01.png), [walk B](directions-02.png), [pain](directions-03.png) |
| 4–7: deaths, pace tell | [Contact sheet](contact-04.jpg) | [Death 1](directions-04.png), [death 2](directions-05.png), [death 3](directions-06.png), [pace A](directions-07.png) |
| 8–11: pace impact, stomps, lava | [Contact sheet](contact-08.jpg) | [Pace B](directions-08.png), [stomp A](directions-09.png), [stomp B](directions-10.png), [lava](directions-11.png) |
| 12–15: tentacles, Phase 2 idle | [Contact sheet](contact-12.jpg) | [Tentacle A](directions-12.png), [tentacle B](directions-13.png), [recovery](directions-14.png), [Phase 2 idle](directions-15.png) |

## Corrections recommended

1. **Marching stride:** `frames/walk_a/00_front.png` and `frames/walk_b/00_front.png` both advance the screen-left boot. Redraw A or B with the opposite lead leg and coordinated opposite arm/stick motion; propagate the coherent gait through `01_front_right.png` … `07_front_left.png` in those two rows. Mirroring would swap the asymmetric uniform and stick, so runtime does not fake the missing stride.
2. **Collapse silhouette:** `frames/death_1/00_front.png` and `frames/death_2/00_front.png` remain very similar upright figures. `frames/death_2/04_back.png` also remains close to death 1's bent-over silhouette. Make death 2 visibly lose height and balance across all eight directions. `frames/death_3/00_front.png` … `07_front_left.png` are a lower seated/slumped body rather than a fully fallen corpse. A stronger final collapse would read better. Runtime holds exactly the supplied final pose at its original canvas scale; it does not stretch the corpse or substitute a standing frame.
3. **Phase 2 continuity:** the supplied `walk_a`, `walk_b`, `pain`, `pace_a`, `pace_b`, `stomp_a`, `stomp_b`, `lava`, and `death_1`–`death_3` rows have no Phase 2 counterparts with appendages. These are the exact row names needing additional eight-direction variants if tentacles should remain extended during ordinary actions/death. Current Phase 2 rests correctly on `phase2_idle`, uses all three tentacle rows for the sweep, and uses the supplied base rows for other actions. The appendages consequently disappear/retract between those action poses. This is an art continuity limitation, not a third gameplay phase.
4. **Recovery direction continuity:** `frames/tentacle_recovery/04_back.png` reduces the appendage silhouette to very short curls compared with its adjacent oblique views and `frames/phase2_idle/04_back.png`. Harmonize the degree of retraction so an eight-way turn does not make their length jump.
5. **Secondary polish:** `frames/stomp_a/00_front.png` … `07_front_left.png` already contain ground sparks during the raised-foot tell. Removing the impact burst from that row would make anticipation and landing more distinct. Compare `frames/lava/00_front.png` with `frames/lava/07_front_left.png`: the integrated plume and body breadth change noticeably. Harmonize plume scale/body bulk while preserving directional perspective. The native projectile remains a separate moving effect.

## Alpha, anchors and edge inspection

The atlas is RGBA 2560×7680; all 128 rectangles match the manifest's 320×480 grid. The [bounds analysis](asset-bounds.json) found no alpha above 24 touching a cell edge. All detected opaque bottoms end at pixel 467 (exclusive bound 468), consistent with the supplied (160,468) anchor. There is no baked checkerboard or opaque rectangular background in the native captures.

[Original-size pain/lava closeups](asset-closeups.png) were composited for inspection only. Fine stippling and small bright edge pixels remain in the supplied extraction, especially around boots and the lava plume; no large halo or cell clipping was apparent in the native review. Pain and lava change body breadth as well as pose. A hand-authored polish pass would improve temporal consistency. Preview/contact/closeup images are documentation only and are never loaded by the game.
