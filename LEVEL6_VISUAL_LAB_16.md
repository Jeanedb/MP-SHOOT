# Level 6 Visual Lab 16 — steel machine and blast-door controls

[Download Lab 16](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_16.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The regular game download remains unchanged. [Lab 15](LEVEL6_VISUAL_LAB_15.md) remains available separately.

## Machine material

The rebuilt machine shape is retained. Its mottled ochre body finish is replaced with smooth grey coated steel, subtle brushing and stronger view-dependent work-light reflections. The cab roof, lower panels, chassis and engine cover share this finish; exposed frames, rims and hydraulic components remain distinct from dark tracks and glass. The original yellow boom remains an accent. No lights or general exposure increase are added.

## Door controls

Both the cave-side and refuge-side controls now have metal enclosures, mounting brackets, corner fasteners, a guarded red button and readable BIO SEAL / MANUAL and E / OPERATE labels. Amber SEAL, red RUN and green OPEN indicators follow the actual door opening state.

The original interactable objects, E action, range, door movement and gameplay are retained. The old screen boxes are hidden only in enhanced mode. Indicator colour/emissive changes are applied during drawing and restored afterward. No new collision or light fixtures are added. The accepted steel blast-door appearance is retained.

## Limits

Machine reflections remain approximate work-light responses rather than full scene reflections. The cab is not newly enterable, and original machine collision remains. Existing shadow/rendering approximations remain. Target-hardware performance and visual review are still needed before adopting the lab elsewhere.

## Validation

JavaScript syntax and browser/WebGL checks passed. Added visual parts have collision disabled. Main checks cover frozen-frame F8 restoration, approach/terminal navigation, blackout/motor/scream/crawler reveal timing, unchanged rendering elsewhere on Floor 6 and disabling on Floor 7. A focused check operates the original controls on both sides, verifies opening/moving/sealing states, captures the updated labels and indicators, and confirms original-frame restoration at the panel after toggling F8. Door travel and machine views were also reviewed.
