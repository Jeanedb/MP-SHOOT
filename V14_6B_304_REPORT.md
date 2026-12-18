# V304 — Structural Enclosures

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

[Download the standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_304_STRUCTURAL_ENCLOSURES.html) · [Editable builder and tests](tools/level8_v304/README.md) · [Journal](LEVEL8_V304_JOURNAL.md)

This pass addresses the ramp voids, disconnected partitions and crowded entrance reported on V303. Work is on `level8/structural-enclosures`; main remains unchanged.

## What changed

- **Continuous partitions.** The old shell generated only an upper strip between rooms with different ceilings. Private-room boundaries now have full-height walls, preserving native doors, secret panels and the arrival-lift mouth. Existing open connections have framed arches with clear approaches. The Holding/North Circulation boundary is solid rather than an open lower gap.
- **Consistent room ownership.** North Circulation now owns its overlap with the flat barracks footprint; raised ramps/galleries retain priority. This removes the low barracks roof protruding into the tall public corridor. The boundary repair runs before the existing wall-union cleanup, which runs once.
- **Closed ramp bodies.** Ten ramps have closed sloping foundations, and the command/boss platforms have full plinths. Foundations meet the original slab underside and the ground, cistern/cavern bed or arena moat bed as appropriate. Actual level bridge spans, public overlooks and surrounding lava stay open.
- **Matching collision.** Foundation body/ray collision follows the slope. Low edges allow the native small step; high sides block walking underneath. Old slope-floor ray envelopes use the exact slope too, so empty air above a ramp's low end no longer blocks shots. The change is limited to marked Level8 foundations.
- **Clearer entrance.** The narrow door-flanking standards and large nearby sidewall banner pair are removed. The large door, MP crest, authority plaque, columns, directory and desk remain.

The Sergeant Major, atlas/animations, two phases, jumpable shockwaves, lava, authored objective controls, original gates, six-shutter schedule, nonlinear wings, office/cell content, weighted blast doors and campaign progression remain. No new mechanic, PA voice, external asset or unrelated level design was added. Earlier-floor/shared engine source remains intact; new collision wrappers delegate outside Level8.

## Native views

The screenshots use the real game renderer. Actors are suppressed for structural comparison. The first four cameras reproduce the supplied positions; the extra strategy-hall views show the new ramp and platform bodies without the archive partition obscuring them.

| View | V303 | V304 |
| --- | --- | --- |
| Orders-archive ramp view `(54.9,-35.7)` | [Before](docs/level8-v304/ramp-orders-before.png) | [Continuous room boundary](docs/level8-v304/ramp-orders-after.png) |
| Upper wall `(10.3,-27.2)` | [Before](docs/level8-v304/north-wall-before.png) | [Continuous wall/roof](docs/level8-v304/north-wall-after.png) |
| West partition `(-1.7,-28.9)` | [Before](docs/level8-v304/west-partition-before.png) | [Partition and framed connections](docs/level8-v304/west-partition-after.png) |
| Entrance `(-56.1,.5)` | [Before](docs/level8-v304/entrance-before.png) | [Decluttered entrance](docs/level8-v304/entrance-after.png) |
| Strategy ramp side | [Before](docs/level8-v304/ramp-foundation-before.png) | [Closed sloping foundation](docs/level8-v304/ramp-foundation-after.png) |
| Command platform side | [Before](docs/level8-v304/platform-foundation-before.png) | [Grounded plinth](docs/level8-v304/platform-foundation-after.png) |

## Validation

| Check | Result/evidence |
| --- | --- |
| Partitions/foundations | 72 boundary runs, 25 framed arches, zero overlapping core wall rectangles; 12 closed, finite, outward-facing foundation meshes. [Audit](docs/level8-v304/structural-audit.json) |
| Actual structure traversal | 375 clear arch approach samples, 75 actual arch crossings near both jambs/center, all ten ramps up/down including toe/landing crossings. Native floor shots, clear low-end air, low-side step allowance, high-side blocking and identical checkpoint reconstruction pass. [Log](docs/level8-v304/structure.log) · [Traversal evidence](docs/level8-v304/ramp-traversal.json) |
| Access | 40 original gates/600 approach samples; no threshold height errors, blocked lanes or blocked pickups. All70 effective walkable rooms and all52 supplies/IDs have reachable collection approaches; actual collection of ten IDs and three previously obstructed supplies passes. Compatible old pickup-position repair passes. [Log](docs/level8-v304/access.log) · [Audit](docs/level8-v304/access-audit.json) |
| Existing content/structure | Weighted ordinary doors, six-shutter exclusions, cell bars/E/entry, native wall union, 889 exterior roof contacts, centered grounded statue, furniture collision/placement, checkpoint rebuild and Floors1/7 startup/render pass. [Log](docs/level8-v304/checks.log) |
| Boss | Directional atlas, phase transition, attack tells/impacts/recovery, jump/waves, molten projectiles/pools, pause, death/progression, retry and fixed-step checks pass. [Log](docs/level8-v304/mechanics.log) |
| Standard live run | Both objective wings, gallery/thermal/command routes, all six shutters, actual C8 boss victory, service-lift completion and campaign save pass. [Log](docs/level8-v304/live-standard.log) · [Victory](docs/level8-v304/live-victory.png) |
| Native draw budget | Same court camera compared with V303: 777→791 draw calls (+1.8%), 277,227→280,107 vertices (+1.04%). [Profile](docs/level8-v304/profile.json) |
| Standalone/source | Exact uninstrumented shipping HTML starts Floor8, obtains pointer lock, advances native frames and accepts W input with outbound requests blocked and no page errors/dependencies. Syntax, embedded-asset preservation, earlier source preservation, absence of a test bridge and deterministic rebuild pass. [Offline log](docs/level8-v304/offline.log) · [Source log](docs/level8-v304/source.log) |

The geometry suite isolates actors/door schedules. The full live route separately uses Standard difficulty, normal equipment/supplies, native AI, movement, E interaction and C8 combat. It does not grant health or force objective completion. Software Chromium timing is diagnostic, not a hardware FPS claim.

Shipping file: **56,444,224 bytes**. SHA256: `d2de9c5d902ce529dd5c39aa0577fe4332947122ce6f5cda52fcc380947d7a06`.

## Launch and review limits

Save the linked HTML and open it locally. Choose **Mission Select → Floor 8 · Ceremonial Inferno** for a fresh inspection. Continue retains the existing compatible milestone handling; a fresh run is preferable for comparing the entrance and repaired connections.

The exact shipping HTML is tested over loopback with outbound requests blocked, without a test bridge. The managed test browser blocks direct `file://` launch, so Windows/Edge local-file launch and graphics-driver behavior remain human checks. Human route readability, combat preference and audio mix also remain review tasks. There are still eight playable floors in the existing ten-level campaign plan; Floor9 remains the next narrative destination. IGERALD work stays deferred. Older builds are retained as rollback references for this repair.
