# V14.6B.260 — Crawler Agility / Blackout Sequence

- Gives the generator a light painted housing with hazard markings, minimum surface brightness on unlit faces and an additional side identification plate. This keeps it readable independently of the spotlight direction.
- Replaces the previous starter-first staging with immediate blackout, generator noise at 2 seconds, crawler scream at 4 seconds, then lights and initial swarm at 4.18 seconds. Removes the old low generator-like effect at emergence. Input cannot restart the sequence; pause and replay remain supported.
- Applies surviving-hit grip behavior to all crawler actors, including Level 5, the Level 6 brood and the Police Operations WO. Ordinary damage no longer adds the generic stun that detached them from surfaces. Pain feedback and damage remain; CEW incapacitation and death physics remain effective.
- Sustained crosshair tracking triggers a short evasive jump after roughly 0.65–0.9 seconds, slightly sooner while aiming down sights. Only the nearest visible aimed crawler reacts. Cooldowns prevent continuous dodging.
- Clear wall, ceiling and floor destinations are selected from existing attachment nodes and local Level 6 geometry. Jump arcs are checked for obstruction before starting and during travel. The brood resumes pursuit after landing. Some surviving hits can trigger the same reaction.
- Crawlers remain damageable in flight. Lethal hits still kill, drop rewards and score normally. Presentation-only WO actors retain their scripted choreography.
- Preserves pickup relocation, work spotlights, the clear retreat lane, containment, objectives and campaign progression.

Validation: browser checks for no forced fall after surviving hits on Level 5 crawlers, the brood and WO; sustained-aim evasion, brief-aim/cooldown behavior, occlusion and containment by closed blast doors; actual weapon-ray hits and damage during evasion; stable landing and single lethal score. Exact blackout/motor/scream/reveal timing, duplicate input and replay reset passed. Generator side-view screenshot and shader checks passed. Full Floor 6 retreat/containment/WO/release/elevator/replay route, campaign carry, map input/pause, both secrets and save/resume passed. Full Level 5 sabotage/forced-return/elevator/replay regression and Floors 1–5 render checks passed without browser errors. JavaScript syntax and Git whitespace checks passed.

Retains V256–V260; earlier builds remain in Git history.
