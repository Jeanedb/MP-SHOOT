# Level 6 Visual Lab 04 — material response

[Download Lab 04](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_04.html)

Download the HTML, open it locally, and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. Press F8 to compare MATERIALS + LIGHT IN AIR with ORIGINAL. Move around the standing lamps and machinery to see highlights shift with the viewing angle.

## Changes

Original textures, diffuse lighting and cave layout are retained. Standing work lamps remain the primary chamber lighting; no overhead lights have been added.

- Metal catches bright, view-dependent work-light highlights, including a broader brushed response.
- Biomass catches a separate wet sheen along its folds. The throat stays dark and rock stays matte.
- Cab glass and the terminal screen reflect work lights, with stronger reflection at grazing angles.
- Dust scatters light along the work-lamp beams, bounded by visible scene depth. Animated steam and motes catch those same lights.
- Machinery casts analytical shadows, with small floor-contact shadows beneath the generator and rig.

Curved metal and biomass use smoothed shading normals while preserving vertex positions. The original mesh shading returns when the comparison is disabled. New highlights and atmosphere stop during the original blackout.

## Scope and limits

This is an isolated rendering experiment, not a full physically based renderer or a promise to match the concept paintings. Machine shadows use static box proxies rather than general dynamic shadow maps. Glass uses light reflections and a coarse environment tint, not mirrored scene reflections or refraction. Hardware performance still needs profiling on the target computer.

Gameplay, collision, encounter timing and the normal V282 download are unchanged. Prior labs remain available: [Lab 03](LEVEL6_VISUAL_LAB_03.md), [Lab 02](LEVEL6_VISUAL_LAB_02.md), [Lab 01](LEVEL6_VISUAL_LAB_01.md).

## Validation

JavaScript syntax, software WebGL and page-error checks passed. Fixed-camera comparisons confirmed visible material response and exact restoration of the original framebuffer after toggling back. Approach/terminal routes and generator blackout, motor, scream and swarm reveal checks passed. A view elsewhere on Floor 6 rendered identically in both modes; Floor 7 disables the experiment. Visual checks covered the chamber, generator metal, biomass and cab glass.
