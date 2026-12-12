# Level 6 Visual Lab 10 — curved tendrils and solid machine arm

[Download Lab 10](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_10.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The normal game download remains unchanged; [Lab 09](LEVEL6_VISUAL_LAB_09.md) is retained separately.

## Changes from Lab 09

- Curved tapered tendrils replace the original straight roots and fine strands around the mass. Unequal sag, curled ends and smaller offshoots break up their straight-line appearance.
- Two tendrils approach from the biomass and wind around the actual sloping boom axis, replacing the previous flat strip. Their tube surfaces face outward and have closed ends.
- The original boom and drill-tip tube meshes had inward-facing sides and open ends. Enhanced-mode copies reverse the side winding/normals and cap the open boundary loops. This addresses seeing through the arm as the camera moves around it.

Lab 09’s central biomass shape, tissue relief, machinery fittings, materials, lighting and atmosphere are retained. The original mesh helper is not globally changed. The repair applies only to the two selected cave machine meshes in enhanced mode; original mode deliberately preserves the original comparison. No collision, navigation or encounter changes are made.

## Limits

Tendrils are visual meshes rather than physical simulated limbs. They use segmented curved geometry and may still show retro facets at close range. Existing rendering/shadow approximations remain. This build is still an isolated cave experiment and needs target-hardware visual/performance review before wider adoption.

## Validation

JavaScript syntax and browser/WebGL checks passed. Both repaired machine meshes have zero open boundary edges after welding matching positions for the topology check. Added visual objects have collision disabled. Views cover the reported camera angle and the reverse side of the boom, plus the chamber, tissue, metal, glass and ground. F8 restores the original framebuffer at frozen scene time. Approach/terminal navigation, blackout, motor, scream and crawler reveal checks pass. Rendering elsewhere on Floor 6 stays identical in either mode; Floor 7 disables the experiment.
