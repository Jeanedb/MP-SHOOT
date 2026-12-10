# Level 6 Visual Lab 07 — connected biological growth

[Download Lab 07](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_07.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 restores the original V282 scene, including its original biomass geometry. The normal game download remains unchanged.

## Changes from Lab 06

- A continuous uneven tissue surface replaces Lab 06’s separate shell-shaped membranes. Its broad folds blend together, with branching veins following the surface and existing breathing animation.
- One tapering throat has folds running into its depth. The separate concentric tube rings are removed.
- A broad adherent tissue strip follows the drilling boom in place of coil rings.
- Small irregular puddle surfaces sit inside damp gravel patches. Work-lamp highlights move with the viewing angle; their placement makes them easier to see from the chamber approach.

Lab 05/06’s standing-light atmosphere, varied materials and machinery fittings are retained. No new lights, colliders, navigation obstacles, enemies or interactables are added. The terminal and retreat route remain available. [Lab 06](LEVEL6_VISUAL_LAB_06.md) is retained separately.

## Scope and limits

The new tissue replaces selected original mass, throat, lobe and vein meshes only while the experiment is enabled. Original roots and peripheral growth remain. This is procedural retro geometry rather than a sculpted asset. The throat remains a shaded recess, not an explorable passage. Puddles reflect approximate work-light highlights and a small environment tint; they do not mirror the scene. Shadow proxies and the other rendering limits from Lab 05 remain. Target-hardware performance needs review before wider adoption.

## Validation

JavaScript syntax and browser/WebGL checks passed. Added detail objects have collision disabled. F8 restores the original framebuffer at a frozen scene time. Approach/terminal navigation, generator blackout, motor, scream and crawler reveal checks pass. A view elsewhere on Floor 6 remains identical in either mode, and Floor 7 disables the lab. Visual review includes the chamber approach, machinery, tissue, glass, a downward ground view and a close throat view.
