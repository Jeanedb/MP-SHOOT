# V318 · The Chain of Command

[Download the ten-floor build](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V318_THE_CHAIN_OF_COMMAND.zip) · [Build and test instructions](tools/level10_v318/README.md)

**The Commander is aware of your existence.**

Extract the ZIP and open **PLAY_MP_SHOOT.html**. Select **Choose a Floor → 10** for practice or continue from the Threshold at the end of Floor 9. If you have a previous build, first back up your progress in its Settings menu and restore the file in V318. Some browsers give each downloaded HTML file its own save.

![Practice menu with Floor 10 at the bottom](docs/level10-v318/menu.png)

## Your appointment

Reception has the only decent carpet left in Hell. Pick up supplies on the way through. The skull gate opens as you approach.

![Reception with its waiting chairs and red runner](docs/level10-v318/entry.png)

Under the iron crown, choose any of the three bridges. Press **M** to see the gold route. Clear the defenders assigned to each wing and press **E** by its skull seal. Each severed chain falls into the lava. All three must come down before the east gate opens.

![The approach to Central Command under the eclipse](docs/level10-v318/central.png)

- **North · Administration** has a second shift working upside down. The violet transfer door on the west edge leads directly to Discipline.
- **South · Discipline** is across an invisible bridge. Follow the ash prints between the embers. A fall returns you to the last checkpoint when you retry.
- **East · Operations** has a model of the previous nine floors. Go around the table to reach the seal. Beyond it, resupply in Final Posting before entering the office.

![Administration with inverted desks and suspended chains](docs/level10-v318/admin.png)

![Footprints marking the ash walk over lava](docs/level10-v318/ash.png)

![The Discipline detail among the hanging cages](docs/level10-v318/prison.png)

## The Detachment Commander

The office seals behind you. Read the warning under the health bar, leave red areas and watch for reinforcements. The C8 ammunition in the office replenishes after 21 seconds. Death here lets you retry from the resupply corridor with the three chains already down.

<details>
<summary>Show the three phases and tactics</summary>

**I · By My Authority**

She has a stamp, a cup of coffee and the power to order reinforcements. Aim above the desk and move when a seal forms under your boots.

![The Commander at her desk](docs/level10-v318/co1.png)

**II · Command Presence**

The side walls fall away and the Commander flies over her desk. When the warning changes to **JUMP NOW**, tap **Space**. Move out of the target circle before she lands a dive.

![The Commander on the open platform](docs/level10-v318/co2.png)

**III · Final Authority**

Six arms, one file and a shorter recovery between attacks. Leave the red strips, watch your footing and keep a magazine ready.

![The final form of the Detachment Commander](docs/level10-v318/co3.png)

</details>

## Saving and scope

The campaign carries your kit through Floors 8, 9 and 10. Continue starts the current floor with the incoming loadout. On Floors 9 and 10 the extra checkpoints last for the current run. Defeating the CO records completion and enables replay. Practice stays separate. The 80 collectible IDs remain on Floors 1–8.

Brock stays in Hell. This build ends with the **Command Relieved** debrief. His apartment opening and the dropped flip phone, Ottawa call and credits are storyboarded in [IGERALD](IGERALD.md) for the cinematic pass. The CO uses original illustrated poses drawn by the game. Final sprite and audio production are still ahead.

## Checks

- Exercised the Floor 9 route through Last Parade, the Threshold and replay. Tested the save handoff separately with a completed Floor 8 record and a cleared Last Parade. Reloaded Floor 10 with the same health, armour and C8 reserve.
- Tested the Floor 10 route with protected movement and scripted defender clears, including denied access, the transfer, a lava fall, checkpoint recovery, the office lock, all three phases, victory and replay. Verified the sweep hits a grounded player and misses a timed jump.
- Ran a separate automatically aimed C8 duel from inside the arena with standard practice equipment, normal incoming damage, spread, magazine limits and reloads. One successful run used 171 rounds and ended at 69 health.
- Checked both embedded scripts, every embedded media URI against V317, the ZIP contents and a byte-identical rebuild. The screenshots are staged in-game views.
- Loaded the unchanged HTML extracted from the ZIP through a Playwright test address. The managed test browser blocks direct file navigation. Startup, mouse capture, movement input and the map passed with no external requests or WebGL errors.
- The headless Chromium software renderer took 103 seconds for 31 frames at 960 × 540 during testing. This was too slow to judge real-time play. Windows desktop browsers with GPU acceleration and difficulty for human players still need playtesting.
