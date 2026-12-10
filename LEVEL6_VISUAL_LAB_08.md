# Level 6 Visual Lab 08 — tissue relief and selective wetness

[Download Lab 08](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_08.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. Press F8 to compare with the original V282 appearance. The normal game download remains unchanged.

## Changes from Lab 07

The connected tissue, branching veins and machinery wrapping remain. This pass restores smaller-scale relief lost when the original separate shapes were smoothed together:

- Narrower ridges and recessed creases are built into the continuous surface, with less emphasis on broad inflated mounds.
- Fourteen unequal elongated tissue folds overlap the surface. Dark undercuts beneath their raised edges separate the layers.
- Short fine vessels and wrinkles fill spaces between the larger veins.
- The main tissue and overlapping folds use less broad gloss and a narrower distribution of wet patches. Rougher areas separate the wet highlights.

Standing lamps, atmosphere, machinery fittings, puddles, gameplay and collision remain as in Lab 07. All added visual geometry is hidden in original mode. [Lab 07](LEVEL6_VISUAL_LAB_07.md) remains available separately.

## Limits

The creases and overlaps use procedural geometry. Dark undercuts use darker tissue surfaces rather than a general ambient-occlusion or dynamic shadow system. Material and reflection approximations from the preceding labs remain. This is still an isolated cave experiment; hardware performance and visual quality should be assessed on the target computer before wider adoption.

## Validation

JavaScript syntax and browser/WebGL checks passed. New visual objects have collision disabled. F8 restores the original framebuffer at a frozen scene time. Approach/terminal navigation and generator blackout, motor, scream and crawler reveal checks pass. Rendering elsewhere on Floor 6 stays identical between modes, and Floor 7 disables the experiment. Visual captures cover the approach, close tissue, machinery, glass and ground.
