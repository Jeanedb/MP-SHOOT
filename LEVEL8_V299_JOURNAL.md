# V299 feedback correction

User likes the pickup that is visible before its access route is known, dislikes the freestanding catwalk door, and endorses the grand red/gold arena. Preserve the two approved directions and make the door belong to architecture.

Environment returned ready. Created review branch `level8/catwalk-threshold` from V298 2876762; unrelated untracked files left alone. Located S3 at (116,33), +4 on the emergency catwalk. Its existing relay room ends at x104 and has a ground-level floor and twelve-metre interior ceiling.

Moved S3 to the actual relay exterior boundary at (104,33), floor 0, in a full-width facade connected to the room. Shifted the sixteen-metre descent from x100–116 to x104–120, preserving its 1:4 slope; main bridge and rail boundaries follow. Added visible foundation beneath the facade. The old x116 crossing now contains ordinary ramp/rails only. Full-body crossing uses the new door plane and opening; six leaves and all deadlines remain.

Pickup/guard definitions and all other room records are unchanged. The original LIDAR cell remains at (150,49); the screenshot sightline from (146.5,34.4) is retained. Arena, boss and atmospheric implementation is byte-identical. Checkpoint schema 298 retained because normal/relay safe milestones remain valid.

Validation includes native clear-crossing/ramp/open/closed movement and shot obstruction, actual Standard/Hard late combat routes through both halves, new S3 deadline/full-body/failure/retry, actual V298 save → V299 Continue, pickup access, native views, exact offline startup, syntax, source preservation and reproducibility. An initial second-difficulty test restored the first run's legitimate saved checkpoint; the test now clears its save between independent difficulty runs. The game correctly retained campaign continuation.
