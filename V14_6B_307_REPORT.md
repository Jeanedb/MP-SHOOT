# Floor 8 · Final Inspection

[Download V307](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html) · [Floor plan](docs/level8-v307/map.png) · [Build and test instructions](tools/level8_v307/README.md)

Open the standalone HTML and select **Mission Select → Floor 8 · Disciplinary Complex** for a fresh run. Continue resumes a compatible saved checkpoint when the same browser storage is available.

## What changed

- The warrant and final orders terminals now face their approaches. Their interaction points moved with the screens. The Orders Archive shelves sit along the north wall, clear of the south opening.
- Door signs fit their frames. The court has route markers beside the large doors. The casualty, pressure, office and dais signs clear the objects below them. Floating signs no longer cut across the boss arena, bridge and catwalk. Desk supports, light fittings and the hanging court sign have physical mounts.
- The floor plan marks open archways and distinguishes the raised rostrum. The HUD, Lost IDs, Mission Select and Floor 7 handoff use the same floor name. The second authorization confirms completion in either order.
- Inner Security marks the point of no return with red signs, amber floor stripes and a contextual objective. The security terminal explains the lockout. The marker leads through the shutter. Players can still turn back before the existing trigger.
- The countdown names the active shutter and scales the bar to its actual time window. Each new shutter uses the time remaining when the preceding one clears. All six deadlines and movement speeds remain unchanged.

## In-game views

[Entrance through Registry](docs/level8-v307/tour0.png) · [Court and south approach](docs/level8-v307/tour9.png) · [Thermal Works through Inner Security](docs/level8-v307/tour18.png) · [Containment through the chute](docs/level8-v307/tour27.png)

![Last turnback at Inner Security](docs/level8-v307/last-turnback.png)

[Shutter HUD](docs/level8-v307/shutter.png) · [Offline launch](docs/level8-v307/offline-shipping.png) · [Campaign completion](docs/level8-v307/live-chute-complete.png)

## Verification

[Selected Chromium test results](docs/level8-v307/verification.log)

| Check | Result |
| --- | --- |
| [Access](docs/level8-v307/access-audit.json) | 600 samples across 40 open gates, zero obstructions or threshold height errors. All 52 supply and ID locations had reachable approaches with doors open. Collected all ten IDs in controlled checks. |
| [Walls and furniture](docs/level8-v307/structure-and-content.json) | No overlapping core wall panels after construction. Court walls, gallery, rostrum, cell backs and opposed doors passed collision checks. |
| Campaign | Floor 7 carried the tested inventory, 73 health and 27 armour into Floor 8. Pressure first kept both approach gates sealed until warrant recovery. Both opened afterward. Reload and Continue restored saved objectives, position and inventory. Both secret panels opened and allowed entry. |
| Live combat | Automated Standard and Hard runs took the warrant first, cleared six shutters, defeated the Sergeant Major with the C8, released the transfer chute, entered it and saved completion. |
| [Court rendering](docs/level8-v307/profile.json) | The same camera issued 797 draw calls in both builds. Vertices increased from 281,079 to 281,547. |
| Packaging | The JavaScript syntax check and deterministic rebuild passed. Earlier-floor logic, authored room footprints, embedded assets, guards, boss, bridge and chute behavior were preserved. |

Combat runs use automated navigation and aiming. The reverse-order, secret and detailed geometry checks use controlled setups with enemies suppressed. The screenshots include both controlled views and live play. Human difficulty and hardware frame rates remain unmeasured.

The unmodified shipping HTML started Floor 8, took pointer lock and accepted movement in Chromium with external requests blocked. The managed browser denied direct file URLs. Local Windows Edge and cross-file browser save sharing remain unverified.

V307 contains 56,463,090 bytes. SHA-256 is `0ad6b6eb05e05785709b4aa844a48a4eb24d23d8b6d21261e28f1f0b4e74c4be`.
