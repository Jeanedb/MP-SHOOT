# Level 6 Visual Lab 05 — varied finishes and local atmosphere

[Download Lab 05](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_05.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 switches between this experiment and the original V282 presentation. Move around the generator and standing lamps to judge the highlights.

## Refinements from Lab 04

- Metal uses separate responses for brighter exposed surfaces, darker painted machinery and small fittings. Irregular finish variation replaces the regular striped highlight modulation; the strongest work-light highlight remains visible on the generator.
- Biomass mixes patches of slick tissue with rougher folds, rather than applying the same glossy response everywhere.
- The recessed throat and backing rock inside its central opening fade into deep shadow. This hides rock revealed when the original breathing mesh intersects its backing wall, without changing encounter geometry.
- Work-lamp shafts have denser, slowly drifting dust. Local steam is stronger and more motes catch the standing lights. No overhead lights or general exposure increase were added.

Original textures, layout, collision and gameplay are retained. The lab remains confined to the cave. The normal production download remains V282; [Lab 04](LEVEL6_VISUAL_LAB_04.md) remains available separately.

## Limits

Finish variation is procedural, with material groups inferred from the existing objects. It is not a complete physically based material pipeline. The throat correction is shading on existing surfaces, not a new traversable tunnel. Shadows remain analytical machine proxies; glass retains Lab 04’s approximate light/environment response rather than scene reflections. Target-computer performance needs checking.

## Validation

JavaScript syntax and browser/WebGL checks passed. Fixed-camera comparisons confirmed visible rendering changes and exact original-frame restoration after disabling the experiment. Navigation, generator blackout, motor/scream/reveal timing and crawler spawning passed. New atmosphere and highlights stop during blackout. A view elsewhere on Floor 6 rendered identically in either mode, and Floor 7 disables the lab. Chamber, machinery, biomass and glass views were captured for visual review.
