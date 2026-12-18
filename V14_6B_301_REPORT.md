# V301 — Standards and Statuary

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

[Download the standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html) · [Editable builder/tests](tools/level8_v301/README.md) · [IGERALD](IGERALD.md)

Level 8 now carries more of the Sergeant Major's personality: immaculate brass detention cells, public-address speakers throughout the facility, an oversized bronze monument and inspection displays. Ordinary large blast doors move deliberately. The approved facility layout, objectives, late containment and V300 boss encounter remain in place. Candidate branch: `level8/standards-and-statuary`; no main merge.

## What changed

**Blast-door weight.** Marked ordinary Floor8 blast doors travel at 2.8 world units/s opening and 2.5 closing, with their hardware on the same pose used by physics. A ten-metre leaf takes about 3.7 seconds to open fully and 4.1 seconds to close. The six timed containment shutters and rear containment seal retain their existing controller/deadlines. The boss arena entrance retains its established encounter closure; its normal opening and the victory exit use the slower travel. Small room doors retain their existing handling. No new alarm/voice sequence was added.

**Three corrective cells.** Brushed brass wall panels, closed ceiling joins, lower ceilings, clean floors, fitted metal cots, crisp white bedding, precisely folded burgundy blankets, individual inspection lights, toe lines, cleaning trays and toothbrushes. The barred gates have actual separate bars: characters cannot pass through a shut gate, while sightlines and 3D shots can pass through the gaps. Native E interaction and checkpoint door state still work. The corridor between holding and the registry stays clear. The former oversized back-wall holding sign was removed from the cell interiors.

Cell inspection offences include “UNAUTHORIZED RELAXATION”, “REFLECTION INSUFFICIENTLY ENTHUSIASTIC” and “TARNISH BY ASSOCIATION”. Each cell instructs its occupant to “POLISH UNTIL CORRECTED”.

**55 PA speaker units.** Tapered horn housings, grilles, mounting plates, bolts, brackets and conduit are attached to gate lintels, court columns, thermal crossbeams and cell walls. They are static props, batched with the existing scene. Named positions/orientations are exposed as `f8.pa301` for the later audio pass. They currently add no spoken rhetoric; voice content, spatial PA playback and mix remain in IGERALD.

**Bronze Sergeant Major statue.** A roughly 8.6-metre figure on a raised plinth replaces the existing court podium/sign within its blocked footprint. It has a massive uniformed body, sculpted head/beret, MP badge, epaulettes, braid, medals, polished boots and ceremonial pace stick. Four coarse metal cover volumes intercept shots without widening the former podium's obstruction. Four native sculpt meshes use the engine's point lights for facial/uniform relief; the architecture retains its existing room lighting.

The inscription, readable on two pedestal faces:

> THE SERGEANT MAJOR
>
> PERFECTION IS NO EXCUSE
>
> FOR A LACK OF IMPROVEMENT.

**Supporting institutional detail.** A mounted approved-standard cabinet displays the brush, fold and stance. Boot-inspection instructions and a section-performance board prescribe impossible standards. The existing office receives self-awarded commendation/inspection plaques. These are environmental props, with no additional task or progression requirement.

## Native images

[Statue front](docs/level8-v301/statue-front.png) · [Three-quarter view](docs/level8-v301/statue-three-quarter.png) · [From the gallery](docs/level8-v301/statue-gallery.png) · [Inscription](docs/level8-v301/statue-inscription.png)

[Holding corridor](docs/level8-v301/holding-corridor.png) · [Closed barred gate](docs/level8-v301/cell-bars.png) · [Cell interior](docs/level8-v301/cell-interior.png) · [Performance board](docs/level8-v301/holding-performance.png)

[Standards cabinet](docs/level8-v301/standards-cabinet.png) · [Court PA speakers](docs/level8-v301/court-speakers.png) · [Thermal PA speakers](docs/level8-v301/thermal-speakers.png) · [Office plaques](docs/level8-v301/office-commendations.png) · [Live-route victory](docs/level8-v301/live-victory.png)

These are captures of the actual renderer. The content views use controlled camera positions; the separate live test follows the normal level route.

## Verification

- [Door/cell/checkpoint checks](docs/level8-v301/checks.log): native open/close speeds, full stops, aligned moving hardware, pause, E interaction, unmodified scripted deadlines and boss seal closure, physical bars versus gaps, walking through every cell entrance, native metal cover on the statue, compatible checkpoint reconstruction and earlier Floor1/Floor7 startup/update/render.
- [Boss mechanics](docs/level8-v301/boss-mechanics.log): stomp jumps and double stomp, finite molten pools, phase transition, hit reactions, weapons, death/one-time victory, retry, corpse checkpoint and 60/10 Hz simulation agreement. The entire V300 boss/atlas source remains byte-preserved.
- [Full Standard live route](docs/level8-v301/live-standard.log): nonlinear north/thermal exploration, actual objective interactions, ordinary doors, all six containment shutters, recovery, Sergeant Major fight and actual service-lift/campaign completion. Normal health/ammo and native enemy AI were used; the test driver aims accurately and is not a measure of human difficulty.
- [Render budget](docs/level8-v301/profile.json): comparison of the same native court view with V300 after warm-up. Small speaker grilles/bolt heads and statue segments were simplified during verification; final geometry/call counts are recorded in the linked data. The court sample increases from 612 to 627 draw calls (+2.5%) and 120,987 to 176,535 submitted vertices (+45.9%). Software Chromium timing is not a Windows hardware FPS guarantee.
- [Offline shipping check](docs/level8-v301/offline.log): exact uninstrumented HTML starts Floor8 with outbound requests blocked and no page error or external asset dependency.
- [Source/syntax/rebuild](docs/level8-v301/source-check.log): deterministic generation, no shipped test bridge, preserved map/IDs/guards/lava/checkpoint format/lockdown/bridges and V300 boss integration. Earlier source differs only in metadata and one guarded Floor8 door-interpolation branch. New rendering/ray adapters check Floor8 and their specific tagged objects.

All browser suites assert no page/WebGL errors. Static additions reuse native meshes, texture caching, scene batching and lighting. The only ongoing new update work is the marked-door interpolation; speakers and statue have no new animation or per-frame geometry construction.

## Scope and launch

Download `MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html`, open it in Chrome/Edge and choose **Mission Select → Floor 8 · Ceremonial Inferno**. Follow the normal facility progression. The statue is in the Adjudication Court; the cells are in Corrective Holding on the north-personnel route. Compatible V298–V300 campaign checkpoints retain their existing handling and rebuild the new detail on load.

The ten-level campaign order is intact. This repository still deploys eight playable floors, with Floor9 as the existing next destination. Jumping remains scoped to the V300 boss arena. Broader movement ideas, other sprite revisions and new PA voices stay in [IGERALD](IGERALD.md).

Managed Chromium disallows direct file:// navigation, so local Windows/Edge double-click launch and hardware/audio review remain manual checks. Existing V300 sprite-art limitations still apply; the boss artwork was not altered in this pass.

Runtime/source changes: new V301 HTML; `tools/level8_v301/`; native evidence in `docs/level8-v301/`; this report; journal; README and IGERALD backlog. The original supplied boss assets and unrelated workspace work are retained. Main remains unchanged.

HTML size: **56,404,172 bytes**. SHA-256: `cd7230c913299b25a8602017783634f106511c9447aa522ac325b0c8afb0cedb`.

The five retained numbered builds advance to V297–V301; the retired V296 HTML remains in Git history and its report is retained.
