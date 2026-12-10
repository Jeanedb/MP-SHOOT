# Level 6 Visual Lab 02 — standing work lights

[Download Lab 02](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_02.html)

A separate experiment based on production V282. The normal game and [Lab 01](LEVEL6_VISUAL_LAB_01.md) remain available and unchanged.

## Play and compare

Download the HTML, open it in your browser, then choose Mission Select → EXPERIMENT · FLOOR 6 CAVE VISUAL LAB. The quick start places you at the generator approach with the retreat blast door open. F8 compares ORIGINAL and ENHANCED at the same position. Activate the generator and test the existing blackout, swarm and sprint to the doors.

## Changes from Lab 01

- Removed the experimental overhead light source and added overhead fixture. Enhanced mode also hides the original chamber ceiling fixtures. Original mode restores them.
- The three existing standing work lamps now provide the chamber's primary illumination from their actual positions. Two pick out the biomass and the third lights the generator. Broad spill keeps the service route readable while darker areas separate machinery and rock.
- Added analytical shadow proxies for the generator, drilling rig and terminal, plus ground-contact shading. These are deliberately limited static approximations, not a general dynamic shadow-map system; moving enemies do not cast new shadows.
- Replaced the fully outlined stone pattern with broader, quieter layers and sparse fractures, mapped at a larger world scale. Reduced repeated tunnel rock protrusions.
- Calmed the metal and biomass textures, reduced surface noise and replaced the regular ring of small biomass lobes with fewer broader forms.
- Replaced the full-room grating with a central maintenance-plate route, short interrupted grate channels and exposed gravel margins.
- Kept the recessed throat dark. Any secondary biomass glow stays subtle; there is no replacement overhead or room-filling red light.

All presentation changes remain local to the swarm cave and generator chamber. Weapon balance, enemy behavior, encounter timing, objectives and collision layout are retained.

## Checks and limits

Syntax and WebGL checks passed. Tests covered standing-light setup with no added lab lenses, hidden/restored ceiling fixtures, F8 texture/prop comparison, no new movement colliders, navigation and the silent blackout → motor at approximately 2 seconds → scream at approximately 4 seconds → lights/swarm at approximately 4.18 seconds. The lab is disabled and its props absent on Floor 7. Chamber views were reviewed before and after reveal.

A short software-WebGL forced-readback diagnostic measured approximately 420 ms/frame in original mode and 513 ms/frame in enhanced mode. This is not a native-GPU FPS prediction; hardware testing is still required. The analytical shadows add work, and F8 remains the immediate baseline comparison/fallback.

This is another visual benchmark, not a finished match to the supplied concept images. Reflection highlights do not mirror the scene, and procedural textures remain prototype artwork.
