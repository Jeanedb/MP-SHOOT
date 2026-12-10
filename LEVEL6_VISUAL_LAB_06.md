# Level 6 Visual Lab 06 — tissue, machinery and damp ground

[Download Lab 06](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_06.html)

Download and open the HTML. Choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. Press F8 to compare with the original V282 presentation, including hiding all new detail geometry.

## Changes from Lab 05

The standing-lamp lighting and material response from Lab 05 remain the foundation. This pass adds surface detail and geometry within the generator chamber:

- Broad, bulging, asymmetric membranes overlap the existing radial roots. Uneven swellings and branching veins break up the pattern; membranes and swellings share the existing breathing motion.
- Tissue follows and coils around the rear drilling boom.
- Three irregular recessed tissue ridges break up the throat silhouette. Its dark backing mask follows an uneven outline instead of a circle. This remains a shaded recess, not an explorable passage.
- Generator casing joints, exposed bolt heads and pipework, plus drill service panels, fasteners and hydraulic hose, give machinery more construction detail.
- Local irregular damp patches and small oily puddles darken the existing gravel and catch wet highlights when the viewing/light angle permits. These retain the gravel surface rather than adding a shiny floor across the chamber.

No lights, colliders, navigation obstacles, enemies or interactables are added. Added details stay away from the terminal and clear retreat lane. The normal V282 download remains unchanged. [Lab 05](LEVEL6_VISUAL_LAB_05.md) remains available separately.

## Rendering limits

The material pipeline retains the approximations documented in Lab 05. Puddles use local shading rather than mirrored scene reflections, refraction or fluid simulation. Added small visual fittings do not individually cast shadows; machinery uses the existing analytical shadow proxies. This experiment needs target-hardware performance and gameplay review before adoption elsewhere.

## Validation

JavaScript syntax and browser/WebGL checks passed. Automated checks confirm the added detail objects have collision disabled, F8 restores the original framebuffer at a frozen scene time, and approach/terminal navigation stays valid. Generator blackout, motor, scream and crawler reveal timing pass. A view elsewhere on Floor 6 remains identical in either mode; Floor 7 disables the lab. Chamber, metal, tissue and glass angles were captured for visual review.
