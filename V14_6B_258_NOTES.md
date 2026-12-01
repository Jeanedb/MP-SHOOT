# V14.6B.258 — Living Excavation / Predator Swarm

Refines Floor 6 around the requested opening sequence and living excavation.

- Built rooms reuse Floor 5's actual Police Operations wall and floor materials, including the blue-grey/white walls and gold stripe. Adds Pol Ops identification on clear wall sections.
- The elevator arrives with normal lights. Stepping out triggers a one-time mains failure, relay sound and emergency-lighting state. Battery beacons and two surviving excavation worklights keep the route and generator readable. Generator activation restores the main fixtures after the existing blackout/reveal.
- The biomass mouth, throat, lobes and veins now breathe through animated geometry. Adds tapered roots reaching along rock and floor, hanging strands and swollen growths. Animated meshes are excluded from static rendering batches and reset on replay.
- The abandoned dig includes a tracked drilling rig with articulated boom and drill head, hoses, wheelbarrow, opened tool case, dropped excavation tools, core-sample trays and a fallen worklight. The main retreat path and console-to-mouth sightline remain clear.
- Replaces steady pair spawning with uneven groups and gaps. Individuals have varied emergence timing, surface preference, size, wall height, ceiling position, speed surges, brief hesitations and body lean.
- Pursuit steers around nearby brood actors instead of maintaining identical rails. Close attacks have readable tells, short predictive lunges, varied recovery and a limit on simultaneous attackers. Crawlers that land can continue on the ground. Sealed-door contacts spread near the entrance rather than all stopping on one line.
- Keeps the 120-crawler encounter budget, with a revised cap of 44 living brood crawlers so individual movement remains readable. The swarm is shootable and killing it remains optional.
- Preserves blast-door containment, the powered deeper route, WO encounter, far-side release, shared entrance elevator, secrets, collectibles and campaign inventory carry.

Validation: actual Shift+W retreat with a reaction delay; physical containment and shot blocking without kills; full WO/release/elevator completion and replay; ordinary weapon kills and lethal stationary-player pressure. Dedicated browser checks verify the exit-triggered lighting state, actual breathing vertex changes, dynamic batching exclusion, varied measured pursuit speeds and tell/pounce/recovery states, population cap and replay reset. Campaign continuation, map pause/input, both secrets and save/resume passed. Full Floor 5 sabotage/forced-return/elevator/replay regression and Floors 1–5 renders passed without browser errors. Representative scene screenshots, JavaScript syntax and Git whitespace checks passed.

Combat pacing and atmosphere remain open to playtest feedback. Floor 7 is not implemented.

Retains V254–V258; older builds remain in Git history.
