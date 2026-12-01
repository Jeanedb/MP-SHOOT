# V14.6B.259 — Excavation Lighting / Reveal Timing

Implements the agreed readability and reveal-staging pass for Floor 6.

- Adds two aimed tripod work spotlights across the biomass and a separate generator work light. Actual fragment lighting uses directional cones, distance falloff and surface direction; the contribution is restricted to Floor 6's excavation. The rim and tendrils are readable while the recessed hole stays dark.
- Moves the generator forward from z=100 to z=97, gives its housing a clearer finish, adds a GENERATOR 06 / AUXILIARY POWER identification plate, vents and a red/amber/green status indicator. Cable runs connect the repositioned generator to the supply route and workstation.
- Moves the exposed fourth ID to (10.7, 92.2) and the nearby ammunition to (17.7, 91.8), toward the chamber entrance and clear of the animated growth. Adjusts the nearby floor beacon and displaced worklight accordingly. ID identity and collectible/pickup counts are preserved.
- Activation now runs a 1.15-second mechanical startup, a 1.05-second blackout, then a 0.65-second light-return interval without generator effects or crawlers before the first emergence. Repeated input cannot restart or duplicate the event. Timers pause with gameplay and reset on replay.
- Preserves the clear escape lane and existing pursuit, blast-door containment, deeper objectives, boss, secrets and original-elevator return.

Validation: Chromium scene inspection and GPU pixel comparison with the new spotlights enabled/disabled; fixture count and shader error checks; actual collection of the relocated ID; starter/blackout/quiet/emergence timing and duplicate-input checks; replay reset. The full Floor 6 route passed, including normal Shift+W retreat with a reaction delay, containment without kills, WO encounter, release and original-elevator departure. Campaign inventory handoff, map pause/input, both secrets and save/resume passed. The full Level 5 sabotage/forced-return/elevator/replay regression and Floors 1–5 render checks passed without browser errors. JavaScript syntax and Git whitespace checks passed.

Retains V255–V259; earlier builds remain in Git history.
