# V14.6B.257 — Biological Cavern / Brood Breach

Rebuilds the opening Floor 6 encounter around the requested scene.

- Replaces the cement generator corridor and chamber with an arched, uneven rock cavern and gravel floor. Adds failed/flickering practical lights, damaged equipment, casualties, blood trails, debris and containment warnings.
- The cavern starts behind heavy bolted metal blast doors with a readable BIOLOGICAL HAZARD / QUARANTINE / SEAL BLAST DOORS AFTER ENTRY warning above the opening. Manual controls are available on both sides, and the entrance starts closed.
- Continuous bundled power cables connect the generator, cavern and Lower Operations access door.
- Moves the generator workstation to face a large wall biomass with an irregular recessed brood hole. The generator machinery sits off the central sightline.
- Activation creates a full one-second blackout, followed by unstable lighting. Crawlers visibly emerge from the hole in successive groups; they no longer appear prepositioned throughout the passage.
- Ground, wall and ceiling routes pursue the player down the cave. The brood budget is 120 with at most 72 living brood crawlers at a time. Ordinary weapons can kill them; no kill count is required to progress.
- Sprinting back and closing the blast doors contains the swarm. This containment action releases the generator-powered route deeper into Lower Operations. Staying to fight remains possible and dangerous.
- Preserves the deeper coolant/WO/Exit Release loop, two secrets, ten IDs, original-elevator return, campaign inventory carry, save/resume and replay.

Validation: Chromium screenshots of the rock passage, aligned generator/biomass, hazard doors and emerging swarm; normal Shift+W movement from generator to refuge; pursuit by all four brood lanes; physical door containment and shot blocking without kills; full blackout and one-shot activation; ordinary weapon impact kills; stationary-player lethal pressure; deeper WO/release/shortcut/elevator completion and replay reset. Campaign carry, map pause/input, both secrets and save/resume checks passed. The full Level 5 sabotage/forced-return/elevator/replay regression and Floors 1–5 render checks also passed without browser errors. JavaScript syntax and Git whitespace checks passed.

This pass remains subject to player feedback on pacing, difficulty and visual polish. Floor 7 is not implemented.

Retains V253–V257; earlier builds remain in Git history.
