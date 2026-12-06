# V14.6B.263 — Expanded Combat Ranges

- Lowers the pistol wrist crop beyond the bottom edge of the viewport to remove the visible gap beneath the arms, with room for idle bob and recoil.
- Applies expanded player ranges across all six levels: sidearm 60, shotgun 40 (existing damage falloff retained), C8 hip fire 80 / aimed 140, C6 110 and lidar 140 world units. Extends launcher flight to about 150 units and CEW to about 45. Shared range limits cover ordinary actors and wall/ceiling crawlers. Walls, doors and props continue to intercept shots. Existing damage and accuracy remain unchanged.
- Extends ranged-enemy sight and engagement distances: Shooters fire out to 70, Heavies 50, shield units 40, Commanders 50 and Grenadiers 40. Projectile lifetimes scale to reach their target instead of disappearing mid-flight. Aim tells, projectile speeds, damage and cover checks remain intact. Preserves melee awareness and scripted boss encounter gating.
- Increases ordinary Charger health from 6 to 8 without changing its movement speed.
- Extends the camera far plane on earlier floors so longer shots remain visible. Floor 6 retains its existing longer cavern view.

Validation: pistol renders and bottom-edge alpha checks at 1920×1080 and 1280×720; weapon hit/range-boundary checks on all six floors; solid-wall interception; long-distance enemy detection, firing and actual projectile damage for Shooters, Heavies, shields and Commanders; actual launcher impact at 120 units and CEW impact/control at 40 units; Charger health/speed check. Full Floor 6 retreat/containment/cavern/WO/release/elevator/replay route passed, as did lower-elevation and elevated-platform combat checks. Level 5 sabotage/forced-return/replay and Floors 1–5 render regressions passed. Browser/WebGL, JavaScript syntax and whitespace checks passed.

Retains V259–V263; older builds remain in Git history.
