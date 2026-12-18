# V302 — Administration and Joins

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

[Download the standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_302_ADMINISTRATION_AND_JOINS.html) · [Builder and checks](tools/level8_v302/README.md)

The court monument is centered and grounded. More of the facility now looks occupied by a bureaucracy: 84 additional filing cabinets, 10 furnished clerk desks and two public counters. Level8 wall construction has been cleaned up at the source, including nearly coincident room edges, overlapping partitions and the court/gallery ceiling transition. Review branch: `level8/administration-and-joins`; main remains unchanged.

## Monument

The plinth now sits at the center of the platform between the lava channels, `(23.2, 0)`. Its 8.8 by 6.4 footprint leaves equal two-metre clearances to the inner channel edges. The figure's boot soles are centered on the plinth and contact its top at height 1.52, removing the previous small hover. Both plaques, the pedestal lamps and the sculpture's shot-blocking cover move with the assembly. The approved bronze sculpture and inscription are retained.

[User's court angle](docs/level8-v302/court-user-angle.png) · [Front](docs/level8-v302/statue-front.png) · [Three-quarter](docs/level8-v302/statue-three-quarter.png) · [Gallery](docs/level8-v302/statue-gallery.png)

## Bureaucracy

New drawer cabinets have individual drawer fronts, brass handles, index slots, shared section labels and selected stacks of sealed archive cartons. Desks have CRT terminals, keyboards, lamps, stamp blocks, paper forms, in/out trays, drawer pedestals and tucked chairs. Court counters label their business **MOVEMENT REQUESTS** and **APPEALS / DENIED**. Other desks handle **FORM 08-B**, **WARRANT AUDIT**, **RETURN TO SENDER**, **AUTHORITY CHECK** and **ROSTER CONTROL**.

The additions cover the court, personnel processing/archive, movement registry, reading room, orders archive, dispatch, command reception/strategy, security, recovery and the Sergeant Major's office. Placement checks reserve space for real door openings, controls, IDs, pickups and initial actors, and reject uneven/hazardous floor or existing solids. Eighteen candidate placements were omitted for those reasons; the placed counts above are the actual result. They do not add objectives. The timed escape route and boss arena receive no furniture.

[Personnel archive](docs/level8-v302/archive-filing.png) · [Registry desks](docs/level8-v302/registry-desks.png) · [Registry files](docs/level8-v302/registry-files.png) · [Court counter](docs/level8-v302/court-intake-counter.png) · [Intake](docs/level8-v302/intake-desks.png)

[Dispatch records](docs/level8-v302/dispatch-records.png) · [Command reception](docs/level8-v302/command-reception.png) · [Security records](docs/level8-v302/security-records.png) · [Recovery](docs/level8-v302/recovery-files.png) · [Sergeant Major's office](docs/level8-v302/office-files.png)

## Wall and ceiling repairs

- Room coordinates such as `-0.8` and `-0.800000000000011` are canonicalized before the grid and shared room metadata are built. They previously created microscopic cells and unwanted full wall faces.
- Shell walls, explicit partitions and door headers now have auditable span metadata. Coplanar overlapping rectangles are cut into non-overlapping pieces, retaining the original solid union and intentional openings. Thicker door headers take priority. The normalized wall audit drops from **66 overlapping panel pairs to zero**; this covers tagged structural walls, not all decorative props.
- The north circulation, court-facing ramps and west court landing share the court/gallery's 26-metre roof. This removes the lower cross-corridor roof/fascia that looked suspended behind the monument. Gallery end piers and a continuous landing-edge beam frame the retained opening.
- Public upper fascia uses the court's red-and-gold finish consistently, removing an isolated green section caused by assigning the material from the midpoint's neighbouring office.

The floor plan, ramp profiles, lava channels, door openings and required exploration routes remain. [North vault](docs/level8-v302/court-north-vault.png) · [North circulation](docs/level8-v302/north-circulation.png) · [Thermal joins](docs/level8-v302/thermal-joins.png)

## Validation

- [Native checks](docs/level8-v302/checks.log): 842 structural union samples preserve occupied/open areas; 889 exterior roof-edge samples contact their walls; no microscopic roof tiles; zero overlapping structural panels; grounded/centered monument; cabinet collision; deterministic checkpoint reconstruction; actual door speed, E interaction, scripted deadlines and walking through all three barred-cell entrances. Floor1 and Floor7 startup/update/render also pass.
- [Full Standard live route](docs/level8-v302/live.log): both wings, gallery circuit, thermal loop and command, actual objective interactions, all six shutters, recovery, native C8 combat against both boss phases, service lift and campaign completion. Normal health/ammo and live native AI were used; the accurate automated driver does not measure human difficulty. [Victory](docs/level8-v302/live-victory.png).
- [Boss regression](docs/level8-v302/mechanics.log): native Space jump versus shockwaves, double stomp, raised-bridge obstruction, melee evasion, Phase2 tell/strike/recovery, molten projectiles and cooling pools, phase transition, hit reactions, shared weapon damage, pause, three-stage death, one-time progression, checkpoints/retry and 60/10Hz simulation agreement. Existing boss/atlas code is preserved.
- [Render comparison](docs/level8-v302/profile.json): same native court view versus V301, 627 to 786 draw calls (+25.4%) and 176,535 to 262,215 submitted vertices (+48.5%). Cabinet section labels share textures for batching. The additions are static and add no per-frame geometry generation. Software Chromium timings are diagnostic, not Windows hardware FPS measurements.
- [Exact offline file](docs/level8-v302/offline.log): uninstrumented shipping HTML starts Floor8 with outbound requests blocked, no external dependencies and no page errors.
- [Source verification](docs/level8-v302/source-check.log): deterministic rebuild, JavaScript syntax, no shipped test hooks, earlier-floor/shared code preserved apart from metadata, original footprint/IDs/guards/lava/progression/controller/bridges/boss assets retained. V301 cells, PA units and door handling are preserved. [Structural audit](docs/level8-v302/wall-audit.json) · [Furniture descriptors](docs/level8-v302/furniture.json).

Native browser suites finish without page/WebGL errors. Controlled screenshots show the real renderer. The collision and boss tests also exercise actual updates/input; the full-route suite is separate from the visual fixtures.

## Launch and limits

Download the HTML, open it in Chrome/Edge and select **Mission Select → Floor 8 · Ceremonial Inferno**. Compatible milestones continue through the existing checkpoint format, rebuilding the new scene detail. The ten-level campaign order stays intact; this repository currently includes eight playable floors, with Floor9 as the existing next destination. Jumping remains scoped to the boss arena. PA voices and broader movement/sprite ideas remain in [IGERALD](IGERALD.md).

Windows/Edge double-click launch, human navigation/difficulty and hardware/audio review remain manual checks; managed Chromium blocks direct `file://` navigation. The enclosed wall audit verifies structural joins and overlaps, not a claim that every decorative seam in every view has been artistically reviewed.

HTML: **56,416,706 bytes**. SHA-256: `607de63a9265998efc5cbf00ede6f09704d780b3320075d5d23e92b7feab1236`.

Five retained numbered builds advance to V298–V302. V297's generated HTML remains in Git history; its report, source tools and evidence remain available. Unrelated workspace notes/tests are untouched.
