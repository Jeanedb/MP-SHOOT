# V306 — Enclosed Court

[Standalone HTML](MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html) · [Builder/tests](tools/level8_v306/README.md) · [Journal](LEVEL8_V306_JOURNAL.md)

The Adjudication Court is enclosed on its west, east and south sides by full-height red/black walls and native doors. Its east and west blast doors now oppose one another at z0. The north side remains the raised gallery, with a projecting speaking platform facing the parade floor. The centered bronze statue faces that platform, and its rear plaque is gone.

## Supplied views

| View | Correction | Native evidence |
| --- | --- | --- |
| 1 · North Circulation | Full partitions separate circulation from the north gallery ramps. Ramp toe/top access remains. | [Before](docs/level8-v306/01-north-ramp-before.png) · [After](docs/level8-v306/01-north-ramp-after.png) |
| 2 · West Service Aisle | Closed the unintended opening into Personnel Processing. Existing doors serve the rooms. | [Before](docs/level8-v306/02-west-service-before.png) · [After](docs/level8-v306/02-west-service-after.png) |
| 3 · Cell exterior | Removed the exposed brass skins on the public side. The solid red/black enclosure conceals the backs; brass interiors and barred entrances remain. | [Before](docs/level8-v306/03-cell-back-before.png) · [After](docs/level8-v306/03-cell-back-after.png) |
| 4 · Warrant Reading Room | Closed the unwanted side opening into Orders Archive. The authored door routes remain. | [Before](docs/level8-v306/04-reading-before.png) · [After](docs/level8-v306/04-reading-after.png) |
| 5 · Court west | Continuous court wall hides the external ramp. | [Before](docs/level8-v306/05-west-court-before.png) · [After](docs/level8-v306/05-west-court-after.png) |
| 6 · Court east | Matching full-height court wall hides the east ramp. | [Before](docs/level8-v306/06-east-court-before.png) · [After](docs/level8-v306/06-east-court-after.png) |
| 7 · Rear plinth | Removed the south/rear plaque. One plaque remains on the north face. | [Before](docs/level8-v306/07-rear-plinth-before.png) · [After](docs/level8-v306/07-rear-plinth-after.png) |
| 8 · Statue/gallery | Turned the sculpture north and added a supported gallery extension with lectern, bronze trim and rails. | [Before](docs/level8-v306/08-statue-gallery-before.png) · [After](docs/level8-v306/08-statue-gallery-after.png) |

[View from the speaking position](docs/level8-v306/court-from-rostrum.png) · [Platform from the court](docs/level8-v306/rostrum-and-north-statue.png)

Controlled geometry captures suppress ordinary actors. The full live route below retains native AI and normal supplies.

## Validation

- [Court suite](docs/level8-v306/court.log): 849 native ray samples across the three court walls, targeted probes at the reported joins, zero overlapping structural panels, aligned doors, one north plaque, actual sculpture facing, native E/W through both heavy doors, walking from gallery onto the rostrum, floor shot at y3, and identical checkpoint reconstruction. All pass. [Audit](docs/level8-v306/court-audit.json).
- [Access suite](docs/level8-v306/access.log): 40 gates/600 lane samples, all 52 collectibles and 71 effective rooms checked; no blocked items, height errors, isolated rooms or unreachable collectibles. All ten IDs and the three previously obstructed supplies are collected through native logic. [Audit](docs/level8-v306/access-audit.json).
- [Structural/content checks](docs/level8-v306/checks.log): native metal cover, all three barred-cell entrances, 55 speaker anchors, weighted blast doors, containment exclusions, statue centering/sole contact, roof joins, filing-cabinet collision and checkpoint reconstruction pass. Floors 1 and 7 start, update and render.
- [Full Standard run](docs/level8-v306/live-standard.log): native walking/combat through both wings, gallery/thermal/command routes, all six containment shutters, actual C8 boss victory, manual release, deliberate chute entry, descent, completion and campaign save pass. [Completion](docs/level8-v306/live-chute-complete.png).
- [Ending/save suite](docs/level8-v306/ending.log): pre-victory locks, boss death/rear seal, actual E/W, moving hardware and shot collision, indefinite waiting, pause, Retry, native completion, real reload/Continue, malformed-save rejection, 60fps/20fps agreement, restart and earlier-floor isolation pass.
- [Render comparison](docs/level8-v306/profile.json): the same court view uses 797 draws versus V305's 791 (+0.76%) and 281,079 vertices versus 280,395 (+0.24%). Software timings are diagnostic, not a Windows hardware benchmark.
- [Exact shipping HTML](docs/level8-v306/offline.log): uninstrumented startup, Floor 8 selection, pointer lock, native frames and W input pass with every outbound request blocked and no page errors. [Capture](docs/level8-v306/offline-shipping.png).
- [Source checks](tools/level8_v306/tests/source_check.py): deterministic rebuild, JavaScript syntax, no shipping bridge, earlier-floor/shared source, embedded assets, original room footprints/guards, complete boss/atlas, containment, bridges, cell interiors/PA, weighted doors, offices and chute helpers preserved.

[Verification manifest](docs/level8-v306/verification.json) · [Browser run results](docs/level8-v306/runs.jsonl)

## Scope and launch

Download the HTML and open it in your browser. Mission Select → Floor 8 · Ceremonial Inferno gives a fresh review run. Compatible V298–V306 checkpoints retain native restoration; V305 victory/chute state remains supported. Floors 1–8 and the ten-level campaign plan keep their existing progression. Floor 9 remains the narrative destination after this ending, not a new playable floor.

The supplied screenshot locations and automated native routes were verified in Linux Chromium. Direct Windows/Edge local-file launch, hardware performance and human navigation/audio review remain manual. The separate detailed boss-mechanics suite was retained but not rerun; actual two-phase combat passed in the full route. No unrelated level or deferred IGERALD mechanic/audio work was added.

Developed directly on **main**, with earlier builds retained as rollback references.

File: **56,458,726 bytes**. SHA256: `485def88a989bf8797a98fe497aeb9e9fe3bbfd15110593b9a749b60bca580dd`.
