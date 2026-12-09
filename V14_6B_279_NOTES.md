# V14.6B.279 — Garrison Connections

Level 7 collision and architectural connection pass, based on V278.

## Changes

- Movement and navigation now account for collider height on Level 7. Upper walls and rails no longer create invisible barriers on the floor below them.
- Raised galleries and the viewing office have visible closed bases matching their blocked footprints. This makes the limits of the single-height floor layout clear.
- Inspection and range ramps have continuous side panels and end caps, with shot collision beneath the slope and clear walking surfaces above it.
- Flush brass thresholds join ramp landings and galleries. Doorless framed openings clarify the training, range/exercise and duty/personnel connections.
- Full three-dimensional shot collision remains in use. The red, black and brass palette, lava layout, mission progression and rigid rising blast doors are retained.

## Validation

- JavaScript syntax check passed.
- Height-aware movement and navigation checks passed for overhead clearance and low solid obstacles.
- Low shots hit visible gallery and ramp bases; upper gallery paths remain clear.
- Sixteen connection routes checked, plus actual player movement up both ramp types, down the inspection ramp and across both gallery landings.
- Elevated combat, floor blocking and the live closing blast door passed.
- Checkpoint restoration, released-state retry, elevator departure, campaign save and original Level 6 restoration passed.
- Render checks completed without page errors or WebGL errors; ramp and connection screenshots reviewed.

Automated checks cover the authored routes and regression cases above; this is not a claim that every possible player position has been exhaustively tested.
