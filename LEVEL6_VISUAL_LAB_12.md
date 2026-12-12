# Level 6 Visual Lab 12 — recognisable emergency beacon

[Download Lab 12](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_12.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The regular game download remains unchanged. [Lab 11](LEVEL6_VISUAL_LAB_11.md) remains available separately.

## What the cyan object actually is

The small cyan cube at world position 10.8 / 92.8 is an authored emergency battery beacon, not a gameplay pickup. Its existing lamp entry is marked emergency258. It does not grant health, armour or ammunition.

This pass gives that beacon a dark portable work-light housing, brass-coloured base trim, four protective corner posts, a carry handle and BATTERY / EMERGENCY labels. The original cyan lens and emergency lamp entry stay intact, retaining their existing behaviour. The new housing is visual only and disappears in original mode.

Lab 11’s biomass, tendrils, arm repair, machinery, puddles, stones, lighting and atmosphere are retained. No new lights, pickups, collision or encounter changes are made.

## Validation

JavaScript syntax and browser/WebGL checks passed. The test identifies the existing emergency beacon and confirms it is not a pickup at that location. New housing parts have collision disabled. F8 restores the original framebuffer at frozen scene time. Approach/terminal navigation and blackout/motor/scream/crawler reveal checks pass. A view elsewhere on Floor 6 remains identical between modes; Floor 7 disables the experiment. Visual captures include the beacon close-up and the usual chamber/material views.
