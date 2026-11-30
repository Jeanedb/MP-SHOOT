# V14.6B.253 — Access and Objective Freedom

- Removed ordinary enemy-clearance gates from terminal interactions and access authorization across the campaign, including the Floor 2 range authorization, Floor 3 review/transfer progression, Floor 4 review/disclosure/routing tasks and all Floor 5 objectives.
- Ordinary Floor 2 reinforcement encounters no longer seal their exits. Encounters, active enemies, damage and boss fights remain in place.
- Kept task dependencies: access permissions, prior submissions, server network restoration and report/override order still matter.
- Floor 5 Control transfer finishes on its timer with response enemies alive. It releases the entrance elevator; only operating that control from inside its cabin completes the level. The former southern lift is out of service and marked OFFLINE on the map.
- Updated objectives, terminal status text, departure instructions and map target.
- Added fixed colored frame strips and two-sided labeled readers to blue/red/green/gold access doors. Readers distinguish ACCESS REQUIRED, ACCESS GRANTED and SYSTEM HOLD without changing the door's identifying color. The visuals follow the actual access state, including retained story/boss holds.

Validation: live-enemy terminal/authorization tests across Floors 1–5; task prerequisites retained; response timer completes without enemy kills; only the entrance cabin permits Floor 5 departure; full sabotage/service/cave/completion/replay regression. All five floors render without browser errors. Door readers/frame render and granted/hold states checked.

Retains V249–V253; earlier builds remain in Git history.
