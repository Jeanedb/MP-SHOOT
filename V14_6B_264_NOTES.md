# V14.6B.264 — Cavern Structures / Organic Growth

- Replaces the three dark rock-material infection silhouettes in Floor 6 with rounded, textured tissue clusters, visible veins, branching tendrils and subtle local pulsation. Moves the annex patch off the window onto a solid wall.
- Supports the annex and geological monitoring building with continuous foundation slabs, concrete piers, ground-reaching spread footings, steel beams and cross-bracing. Adds brackets beneath the small balcony. Structural collision is limited to weapon/visibility rays below the walkable floors, avoiding false obstacles inside the rooms above.
- Adds framed manual utility doors, headers, thresholds, lighting strips and signs at the hub/overlook boundary, pump/crossing boundary, catwalk/annex entrance and annex balcony. Doors operate from both sides without keys or combat-clear requirements. Pump-side geometry and door height follow its lower floor.
- Carries forward V263 weapon ranges, projectile lifetimes, Charger health and pistol-arm positioning.

Validation: representative growth/support/transition renders and browser/WebGL checks passed. All four new doors opened and closed through normal interaction from both sides, with closed-door occlusion and open-door clearance checked at their actual elevations. Confirmed the support footings reach the cavern floor, shots hit the supports below, and the room remains walkable above. All three growths animate around their own local anchors. Full Floor 6 retreat, containment, cavern traversal, sloping catwalk movement, WO/release/elevator and replay route passed. Campaign carry, secrets, map pause and save/resume passed. Lower-elevation and elevated-position combat passed. All-six-floor player range boundaries, enemy projectile reach and Charger health checks passed. JavaScript syntax and whitespace checks passed.

Retains V260–V264; older builds remain in Git history.
