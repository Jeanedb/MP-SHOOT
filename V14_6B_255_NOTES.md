# V14.6B.255 — Operations Clarity and Visibility

Addresses the four priority findings from the V254 Level 5 review.

- Resets Level 5's contextual interaction hint before selecting a nearby action, preventing terminal prompts persisting in unrelated rooms.
- Access readers prioritize missing credentials (ACCESS REQUIRED), then additional scripted locks (SYSTEM HOLD), then ACCESS GRANTED. This reader behavior applies to every floor.
- Level 5 door prompts and denial messages name the relevant Workshop, Planning, War Room or field-link prerequisite. The blue-controlled Planning service entrance also receives matching access identification.
- Moved Personnel Records to the east wall, leaving the duty roster and its sticky note visible.
- Added low cyan aisle guides, restrained local rack illumination and exit cues in the mandatory server farm. Room-wide darkness is retained and the guides do not add collision.

Validation: stale-prompt reproduction now clears; required/hold/granted reader states and specific denial guidance; separate board placement; server path reachability and nonblocking guides; replay without duplicate guides; representative Chromium renders. Full sabotage/forced return/entrance-elevator completion/replay regression and all five floor renders passed without browser errors.

This pass leaves secret design and combat/supply balance for a separate playtest-led pass.

Retains V251–V255; earlier builds remain in Git history.
