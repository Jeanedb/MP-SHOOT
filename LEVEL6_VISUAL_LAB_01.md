# Level 6 Visual Lab 01 — experimental branch of the presentation

Based on production V282. The numbered production build and its normal download remain unchanged. This is a playable first benchmark, not a finished Selaco/Project Warlock II quality conversion.

[Download the standalone visual lab](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_01.html)

## Try it

1. Download the HTML and open it in your browser.
2. Choose Mission Select → EXPERIMENT · FLOOR 6 CAVE VISUAL LAB. This starts at the generator approach, with the return blast door already open.
3. Press F8 to switch between ORIGINAL and ENHANCED at your current position. A small on-screen badge identifies the mode.
4. Activate the generator, watch the blackout/reveal, and sprint back through the tunnel to seal the doors.

The ordinary Floor 6 menu entry still starts at the entrance elevator. The comparison works throughout the experimental cave area.

## What is being tested

- Only the swarm tunnel, its small alcoves and the generator chamber receive experimental presentation (approximately x0–20, z20–107). Other levels and the rest of Floor 6 retain their existing presentation.
- Alternate pixel-filtered rock, industrial metal, biomass and deck textures; shallow rock silhouettes, biomass lobes, equipment trim, deck modules and fixtures.
- Local warm/cool light contrast, flickering tunnel lights, material-dependent highlights and a pulsing red contribution on breach.
- Restrained animated steam cards.
- Original/enhanced comparison without changing weapon balance, enemy AI, encounter timing, objective progression or movement collision.

These are procedural prototype assets. Current weapons and enemy sprites are retained. Lighting uses local analytical lights and limited scene-specific occlusion, not a general dynamic shadow-map system. Surface highlights are not real scene reflections. There is no claim of full PBR, volumetric lighting or a match to the supplied concept paintings.

## Validation and performance limits

JavaScript and WebGL render checks passed. Tests covered 117 material variants and 82 cosmetic objects, original-material restoration, prop visibility, an open quick-start retreat door, no added movement colliders, route navigation and the generator's silence/motor/scream/reveal timing. Floor 7 disables the lab shader and contains no lab props.

The sequence retains the motor at about 2 seconds, the scream at about 4 seconds and lights/swarm at about 4.18 seconds. Review screenshots included the chamber before and after reveal and the retreat tunnel.

Software-WebGL diagnostics used forced pixel readback. Across short runs, original rendering measured roughly 331–364 ms/frame and enhanced rendering roughly 359–434 ms/frame on that software renderer. This is a small diagnostic sample, not a native-GPU FPS estimate or a performance guarantee. Hardware play feedback and longer profiling are required before adopting these effects elsewhere. F8 provides the immediate visual comparison and fallback.

The next decision is whether the direction improves material separation, depth and encounter readability. It does not authorize converting the rest of the game to this appearance.
