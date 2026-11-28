# V14.6B.250 — Terminal Readability

- Rebuilt shared terminal frames with a deeper monitor casing, rear cover and vents.
- Replaced the two projecting keyboards with one keyboard on the interaction side, individual keys, a neck and a supporting bracket.
- Added a status panel: the current terminal objective reads NEXT OBJECTIVE / AWAITING INPUT with a blinking cursor and gently pulsing side lamps.
- Other terminals show STANDBY or COMPLETE. Floor 5 security requirements show SECURITY HOLD; active transfers show PROCESSING.
- Uses the existing mission targets and access state; no new waypoint gates. The War Room console becomes active again when the return report is due.
- Caches status textures and keeps animated lamps out of static rendering batches.

Validation: front, side and rear browser captures; objective selection, security hold, readiness, cursor frames, completion and next-terminal transition assertions. Access interactions and security prerequisites checked across Floors 1–4, all five floor renders, and Level 5 sabotage/return/completion/replay regression.

Retains the latest five builds, V246–V250.
