# V317 · Proof of Life

[Download the offline game](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V317_PROOF_OF_LIFE.zip) · [Build and test instructions](tools/level9_v317/README.md)

**Your personnel record says you died in transit.** An eyewitness account from the deceased is insufficient.

Extract the ZIP, open **PLAY_MP_SHOOT.html** and select **Choose a Floor → 09 Beyond Jurisdiction**. You can also take the chute after defeating the Sergeant Major on Floor 8. **M** shows the plan and **E** uses the station in front of you. Floor 9 checkpoints last for the current run. Reloading after a campaign transfer returns you to the chute with your Floor 8 kit.

## Two ways to get started

The chasm gives you time to get your bearings and grab a C8. The first patrol is at Reception. Look for a shotgun in Security if you need one. After the Observation Gallery, pick either wing first. Both signatures are required.

**Grievances** is south of the gallery. Take a ticket at the red machine and appeal your death. The sign changes when the appeal is filed.

![The red ticket dispenser and the queue at Grievances](docs/level9-v317/appeal.png)

**Listening Station** is beyond the northern bridges. Transmit a voiceprint at the receiver bank. The guards can follow you around cover, so check the room before approaching the console.

![The receiver bank at Listening Station](docs/level9-v317/radio.png)

The gold line leads to a current objective. Red dots show nearby active threats and the remaining parade guards. Green crosses mark unclaimed first aid in areas you have visited.

![Map showing the northern route to the second proof](docs/level9-v317/map.png)

## Optional paperwork

Follow the violet dot to **Final Disposition** near Grievances. Burn the reserve roster at the furnace to keep three reinforcements off the square. You can also leave it intact for a longer fight.

![The reserve roster beside the furnace](docs/level9-v317/burn.png)

## Last Parade

Collect the **A7 posting order** at Central Registry in the Eternal Archives. Until you have it, the passage beyond the conference chamber repeats indefinitely. Turn back and you are only a few steps from the entrance.

There are **35 defenders** across Floor 9. You can bypass patrols on the way. Only the five guards at Last Parade and any reserves called to the square count toward opening the Threshold. Look up at both firing balconies.

![A guard advances across Last Parade in front of the sealed Threshold](docs/level9-v317/guard.png)

With the roster intact, the relief detail gives you just over three seconds of warning. Watch for orange circles on the ground and on the map. If you rush their position, the squad can switch ends of the square.

![Orange arrival marks before the reserve detail appears](docs/level9-v317/summon.png)

Clear the square and use the terminal beyond the gate for your debrief. Floor 10 and the Floor 9 collectible pass are still ahead. This preview leaves your Floor 8 campaign record intact.

## Verification

- Tested all 35 starting positions and the 52 supplies placed for the default preview kit. A live C8 burst killed a defender, used ammunition and awarded points. Enemy fire reduced armour.
- Tested both objective orders, an early visit to A7, retries after an appeal and a fall, both reserve outcomes, the emergency relocation of a squad, the Threshold gate, the debrief and replay.
- Checked the 61-area layout and 72 connections, both approaches to 17 automatic gates, 80 falls and the parade balcony landing. The locked passage absorbed over 122 metres of travel. Turning back took under a second to reach the entrance.
- Simulated the end of Floor 8 after the boss fight. The chute and campaign resume preserved health, armour and C8 ammunition. All-weapons practice left the saved campaign intact.
- Checked script syntax, embedded assets, ZIP contents and a byte-identical rebuild.

These are scripted Chromium tests with software WebGL. The traversal check used damage protection and scripted guard removal. Separate combat checks used live weapons and selected firing positions. The screenshots use staged viewpoints. Human playtesting is still needed for ammunition balance, combat difficulty and performance on patrol computers.

The unmodified HTML extracted from the ZIP passed startup, mouse capture, movement input, map toggling and WebGL checks with no external requests. The managed browser blocks direct `file://` navigation, so Playwright supplied those bytes at a local test address. Software rendering on the shared runner was very slow, with 31 frames in about 81 seconds at 960 × 540.
