# V14.6B.287 — Garrison Assignments

Pass 1 of the Level 7 review: mission clarity, early exploration and reliable gallery placement.

## Assignments

- Welfare authority, range communications and the movement roster can all be recovered before the Duty briefing. Early recoveries count immediately and persist through the safe-checkpoint retry.
- The Duty briefing recognizes recovered assignments and lists only the outstanding work. Establishing contact remains required before requesting elevator release.
- The existing access counter now contains a compact checklist showing all three assignments as pending or complete. The elevator release remains visible after the override.
- The full map shows all three assignment markers and their locations from arrival, with cyan pending markers, green completion markers and a matching checklist. After briefing, gold guidance points toward the nearest outstanding assignment. A sole remaining assignment receives its specific objective heading.
- Completion guidance, Duty desk interaction labels and the departure debrief include the movement roster. Reusing a completed terminal does not reset progress or duplicate rewards.

## Gallery guards

Furniture clearance now uses Level 7's height-aware collision filtering while the level is being constructed. Previously that check ran while the shared startup path still reported Floor 6, treating the raised gallery bases as obstacles and relocating three guards onto the lower floor.

The two range-gallery guards and inspection-gallery shooter retain their authored positions and start at the correct elevation. Lockdown reinforcements also receive their floor height immediately.

Walking the assignment circuit also exposed navigation cutting diagonally across a lava-moat corner. Level 7's navigation grid now excludes the moat with a small edge margin, so routes stay on the existing walkways. The visible floor, lava hazard and unguarded edges are unchanged.

## Validation

- JavaScript syntax and browser/WebGL rendering checked.
- Verified the three initial elevated guards' exact positions, floor height and clearance, followed by 60 seconds of live gallery AI with the player on both elevations.
- Completed all six assignment orders after briefing, all six before briefing, and six mixed sequences through actual E interaction targeting and elevator departure.
- Checked pending, partial and completed HUD/map states; individual early-recovery checkpoints; remaining-task guidance; reserve reward idempotency; lockdown/release retry states; and reinforcement count.
- Walked representative arrival, assignment, Duty, override and return-elevator routes on the actual collision geometry with combat cleared and doors open.
- Reviewed the HUD at 1024, 1440 and 1920 pixels wide and the full map through M/Escape interaction.
- Checked Floor 6 campaign loadout carry-over, Floor 7 completion/save, and restoration of the original Floor 6 scene and HUD.

These checks validate progression and reliability. A normal-health combat balance playthrough belongs to the later encounter pass. The current layout, encounter compositions, range objective position, lockdown design and approved Level 6 Visual Lab 18 remain as before.
