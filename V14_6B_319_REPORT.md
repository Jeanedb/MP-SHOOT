# V319 · Compassionate Leave

[Download V319](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V319_COMPASSIONATE_LEAVE.zip) · [Original Floor 10 guide](V14_6B_318_REPORT.md) · [Build and test instructions](tools/level10_v319/README.md)

**Three leave requests. Pending since 1916.**

Extract the ZIP, open **PLAY_MP_SHOOT.html** and select **Choose a Floor → 10** for practice. To transfer a campaign, back up your save in Settings in the old file and restore it in V319.

## The long way to Operations

The walk from Reception now takes you through the ribs of something large enough to swallow Central Command.

![The rib cage frames the crown over Central Command](docs/level10-v319/gate.png)

Head north to Administration and take the east crossing marked **Compassionate Leave**. You can also enter from the north side of Operations. Both bridges lead to the same cavern. Press **M** to find the blue marker.

![The new loop between Administration and Operations on the floor plan](docs/level10-v319/map.png)

![Hands reaching into the crossing toward the Leave Office](docs/level10-v319/hands.png)

At the clerk’s desk, press **E** to approve the requests. Personnel will object. Clear the detail and watch the cages.

![Three applicants wait above the clerk’s desk and water cooler](docs/level10-v319/desk.png)

<details>
<summary>What happens if Brock signs?</summary>

The cages rise through the ceiling. You earn 500 points, medical supplies, armour, C8 ammunition and a checkpoint. The Commander can still call for reinforcements in the first phase. Unfortunately for her, the detail is on approved leave.

![The leave board updates and the cages rise into the shaft](docs/level10-v319/freed.png)

</details>

## The three original chains

This detour is optional. You can still break the three chains in any order and head straight to the Commander. The bridge to Operations now crosses between lava falls and hanging cages. Look beyond the ash walk and you’ll see who’s watching the prisoners.

![The crossing to Operations under the eclipse](docs/level10-v319/march.png)

![The invisible ash walk approaching Discipline](docs/level10-v319/ash.png)

![A horned skull above the prison and the Discipline seal](docs/level10-v319/discipline.png)

<details>
<summary>View the office after the first phase</summary>

![A giant skull and hands emerge beyond the fallen walls of the office](docs/level10-v319/balcony.png)

</details>

## Verification

- Walked the new loop in both directions. Checked repeat interaction, the Personnel encounter, the reward, checkpoint restoration, all three seals, the office gate, both reinforcement outcomes, the debrief, replay and practice save isolation.
- The route tests used scripted movement, damage protection and scripted eliminations. Screenshots use staged in-game viewpoints.
- Checked script syntax, unchanged embedded media, ZIP integrity and a byte-identical rebuild. The unmodified game extracted from the ZIP ran in Chromium through a Playwright test address with no external requests or WebGL errors. Mouse capture, movement input and map toggling passed.
- Software WebGL took about 106 seconds to render 31 frames at 960 × 540. Human playtesting on a GPU-equipped desktop is still needed to judge frame rate and combat balance.
