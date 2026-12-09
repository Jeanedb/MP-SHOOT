# V14.6B.276 — Garrison / Level 7 first playable

The first Sgt Major level introduces an inhabited military garrison controlled by a man who still believes he is maintaining order. This is a playable foundation for iteration, rather than a final content or pacing lock.

## Spaces

A reception checkpoint leads into a tall muster hall with formation markings, an accountability board and massive steel containment doors. Accommodation, washrooms, a mess converted into a casualty refuge, equipment issue, classrooms, a firing range and an exercise hall surround it. Duty administration includes reception, the duty office, interviews and holding. Three ramps reach an inspection gallery and range firing positions. The Sgt Major's immaculate office and PRESENT personnel board are visible through a viewing window; he is not fought in Level 7.

The layout has 27 named areas including ramps, galleries and two secret rooms. It includes 19 initial combat contacts, eight finite lockdown reinforcements, ten IDs, two secrets, fifteen standing supplies and four optional reserve supplies.

## Playable flow

1. Leave the original elevator and report to the duty office to contact Ottawa.
2. Recover welfare duty authority in Accommodation and restore communications at the Firing Range, in either order. Neither requires clearing enemies.
3. Optionally release armour and ammunition at Equipment Issue after restoring communications.
4. Return to the duty office and request elevator release. The Sgt Major rejects Ottawa's authority and seals the muster hall. Enemies occupy the hall and gallery.
5. Reach the inspection-gallery override via the connected ramps. Override local lockdown and return to the original entrance elevator. Surviving enemies do not block completion.

Large bulkheads begin open between divisions. They move slowly with a mechanical cue when operated; the main containment door closes during the finale. The timed, sequential blast-door escape discussed for Level 8 is deliberately not implemented here.

Sgt Major and Ottawa announcements are text captions with synthesized PA/radio cues. Recorded character voices are not included. Logs establish denied evacuation and the insistence that missing personnel remain marked PRESENT.

## Integration

Mission Select includes Floor 7 / Garrison. Floor 6 completion offers Continue to Floor 7, carrying weapons, ammunition, health and armour. Campaign resume, completion, ID records and collection menus recognize seven deployed floors. The future fifteen-level structure has not renumbered existing levels. Level 8 remains a development placeholder at completion.

Floor 7 uses the established room, collision, weapon and inventory systems with its own progression, map, lighting, controls, arrival/departure and restart behavior. Returning to Floor 6 restores its original expanded room table. Its boss combat regression checks pass.

## Validation

- JavaScript syntax, finite geometry and representative hall, accommodation, range, gallery, office and duty-room rendering; no reported browser/WebGL errors.
- Twenty-three navigation segments through the wings, administrative rooms and gallery routes, including the lockdown detour.
- Actual interaction with all mission computers, both secret panels, the gallery override with surviving enemies and the entrance elevator.
- Actual sprint movement up/down both inspection approaches and the range gallery ramp, with player height following each surface.
- Briefing prerequisite, both wing objectives, repeat-input protection, one-time reserve reward, lockdown closure, override, departure and clean replay.
- An elevated guard fires and damages a lower player; return shots hit and damage the guard; gallery floors stop shots from below. Closing blast-door updates and rendering run together.
- Floor 6 campaign carryover, full-map pause/Escape, Floor 7 campaign save/read round-trip, completion and Floor 6 restoration.
- Existing Floor 6 WO coordination, finite reinforcements, evasion, nine weapon damage paths, release and restart remain valid.

Human first-play time, ordinary-health difficulty and navigation comprehension have not been measured. The earlier 20–25 minute target is a design intention, not a tested completion-time claim. The next pass should be driven by a normal playthrough.
