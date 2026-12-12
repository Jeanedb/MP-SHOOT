# Level 6 Visual Lab 13 — solid work-light housings

[Download Lab 13](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_13.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The regular game download remains unchanged. [Lab 12](LEVEL6_VISUAL_LAB_12.md) remains available separately.

## Fix

All three standing work lights used legacy tube geometry with inward-facing sides and open ends. This made their housings appear partially missing or see-through from behind. Their tripod tubes used the same construction.

Enhanced-mode copies correct the side winding/normals and cap the open boundaries of the three housings and three stands. The rear housings now have solid metal surfaces. The front lens planes remain in place and retain their original emissive/blackout behaviour. Light positions, aims, colours, intensity, dust/steam and the rest of the cave presentation are unchanged.

The correction is confined to these six meshes in the isolated lab. Original mode deliberately restores the original comparison. No collision, navigation or encounter changes are made.

## Validation

JavaScript syntax and browser/WebGL checks passed. The test identifies three repaired housings and three repaired stands. A topology check confirms zero open boundary edges on these six meshes and the two previously repaired machine meshes. Captured views include the reported rear camera angle, a front lens view and the right-hand light. F8 restores the original framebuffer at frozen scene time. Approach/terminal navigation, blackout, motor, scream and crawler reveal checks pass. Rendering elsewhere on Floor 6 stays identical in either mode; Floor 7 disables the lab.
