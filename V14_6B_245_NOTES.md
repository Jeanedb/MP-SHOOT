# V245 — Crawler Wall Attachment

V244 chose the wall-pose rotation from the player direction, testing that the head pointed toward the viewer. That criterion was incorrect for wall attachment and could leave the feet pointing away from the rock. Select the rotation from the actual wall normal projected onto the sprite basis: body-up points out of the wall and sprite feet (-V) point into it. Remove the viewer-following orientation cache.

The shared basis still drives sprite drawing, claw contacts, hit bounds and LIDAR coordinates. Ground, ceiling and combat behaviour are unchanged.

Validation: body-out/feet-in invariants for both travel directions on all four wall normals, a multi-angle sweep including near head-on views, visual review of the same first-cave pose on both north and south walls from outbound and return positions, ground/ceiling basis checks, and browser rendering across all five floors. Captures and script: /workspace/mp-shoot-v245.
