# V14.6B.262 — Cavern Flow / Elevated Combat

- Rebuilds the lava as a continuous channel with shared joins and continuous banks. Extends it between the western wall and a small animated lava fall from the outer cavern wall, with a plunge pool and rock fissure surround. Updates the map to match.
- Replaces stepped ramp-wall and railing sections with closed beams following the actual floor slope. Adds catwalk edge girders, retains open grating, and closes the exposed outside face behind the western overlook.
- Fixes Floor 6 ordinary-enemy hit detection at negative elevations. Its previous near-range tracer used the legacy height-zero target region; the floor-relative tracer now applies to Floor 6 as well as Floor 5. Weapon range, damage, crawler orientation and solid-cover interception remain shared.
- Adds an annex firing balcony and two elevated Shooters overlooking the lower route. They retain the normal aim tell, burst, projectile, damage and status systems. Their searches remain on their own platforms. Those positions have longer detection distance and enough projectile lifetime to cross the cavern; player return fire is tested from below.
- Preserves the opening generator/swarm/containment sequence, objective freedom, WO encounter and return elevator.

Validation: reproduced missed lower-shelf/crossing hits in V261 and confirmed the fix. Sidearm, shotgun, C8 hip fire, C6 and lidar traces now damage lower-shelf enemies. Both elevated Shooters launch projectiles that reach and damage the lower player, receive return fire and respond to stun. Cliff/floor cover still blocks fire. Full retreat, expanded-route traversal, sloping catwalk movement, WO/release/elevator and replay checks passed. Campaign carry, both secrets, map pause/input and save/resume passed. Original blackout timing, crawler agility and Level 5/earlier-floor regression checks passed. Representative renders, JavaScript syntax, browser/WebGL and whitespace checks passed.

Retains V258–V262; earlier builds remain in Git history.
