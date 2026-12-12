# Level 6 Visual Lab 15 — steel door and rebuilt drilling machine

[Download Lab 15](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_15.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The regular game download remains unchanged. [Lab 14](LEVEL6_VISUAL_LAB_14.md) remains available separately.

## Door material

Neutral brushed steel replaces the olive finish and brown straps. View-dependent steel highlights now respond to the existing tunnel fixture and emergency beacon on the cave side, or the existing refuge fixture/beacon on the other side. The preceding material pass did not give the door its own local highlight response. No light fixtures or general exposure increase are added. Blackout suppresses the new highlights.

Reinforcement, warning markings, receiving housing and the original rigid door motion remain. The material changes restore with F8.

## Machine reconstruction

The old opaque cab box and window overlay are hidden in enhanced mode. Their replacement has a sloped front windshield, side glazing, structural pillars, lower body panels, a roof, an actual seat, console and paired drill controls. Glazing uses the existing approximate glass response. A chamfered engine cover, radiator slats and exhaust replace the stacked engine boxes.

Rounded track belts have open centres with full-width road wheels and larger end idlers. Existing tread detail and outside hubs remain. The chassis uses a clearer painted-metal surface, with recessed service covers, casing seams, restrained paint wear and maintenance markings. The repaired boom, piston, hoses and attached biomass are retained.

These are visual replacements: the original collision, navigation and pickup objects are unchanged. Original mode restores the original machine presentation. Ground, biomass, tendrils, standing lamps, beacon and atmosphere remain from the previous lab.

## Limits

This is a more constructed retro model, not a photorealistic imported machine. Glass and steel use approximate light/environment responses rather than full scene reflections or refraction. Original collision remains around the machine; the cab is not newly enterable. Existing shadow approximations remain. Target-hardware performance still needs review before wider adoption.

## Validation

JavaScript syntax and browser/WebGL checks passed. The test confirms replacement geometry and glazing exist, and added visual objects have collision disabled. Views cover the machine, materials, ground, lights and the door closed, half-open and fully open. Frozen-frame F8 restoration, approach/terminal navigation, blackout/motor/scream/crawler reveal timing, identical rendering elsewhere on Floor 6 and disabling on Floor 7 all pass. A final finish check captures the revised painted machine and repeats door-pose, original-restoration and WebGL checks.
