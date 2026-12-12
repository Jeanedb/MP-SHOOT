# Level 6 Visual Lab 11 — wet ground and contact detail

[Download Lab 11](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_11.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares with the original V282 presentation. The regular game download remains unchanged. [Lab 10](LEVEL6_VISUAL_LAB_10.md) is retained separately.

## Foreground pass

- Puddles use feathered irregular opacity instead of hard black silhouettes. Wider damp/sediment margins blend into the original gravel.
- Small animated normal variations break up work-light highlights into slight ripples. Highlights fade at the puddle edges.
- Small angular stones interrupt pool margins and collect along the cave walls. Their local soft ground marks help anchor them. The centre of the approach remains clear of added stones.
- Tight analytical contact shading follows the original floor hoses, dropped hand tools and lamp feet, supplementing existing machine contact shadows.

Lab 10’s central biomass, tentacles, arm repairs, machinery, standing lamps and atmosphere are retained. No new lights, colliders, navigation obstacles, pickups, enemies or interactables are added. Original mode hides all added detail and disables the shader changes.

## Limits

Puddle ripples are shading animation, not fluid simulation. Reflections remain approximate work-light highlights rather than mirrored scene reflections. Ground contact shading uses fixed paths/footprints for existing props, not dynamic shadow maps or general ambient occlusion. Existing rendering approximations remain. Target-hardware visual/performance review is still needed before wider adoption.

## Validation

JavaScript syntax and browser/WebGL checks passed. Added visual objects have collision disabled. F8 restores the original framebuffer at frozen scene time. Approach/terminal navigation, blackout, motor, scream and crawler reveal checks pass. Rendering elsewhere on Floor 6 stays identical between modes, and Floor 7 disables the lab. Visual captures cover downward ground views, chamber approach, tissue, metal, glass and both sides of the repaired boom.
