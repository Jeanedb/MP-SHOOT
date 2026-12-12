# Level 6 Visual Lab 14 — drilling rig, ground and blast door

[Download Lab 14](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_L6_VISUAL_LAB_14.html)

Open the downloaded HTML and choose Mission Select → EXPERIMENT · FLOOR 6 MATERIAL RESPONSE. F8 compares against the original V282 presentation. The regular game download remains unchanged. [Lab 13](LEVEL6_VISUAL_LAB_13.md) remains available separately.

## Final detail pass

**Drilling machine:** visible track rollers and hubs, tread-end plates, cab glazing frames, a wiper and handle, access steps, engine housing and vents, worn chassis strips, hydraulic cylinder/shaft and pivot pins. These add construction detail around the existing machine silhouette and repaired boom without changing its collision.

**Ground:** layered procedural gravel/mineral art replaces the strongly repeating ground texture on four cave floor sections. World-scaled UVs keep the grain consistent, with larger-scale variation and faint track impressions near the rig. The wet edges, puddles, stones and contact shading from earlier labs remain. Original floor geometry and navigation heights are preserved.

**Large blast door:** reinforcing ribs, locking lugs, centre seals, side guides, threshold, an upper receiving housing and frame fasteners add visible depth. A scuffed steel finish retains the hazard strip and BIO / BLAST SEAL marking. Leaf-mounted detail follows the original rigid vertical door pose; frame hardware remains fixed. Opening speed, controls, collision and the retreat/seal objective are unchanged.

Biomass, tentacles, work-light repairs, beacon, lighting and atmosphere are retained. New geometry is visual only. Original mode hides it and restores the original floor art and door presentation.

## Limits

These are procedural retro details, not a replacement sculpted machine or simulated terrain. Floor track marks and wear are static shading. Existing approximate reflections/contact shadows remain; the new small fittings do not individually cast dynamic shadows. Target-hardware performance and playthrough review are still needed before adopting the lab presentation elsewhere.

## Validation

JavaScript syntax and browser/WebGL checks passed. The main checks cover collision-disabled visual details, navigation, exact frozen-frame F8 restoration, blackout/motor/scream/crawler reveal timing, identical rendering elsewhere on Floor 6 and disabling the lab on Floor 7. The final door-finish check also verifies original-frame restoration at the closed door and captures closed, half-open and fully open poses. Leaf object transforms are restored after drawing. Visual review includes the machine, close ground, chamber and door travel.
