# MP SHOOT V14.6B.315 · In Perpetuity

[Download the standalone ZIP](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V315_IN_PERPETUITY.zip) · [Builder and tests](tools/level9_v315/README.md)

Extract the ZIP and open **PLAY_MP_SHOOT.html** in a WebGL desktop browser. Pick **Choose a Floor → 09 Beyond Jurisdiction**. The transfer chute from Floor 8 also works.

## Executive Access

**Try this before picking up the posting order.** From Strategic Command, take the Executive passage into the conference chamber. Head for the sign promising **LAST PARADE / 48 m**. See how far you can get. Then turn around.

![The repeating arches leading toward Last Parade](docs/level9-v315/long.png)

The mouth of the passage stays within a few steps. You can walk straight out, even if you entered backwards. A teal sign points toward Central Registry. The map marks the loop with ∞ while your order is pending. Press **M** to see the gold route.

![Looking back toward the nearby conference chamber and the Registry sign](docs/level9-v315/back.png)

## The Eternal Archives

Enter through Records Retention A7 or the Registry passage off the conference chamber. Take the ramps to the Lower Index and stand on the inspection glass between the filing towers. Look up.

![Cold service lights and record drawers receding into the upper darkness](docs/level9-v315/lamp.png)

Then look down.

![The view through the walkable inspection glass into the furnace-lit lower tiers](docs/level9-v315/pit.png)

The ramps and galleries are walkable. The distant tiers are scenery. Follow the centre ramp between stacks A and B and press **E** at Central Registry to collect your posting order.

![The route between filing towers to Central Registry](docs/level9-v315/ramp.png)

## Distance reinstated

Return through the north gallery. Executive Access now leads directly to the Narrows and on to Last Parade. There is no door to operate. Use the terminal at the Threshold to end the walkthrough.

![The same forward view after the posting order, with the Narrows visible ahead](docs/level9-v315/issued.png)

## Verification and scope

- Chromium tests drove movement through all 52 areas. A 25-second run advanced the scenery by 122 metres while the entrance stayed 3.25 metres behind the player. The return sprint reached the conference chamber in less than a second. The test also covered entering backwards, stopping, opening the map, pressing E inside the loop, returning with the order and replaying the walkthrough.
- Retrying at the observation gallery preserved equipment. Retrying at Central Registry kept the order and the route through the Narrows. The test reached the Threshold and left the practice save unchanged.
- The shell check sampled 12,466 wall and rail points, 7,250 points along exposed edges and 2,500 bridge heights. Rays from above and below confirmed slab thickness at 6,880 points in the Archives. The edge test triggered 50 falls and a safe landing on the parade square.
- The packaging check verified the two game scripts, original embedded assets, ZIP contents and a byte-identical rebuild. The screenshots use fixed camera positions in the game.
- The campaign test supplied a post-boss state on Floor 8. The chute and Continue both carried the same health, armour and ammunition into Floor 9. All-weapons practice preserved the saved campaign.
- Floors 1–8 each launched and rendered without WebGL errors. The extracted HTML ran offline with its regular frame loop, keyboard, mouse capture, map and WebGL. Chromium used software rendering and was slow. Hardware-accelerated frame rate on a patrol laptop remains unverified.
- Floor 9 remains an exploration preview without enemies, collectibles or persistent completion. Floor 10 is still pending. The separate holiday alpha is unchanged.
