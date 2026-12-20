# Floor 9 · Unsafe Passage

**MP SHOOT V14.6B.313 · Beyond Jurisdiction**

[Download V313](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V313_UNSAFE_PASSAGE.zip) · [Build and tests](tools/level9_v313/README.md) · [Previous exterior pass](V14_6B_312_REPORT.md)

Extract the ZIP, open **PLAY_MP_SHOOT.html** and select **Choose a Floor → 09 Beyond Jurisdiction**. The Floor 8 transfer chute also leads here. Press **M** for the route and **E** at terminals. Browser storage can differ between downloaded files. Back up your campaign in Settings before switching builds.

![The first suspension bridge framed by the eclipse and the skull](docs/level9-v313/gallery.png)

## Two ways across

Five worn suspension bridges replace the straight decks on the main and service routes and the final ascent. The boards dip between supports. You can walk or sprint all the way across without jumping. Outside there are no handrails or invisible guards. The cables support the bridges and will not stop a fall.

![Weathered boards and outboard suspension cables above the lava](docs/level9-v313/planks.png)

At Sector 47 Outpost, turn right under the [Service Walk sign](docs/level9-v313/service.png). Cross the short bridge, turn left and look right along the longer crossing. The [Wall of Petitioners](docs/level9-v313/wall.png) is closest here. The wall and the chasm together contain 73 arms that reach and curl at different times. They cannot grab or hurt you.

![The Wall of Petitioners seen along the service bridge](docs/level9-v313/petitions.png)

[Command has posted the procedure for requesting relief.](docs/level9-v313/plaque.png)

## Inside Command

The headquarters, Records Retention and the outer post sit in cuts in the rock. A lit observation slit overlooks the approach. The eclipse and the impossible Archives remain. The headquarters interior keeps its clean panels, bright overhead lighting, office furniture and original signs.

| Outside | Inside |
| --- | --- |
| ![Command HQ cut into volcanic rock](docs/level9-v313/cliff.png) | ![The spotless strategic planning room](docs/level9-v313/command.png) |

## Falls and progression

Stepping off an exposed side leads to [lava contact](docs/level9-v313/lava.png) and a checkpoint retry. The inside edge of the Last Parade balconies drops onto the lower square. The enclosed Archives retain their original rails. The gold map route stays back from exposed edges.

This is still the Stage 1 walkthrough. Collect the posting order at Central Registry, pass through Executive Access and reach the Threshold. Floor 9 has no combat or persistent completion yet. The V310 patrol alpha remains separate.

## Verification

- A Chromium walkthrough visited 52 deck sections, checked all 61 connections with the command door locked and unlocked, crossed both routes, retried from the gallery after a lava death, retried with the posting order, reached the Threshold and replayed.
- Edge probes exercised 30 drops across both sides of the five spans, four other open edges and a safe balcony landing. The browser verified that the hand mesh changed between frames without a WebGL error.
- Static checks covered 2,500 bridge heights, 13,246 wall and rail samples, 5,710 exposed edge samples and 1,040 balcony seam samples. The exterior mesh check included open, half-curled and clenched hands. The headroom checks exclude the separate archive volume and small indoor ornaments.
- The campaign test started with a simulated Floor 8 post-boss state. The chute and Continue carried 73 health, 29 armour and 7/54 C8 ammunition into Floor 9. Practice kept the save intact and the optional loadout issued all nine weapons.
- The build test verified embedded assets, the original interior code sections, script syntax, the ZIP payload and a byte-identical rebuild. Screenshots use staged cameras. The movement checks ran separately.
- The extracted HTML ran unmodified in Chromium at an intercepted local test address with external requests blocked. Startup, pointer lock, the normal frame loop, keyboard input, the map and WebGL passed. Software SwiftShader took 15.97 seconds for 31 animation callbacks at 960 × 540 during arrival. Direct Windows file launch and hardware-accelerated performance are unverified.
