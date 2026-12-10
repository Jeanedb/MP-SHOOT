# Level 6 Visual Lab 03 — original art, contact shadows only

[Download Lab 03](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_03.html)

This experiment returns to production V282's original appearance. It does not include Lab 01/02's textures, lighting, extra biomass, maintenance plates, props or steam.

## The single change

A small, soft ground-contact shadow beneath the generator and drilling rig. Maximum darkening is 20% near the generator, 22% under the tracks and 10% beneath the chassis; these contributions use the strongest value rather than stacking. The visible effect fades out toward each footprint edge.

This is deliberately subtle. It does not add light, change the overall exposure or cast new shadows across the biomass. Original cave lighting, textures, biomass, gravel, scene geometry and collision remain intact. The gray shape seen inside the throat in the earlier screenshots is not addressed in this one-variable test.

The shadows are static floor-contact approximations, not a dynamic shadow system or an attempted match to the concept paintings.

## Compare

Download the HTML and open it in your browser. Choose Mission Select → EXPERIMENT · FLOOR 6 CONTACT SHADOWS to start at the generator approach, with the retreat blast door open. Press F8 to switch between CONTACT SHADOWS and ORIGINAL. Look at the floor beneath and immediately beside the generator and rig; everything else should look the same.

You can still activate the generator and play the original blackout, swarm and retreat. The ordinary Floor 6 entry starts at the arrival elevator.

The numbered production build and previous lab downloads remain unchanged.

## Validation

Syntax and WebGL/page checks passed. In a fixed-camera 960×600 render, the effect changed 5,956 pixels (about 1% of the image), brightened no pixels, and restored the original framebuffer exactly when disabled. Scene material, lighting/emissive and collision values stayed unchanged. Navigation and the original blackout/motor/scream/swarm timing passed. A view elsewhere on Floor 6 rendered identically in both modes; Floor 7 disables the effect.
