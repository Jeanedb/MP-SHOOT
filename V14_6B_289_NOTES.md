# V14.6B.289 — Inspection Lockdown

Pass 3 strengthens the first muster encounter and the local lockdown ending. The assignment order, wing routes and established Garrison footprint remain available.

## Inspection formation

The initial muster detail now has a shield leading two ground shooters, supported by the existing inspection-gallery guard. The detail holds its positions until the player advances into the hall, approaches a gallery route or hits a member of the formation. This gives the arrival a short observation beat. Ground defenders stay around the parade pad; elevated guards retain their gallery positions.

Added solid steel cover on the pad and two gallery dividers. Players can flank the pad cover, take either gallery approach or pass around the dividers. These props block shots as well as movement. The narrow corridor and its charged LIDAR payoff are preserved. No hall exits are locked behind this fight.

## Local lockdown and release

After all three assignments and the return to Duty, the muster bulkhead seals and security takes remote control of the Duty doors. Four return defenders occupy the muster pad and gallery. Four more stage behind the closed Processing and Interview doors, then deploy when those doors open. Deployment waits if the player can see or is too close to the staging positions.

Reception's manual release starts an eight-second contactor cycle with one interaction. The player can move and fight while it runs. A compact progress display, three physical contactor lamps and door beacons communicate the state. Reception gains a solid side screen and modest health and C8 ammunition supplies to support movement between its existing desks.

Completing the cycle opens the bulkhead and releases the entrance elevator. The hall detail becomes active as the bulkhead clears, giving the return journey an occupied parade pad and elevated defenders. The gallery and hall perimeter remain alternative approaches.

There is no escape deadline, requirement to hold the interaction button, compulsory kill count or extra assignment. The timed blast-door escape remains reserved for Level 8.

## Checkpoints and validation

Checkpoints retain deployment, door poses, release progress and individual actor state. Retrying rebuilds the same crew ordering and preserves killed defenders without duplicating reinforcements.

- Passed JavaScript syntax and browser/WebGL checks, and reviewed the rendered formation, gallery cover, Reception fight, release states, full map and desktop HUD at 1024 and 1920 pixels wide.
- Verified the arrival pause, formation activation, cover shot collision, all eight reinforcement spawn sightlines, staged door clearance and elevated defenders' live movement.
- Verified the release while all eight security members were alive, repeated interaction without restarting it, pause/map behaviour, and delayed deployment when the player occupies a staging room.
- Exercised actual death/retry before deployment, midway through the cycle and after release, including a dead security member, saved door states and repeated retries.
- Walked both gallery ramps, new cover passages, Reception, the range-gallery route, Services and both return approaches on the actual collision geometry.
- Completed all six assignment orders after briefing and all six before briefing through release and elevator departure. Checked campaign loadout carry-over, completion/save and restoration of the Floor 6 scene and HUD.
- Actual charged LIDAR cleared the six corridor enemies. Scripted C8 smoke checks used normal health and armour, real weapon cooldowns, reloading, live enemies and projectiles; they survived the hall fight and Duty-to-Reception release fight.

The scripted combat checks establish that the encounters function; human playtesting is still needed for final difficulty and pacing. One planned pass remains: atmosphere and editing, including wing lighting/materials, environmental storytelling, the Sgt Major's presence and trimming repetition. The approved Level 6 Visual Lab 18 remains separate.
