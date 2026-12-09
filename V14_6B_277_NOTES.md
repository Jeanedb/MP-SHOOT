# V14.6B.277 — Brass and Fire / Level 7 redesign

The garrison now imposes military order on a volcanic cavern: black polished surfaces, red panels and standards, brass trim, exposed rock and an engineered lava moat around the drill platform. The established wings, elevated combat, duty objectives and lockdown finale remain.

## Visual identity and environment

- Replaced the blue-grey environmental finishes with black, red and gold/brass materials. A Level 7-only shader adds view-dependent highlights to floors and brass; these are stylized highlights rather than true reflected scene images.
- Raised the central cavern vault and suspended the white route lights from it. Red MP standards and the maintained accountability board establish the Sgt Major's priorities.
- The central drill platform, perimeter walk and narrow ceremonial crossings stand over a continuous lava sheet, with visible channel walls, supports and regulation pipes. Moat edges and crossings have no guardrails. Existing elevated galleries retain their balustrades.
- Added a maintained lava-regulation station with tanks, pipework, an allocation computer, records and LIDAR spares. Its resource allocation contrasts with the neglected casualty refuge.
- Notices state: PERSONNEL WILL REMAIN WITHIN DESIGNATED WALKWAYS and EDGE PROTECTION DOES NOT REPLACE DISCIPLINE.

## Arrival and weapon opportunity

The elevator opens into a small preparation room. A manually operated room door reveals the security corridor. A provisional LIDAR allocation on the preparation bench provides a full cell and reserve, equips the weapon when collected and establishes a retry checkpoint. Final campaign weapon placement remains open; no weapon award has been added to the Level 6 WO.

The corridor has six enemies in a central file and two flanking guards. They hold briefly after the room door opens, allowing recognition and charging, then become active. A fully charged LIDAR test killed all six central enemies in one shot. The closed division bulkhead stops the beam before it reaches the drill cavern.

## Monumental blast doors

There are two major bulkheads: the seven-metre-wide cavern entrance and the twenty-two-metre-wide division seal. Both are eight metres high, larger than the Floor 6 biological containment door. Their travel takes approximately 6.7 simulated seconds, with mechanical rumble, retracting locking bolts and flashing movement beacons. The smaller wing doors are ordinary room doors. Infantry collision clears once there is sufficient space beneath a rising bulkhead.

The timed sequential blast-door chase remains planned for Level 8. Level 7 retains its single division-lockdown event and gallery override.

## Lava and retries

Player movement can leave a safe edge and fall into the moat. Lava contact is lethal. The failure screen offers Retry Safe Checkpoint. Checkpoints are recorded after arrival, LIDAR allocation, entry to the drill cavern and mission-stage changes.

Retry rebuilds the checkpoint's mission flags, inventory, enemy states, supply pickups, doors and secret-panel states. Campaign IDs already saved remain recovered. Tested retries during the lockdown and after lift release preserve progress without duplicating reinforcements or the optional reserve. The pause-menu mission restart still starts the level afresh.

## Validation

- JavaScript syntax, new shader compilation, representative arrival/cavern/moat/gallery/regulation views and no reported browser/WebGL errors.
- Provisional weapon acquisition, six-enemy piercing shot, closed bulkhead stop, safe bridge/perimeter navigation, real walking off an edge, fatal lava contact and nearby retry.
- Duty briefing, either wing objective order, reserve reward, eight finite lockdown reinforcements, gallery override, actual elevator departure and Floor 7 campaign save/read round-trip.
- Checkpoint recovery during the lockdown and after lift release; reinforcement and supply counts restore correctly. Bulkhead collision is checked below and above infantry clearance.
- Elevated guards can fire at and damage lower targets and take return damage; floors still block fire. Door motion, rendering and combat run together.
- The Floor 6 room table restores correctly. Existing WO coordination, finite reinforcements, evasion, nine weapon damage paths, release and restart remain valid.

There are 29 named areas, 29 initial living contacts including the opening detail and regulation guards, eight lockdown reinforcements, ten IDs and two secrets. First-play time and ordinary-health difficulty have not been measured. Character dialogue remains captioned with synthesized PA/radio cues, without recorded voices.
