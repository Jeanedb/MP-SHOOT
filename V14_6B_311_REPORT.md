# Floor 9 · Beyond Jurisdiction

**V14.6B.311 · Stage 1 architectural walkthrough**

[Download the ZIP](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V311_BEYOND_JURISDICTION.zip) · [Build and tests](tools/level9_v311/README.md) · [Full layout with Archives revealed](docs/level9-v311/map.png)

Extract the ZIP and open **PLAY_MP_SHOOT.html**. Select **Choose a Floor → 09 Beyond Jurisdiction**. The alternate entry is the Floor 8 post-chute debrief. Press **M** to see the gold route, **E** at terminals and **Shift** to sprint. The all-weapons option also works in practice.

The V310 patrol alpha remains a separate release. This preview ends with a debrief at the Threshold. It never marks Floor 9 complete. A completed Floor 8 save in this build resumes at the chute landing with the player's exit equipment. Browser storage may be separate for each downloaded file. Use Settings to back up and restore if moving a campaign.

![Headquarters seen from the Observation Gallery](docs/level9-v311/reveal.png)

## What to explore

| Area | What changed |
| --- | --- |
| [Transfer and Reception](docs/level9-v311/start.png) | Brock lands under the transfer shaft from Floor 8. A security turn hides the exterior until the observation gallery. |
| Command Causeway | A wide bridge and a southern service detour connect the outpost to the upper landing. The detour passes a Styx overlook. The orange break in the railing is dangerous. No jump is required. |
| [Strategic Command Centre](docs/level9-v311/command.png) | The operations table and overhead displays orient the player. The north wing loops through Intelligence, Risk Analysis, Communications, Support and Briefing to the conference room. A central liaison route bypasses the wing. |
| [Annex A7](docs/level9-v311/a7.png) | A small records office on the south side leads into the [Eternal Archives](docs/level9-v311/archive.png). The map discloses the full vault after entry. |
| [Lower Index](docs/level9-v311/index.png) | Explore the upper gallery or descend five units between the stacks. Collect the posting order with **E** at Central Registry on the south gallery. Both routes lead back to Executive Access. |
| [Executive Conference Chamber](docs/level9-v311/exec.png) | The conference room connects the Intelligence wing, Registry Return and command hub. The order opens the east gate. The reserved Endless Corridor is a conventional passage with a water cooler for now. |
| [Last Parade](docs/level9-v311/court.png) | The final encounter space has a centre lane, cover and twin elevated flanking routes with ramps at both ends. |
| [Threshold](docs/level9-v311/threshold.png) | Follow the ascent to the sealed, segmented gateway. **E** at the access terminal closes the review. Explore again or return to the menu. |

## How it works

The floor uses the existing WebGL renderer, static batches, light map, spatial collision index, movement, inventory, practice menus and Floor 8 ramp ray intersections. A single plan supplies the deck geometry, wall spans, collision, map and portals. Connections validate both edge heights. The route overlay uses a reverse search over the walkable floor around solid furniture. A separate far plane, procedural sky, rock formations, installations and the animated lava surface make the exterior visible at distance.

The first impossible interior is a sightline effect. The distant annex and tall archive interior render in separate groups. Both vault entrances have continuous physical connections. No relocation, gravity changes, looping or alternate room instances are active. The shell permits one walkable height per footprint. Clearance above interior archive ramps stays open. The transfer room skips exterior geometry after a foundation band appeared through the pad in software WebGL.

In-session checkpoints cover arrival, the observation gallery, the hub, the posting order, Executive Access and the outer defence post. Retry restores captured inventory, position, visited areas and order status. Restart begins at the transfer pad. Refreshing the page discards these preview checkpoints.

## Verification

- **Automated Chromium walkthrough** used fixed 20 ms updates, the game's movement and collision logic, menu clicks, and keyboard interaction. It visited all 52 deck sections, including the alternative bridge, lower stacks, galleries and both balconies. It checked all 61 connections before and after issuing the order, tried to walk through the locked gate, opened the map, fell into the abyss, retried, reached the Threshold and replayed. A forced failure after order collection verified that the gate stayed open on retry.
- **Campaign handoff** began with a seeded Floor 7 save and a simulated Floor 8 post-boss state. The actual chute descent, debrief and subsequent Continue preserved 73 health, 29 armour and 7/54 C8 ammunition. Practice and preview left the saved campaign intact. All nine weapons were issued when selected. The Sergeant Major fight was not replayed.
- **Regression and launch** covered loading and rendering each practice floor from 1 through 8. The production HTML was also loaded unmodified in Chromium with its real frame loop, pointer lock, keyboard input and map toggle. The browser served the local bytes at an intercepted test address with external requests blocked. No external request or WebGL error occurred in the smoke test. Windows file launch and hardware acceleration still need field testing.
- **Visual inspection** used fixed camera positions for the images above. The normal movement test separately checked navigation. The screenshots after the locked gate use camera placement, so their objective text can still refer to the Archives.
- **Static checks** covered disjoint footprints, portal heights, access before and after unlocking and 19,676 samples of closed edges against recorded wall and rail colliders. Separate checks verified embedded asset preservation, JavaScript syntax, ZIP integrity and identical rebuild hashes.

## Performance and limits

The floor created 1,926 scene objects and 216 static batches. The unmodified 960 × 540 Chromium smoke run on software SwiftShader took 16.41 seconds for 31 animation callbacks during arrival, about 1.9 per second. The reported JavaScript heap was about 112 MB. Software rendering here was very slow. Target PC frame rates, audio mix and the clarity of unaided navigation remain unverified.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| Standalone HTML | 56,540,050 | `93686fb12aa19a39bf628975ea06db4b95e29f723e442cce60859fbe7630324d` |
| Offline ZIP | 41,778,056 | `b4e8d012c66c036ccee7ee55d30e5aa1cd5eb5b7ceba299bf978164c78539771` |

The HTML grew by 44,819 bytes over V310. The ZIP includes the game and a launch guide. The versioned sources, screenshots, package and checks form the recovery point for Stage 1.

## Review before Stage 2

The first questions for playtesting are whether the headquarters reveal lands, whether A7 feels convincingly small from outside, and where players lose the route without the map. Check frame pacing on an accelerated PC, especially on the causeway and in the stacks.

Stage 2 would test an isolated displaced doorway, continuity of facing and equipment, and safe backtracking and retry. The five-pass corridor, enemies, resource placement, secrets, Lost IDs, final furnishing, Commander dialogue and the eventual transition remain later work. No Commander boss or Floor 10 is included.
