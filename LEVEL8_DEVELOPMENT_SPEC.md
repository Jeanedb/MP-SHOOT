# MP SHOOT — LEVEL 8: LOCKDOWN
## Full Level Architecture, Gameplay, Environmental and Boss Encounter Development

---

# PART A — DEVELOPMENT DIRECTION

## 1. Project context

Continue development of MP SHOOT using the latest working build.

MP SHOOT is an original retro-inspired first-person shooter combining satisfying combat, military bureaucracy, absurd humour, supernatural horror and a gradual descent into Hell.

The current campaign consists of ten main levels:

- Levels 1–2: Shift IC.
- Levels 3–4: Crime Reader Sgt.
- Levels 5–6: Police Operations WO.
- Levels 7–8: Sergeant Major.
- Levels 9–10: Commanding Officer.

Level 8 is the second and concluding level of the Sergeant Major's domain.

The campaign may eventually expand to fifteen levels, providing three levels per command figure. However, that expansion is outside the scope of current development.

The immediate objective is to complete a satisfying ten-level campaign.

Level 8 must therefore conclude with the Sergeant Major boss encounter and subsequent progression into the CO's domain.

## 2. Central creative identity

The central creative theme of Level 8 is:

**The Sergeant Major is attempting to impose absolute control over a situation that is increasingly beyond his control.**

The entire facility should become an instrument of discipline, containment and authority.

The Sergeant Major should not simply send enemies after Brock. He should actively interfere with Brock's progress through security infrastructure, military personnel, access restrictions and eventually a facility-wide lockdown.

His defining characteristic is his obsession with order, discipline, conformity and obedience.

The player should gradually undermine all four.

Each major antagonist should have a distinctive gameplay identity:

- Shift IC: Aggression.
- Crime Reader Sgt: Punishment.
- Police Operations WO: Predation.
- Sergeant Major: Control.

Level 8 should express control through its architecture, encounters, environmental storytelling, lockdown mechanics and eventual boss encounter.

## 3. Development philosophy

The current Level 8 implementation is a functional first playable prototype.

Retain useful existing systems, but substantially improve the level's identity, architecture, gameplay variety, atmosphere and pacing.

Prioritize:

- Enjoyable gameplay.
- Responsive movement and combat.
- Distinctive environments.
- Meaningful enemy encounters.
- Clear navigation.
- Memorable scripted events.
- Military humour.
- Reliable progression.
- Fair difficulty.
- Performance.

Do not confuse increased level size with improved level quality.

Every major room should serve an architectural, gameplay, narrative or atmospheric purpose.

Avoid unnecessary expansion, repetitive corridors and rooms that exist solely to increase the level's size.

## 4. Preliminary inspection

Before implementation, inspect the latest effective versions of:

- Level 7 architecture and environmental identity.
- Level 7 blast doors.
- Blast door geometry, textures, animation, collision and audio.
- Current Level 8 room definitions.
- Existing Level 8 lockdown mechanics.
- Shutter activation and timing systems.
- Emergency relay room.
- Existing checkpoint and section retry functionality.
- Enemy placement, navigation and collision.
- Existing collectibles and secrets.
- Extraction elevator.
- Available vertical traversal systems.
- Lighting and environmental effects.
- Existing audio and dialogue systems.
- Boss encounter systems used in earlier levels.
- Campaign progression and inventory persistence.

Inspect the latest effective implementations, including any subsequent overrides.

Identify existing systems that can be retained, improved or repurposed.

Do not duplicate functioning systems unnecessarily.

Do not rewrite the engine.

---

# PART B — OVERALL LEVEL STRUCTURE

## 5. Level progression

Develop Level 8 around seven principal gameplay sections.

### SECTION 1 — Arrival and Disciplinary Complex

Conventional exploration, environmental storytelling, military humour and combat.

### SECTION 2 — Escalating Restrictions

The Sergeant Major progressively interferes with Brock's movement and access throughout the facility.

### SECTION 3 — Total Lockdown

A substantial run-and-gun escape sequence involving progressively closing blast doors, enemy pursuit and forward defensive encounters.

### SECTION 4 — Containment Failure

Brock successfully breaches the containment system. The Sergeant Major abandons his reliance on automated containment.

### SECTION 5 — Recovery and Preparation

A short period of relative safety allowing the player to reload, recover and prepare for the final confrontation.

### SECTION 6 — The Final Inspection

A distinctive Sergeant Major boss arena and climactic encounter.

### SECTION 7 — Extraction

The Sergeant Major is defeated. Brock receives appropriate campaign communication and descends into Level 9.

## 6. Emotional and gameplay pacing

The intended player experience should progress through:

Familiarity → Confidence → Interference → Frustration → Anticipation → Urgency → Desperation → Relief → Confrontation → Victory.

Do not maintain maximum combat intensity throughout the entire level.

The contrast between conventional exploration and sudden lockdown is essential.

Similarly, provide a short recovery period between the lockdown and boss encounter.

The player should not enter the boss arena already exhausted by an excessively prolonged escape sequence.

The lockdown is the signature gameplay event.

The Sergeant Major boss encounter is the narrative and combat climax.

---

# PART C — ARCHITECTURE AND ENVIRONMENTAL IDENTITY

## 7. Overall architectural direction

Level 8 should resemble a substantial underground military disciplinary, movement-control and containment complex.

Combine:

- Brutalist military architecture.
- Reinforced concrete.
- Institutional corridors and offices.
- Monumental symmetrical spaces.
- Heavy industrial security infrastructure.
- Hydraulic machinery.
- Blast doors.
- Security observation areas.
- Selected elevated galleries and catwalks.
- Natural subterranean formations where appropriate.
- Increasingly infernal architecture.
- Supernatural corruption.

The Sergeant Major's obsession with discipline and order should be reflected in the physical environment.

Unlike the Police Operations WO's irregular biological hive, the Sergeant Major's domain should remain highly organized.

Even supernatural corruption may appear deliberately trimmed, constrained, symmetrical or arranged around military infrastructure.

Introduce variation in:

- Room dimensions.
- Ceiling heights.
- Architectural shapes.
- Elevation.
- Materials.
- Lighting.
- Environmental purpose.
- Combat opportunities.

Avoid constructing another series of uniformly rectangular rooms connected by long corridors.

## 8. Supernatural progression

Level 8 should demonstrate noticeable progression toward Hell.

The environment should be more overtly corrupted than the Police Operations WO levels while retaining recognizable military infrastructure.

Potential environmental features include:

- Impossible cracks extending into apparently bottomless spaces.
- Infernal architectural shapes emerging through concrete.
- Unnaturally symmetrical biological formations.
- Organic growth constrained by military infrastructure.
- Industrial machinery operating despite impossible damage.
- Distant supernatural activity visible through observation windows.
- Military banners suspended above enormous subterranean chambers.
- Ordinary offices surrounded by increasingly impossible architecture.

Maintain the established campaign concept of preserved pockets of absurd normality.

Do not fully transform Level 8 into Hell.

Levels 9 and 10 must retain sufficient room for further visual and supernatural escalation.

The eventual Level 10 identity remains:

**Hell with office furniture.**

---

# PART D — PRINCIPAL ROOMS AND EXPLORATION

## 9. Arrival and Movement Control Centre

Expand or refine the existing arrival and movement intake area.

Create a recognizable military movement-control facility containing:

- Administrative desks.
- Security screening stations.
- Personnel movement records.
- Observation windows.
- Communications equipment.
- Access-control terminals.
- Blast door status displays.
- Military signage.
- Appropriate security barriers.

Introduce a display identifying Brock as unauthorized personnel.

Suggested display:

PERSONNEL: CPL BROCK T. MAGNUM

MOVEMENT AUTHORITY: REVOKED

COMPLIANCE STATUS: UNSATISFACTORY

THREAT CLASSIFICATION: ADMINISTRATIVE

The Sergeant Major should communicate with Brock early in the level.

Initially, the Sergeant Major remains relatively composed and confident that normal military disciplinary measures will resolve the situation.

## 10. Corrective Holding Wing

Introduce or repurpose an area as a disciplinary holding facility.

Include:

- Several holding cells.
- A processing desk.
- Security barriers.
- Observation windows.
- Personnel records.
- Confiscated equipment storage.
- Selected damaged or corrupted cells.

Some cells should have been violently damaged by their occupants.

Others should remain perfectly organized despite the surrounding demonic infestation.

Potential disciplinary offences displayed outside cells:

- Failure to shave following biological transformation.
- Unauthorized possession of a seventh limb.
- Failure to maintain military bearing during exorcism.
- Improper placement of horns while wearing military headdress.
- Unauthorized resurrection following lights out.
- Failure to return issued equipment following death.
- Improper use of issued ceremonial equipment during possession.

Include meaningful combat and optional exploration.

Consider placing a Lost ID or secret within this area.

## 11. Inspection Barracks

Create a highly organized military accommodation area.

Potential furnishings include:

- Symmetrically arranged beds.
- Lockers.
- Polished boots.
- Uniform storage.
- Inspection markings.
- Personal effects.
- Cleaning equipment.
- Inspection records.

The environment should remain unusually clean and organized despite the surrounding corruption.

Potential environmental details:

- Organic growth carefully trimmed around beds.
- Identical boots positioned beneath each bunk.
- A demonic appendage protruding from a perfectly made bed.
- A failed room inspection attributed to improperly folded towels rather than demonic infestation.
- A spotless inspection desk surrounded by damaged infrastructure.

This area should provide environmental humour, exploration and conventional combat.

## 12. Disciplinary Assembly Hall

Create a larger and visually distinctive conventional combat space.

Include:

- A substantial open assembly area.
- Symmetrical architecture.
- Military banners.
- Structural pillars.
- An elevated inspection platform or observation gallery.
- Clearly defined floor markings.
- Organized defensive enemy positions.

The space should resemble an underground military parade or assembly hall.

Use existing enemy types to create an encounter reflecting organized military discipline.

Potential enemy combinations:

- Shield enemies forming a defensive line.
- Shooters positioned behind defensive formations.
- Officers supporting subordinate enemies.
- Flankers entering from secondary passages.
- Chargers breaking formation once combat begins.

Do not simply increase enemy quantities.

Enemy placement should create meaningful movement, positioning and weapon-selection decisions.

This is a conventional combat encounter, not the Sergeant Major boss arena.

## 13. Containment Control Centre

Create a distinctive industrial area responsible for controlling the facility's blast doors.

Include:

- Hydraulic machinery.
- Large pressure gauges.
- Industrial pipes.
- Electrical cabinets.
- Security terminals.
- Mechanical control equipment.
- Blast door status displays.
- Observation windows overlooking portions of the containment route.

The player should recognize some of the machinery that will subsequently be used against them.

Consider allowing the player to observe an enormous blast door operating elsewhere in the facility before the lockdown begins.

This establishes the physical scale and mechanical identity of the doors.

The Containment Control Centre serves as the transition into the lockdown sequence.

## 14. Supporting rooms

Where useful, incorporate smaller supporting areas such as:

- Discipline administration office.
- Uniform inspection station.
- Security monitoring room.
- Maintenance workshop.
- Equipment storage.
- Personnel processing office.
- Hydraulic service alcoves.
- Emergency refuge rooms.

These rooms are optional architectural opportunities.

Do not implement every suggested room if doing so creates unnecessary repetition or development scope.

Reuse and repurpose existing Level 8 spaces wherever practical.

---

# PART E — ESCALATING SERGEANT MAJOR INTERFERENCE

## 15. Progressive restrictions

Before the main lockdown begins, establish that the Sergeant Major is actively interfering with Brock's progress.

Potential scripted events include:

- Revoking Brock's movement authority.
- Remotely locking a door Brock is approaching.
- Ordering nearby personnel to apprehend Brock.
- Activating security barriers.
- Redirecting enemy reinforcements.
- Restricting access to selected areas.
- Switching selected sections to emergency lighting.
- Issuing increasingly aggressive PA announcements.

These events should become progressively more severe.

The Sergeant Major initially treats Brock as a disciplinary problem.

As Brock continues advancing, the Sergeant Major increasingly treats him as a personal affront to military authority.

Interference should create interesting encounters, environmental changes and route variations rather than frustration.

Do not repeatedly interrupt gameplay with dialogue, forced waiting or unnecessary backtracking.

## 16. Suggested dialogue progression

EARLY LEVEL:

SGT MAJ: "Corporal Magnum, your movement authority has been revoked. Remain in your current location."

BROCK: "I'll take that under advisement."

AFTER BROCK CONTINUES:

SGT MAJ: "That was a lawful order."

BROCK: "Didn't sound very convincing."

FOLLOWING A MAJOR COMBAT ENCOUNTER:

SGT MAJ: "All available personnel are to apprehend Corporal Magnum immediately."

BROCK: "Finally. Some recognition."

APPROACHING CONTAINMENT CONTROL:

SGT MAJ: "Corporal, you are rapidly exhausting my patience."

BROCK: "Good thing I've got plenty of ammunition."

Use these as editable dialogue suggestions.

Preserve existing approved characterization and dialogue where appropriate.

If finalized voice assets are unavailable, establish named audio integration points and editable subtitles.

Do not introduce unsuitable placeholder voice synthesis.

---

# PART F — TOTAL LOCKDOWN

## 17. Lockdown activation

The lockdown must be initiated by the Sergeant Major against the player's will.

Do not require Brock to voluntarily activate a terminal that starts a timed escape challenge.

Trigger the lockdown when Brock reaches an appropriate location or completes a designated encounter.

Suggested activation sequence:

Brock enters the Containment Control Centre or an adjacent passage.

The Sergeant Major addresses him over the PA.

SGT MAJ: "Corporal, I have exercised considerable restraint in dealing with your conduct."

BROCK: "Yeah. I've been exercising too."

SGT MAJ: "All stations. Initiate total containment. Seal every sector."

BROCK: "Guess that's my cue."

Activate:

- Emergency warning lights.
- Facility-wide alarms.
- Hydraulic machinery.
- Progressive blast door movement.
- Enemy pursuit.
- Increased musical intensity where supported.
- A clear objective update.

Objective:

**BREACH CONTAINMENT — KEEP MOVING**

A blast door should close behind Brock while another begins closing ahead of him.

Provide sufficient warning for the player to understand the situation and react.

Do not remove player control for an extended cinematic.

The player should immediately recognize that remaining stationary is dangerous.

## 18. Progressive blast door mechanics

Develop the existing shutter mechanics into a connected progressive containment sequence.

Use approximately five to seven major blast doors as an initial design target.

Reuse the Level 7 blast door visual identity and reliable existing mechanics.

Each blast door should:

- Visibly descend from overhead.
- Feel mechanically heavy.
- Produce recognizable hydraulic sounds.
- Provide clear warning before closure.
- Physically prevent movement when closed.
- Affect enemy navigation.
- Communicate its current state visually.
- Produce appropriate mechanical impact feedback.

Use a combination of timed closures and progression triggers.

The player should frequently see a blast door beginning to descend ahead of them.

The threat should feel immediate and physical.

Avoid relying exclusively on an abstract countdown displayed on the HUD.

The player should feel that the facility itself is attempting to contain them.

## 19. Blast door timing

Calibrate each containment section according to:

- Actual traversal distance.
- Player movement speed.
- Available sprinting mechanics.
- Enemy placement.
- Obstacles.
- Reloading requirements.
- Expected combat interactions.
- Reasonable navigation mistakes.

The player must genuinely be capable of failing if they remain stationary or spend too long fighting.

However, a first-time player who understands the objective and moves decisively should have a reasonable opportunity to succeed.

Do not make the sequence dependent on memorizing the route.

Do not dynamically guarantee that every door remains open until the player reaches it.

The urgency must be genuine.

Use existing difficulty settings to adjust timing margins where appropriate.

## 20. Physical interaction with blast doors

Where compatible with the existing engine, allow blast doors to interact with enemies.

Potential interactions:

- Pursuing enemies become trapped behind closed shutters.
- Enemies caught directly beneath descending shutters receive damage.
- Closed shutters prevent enemies from continuing pursuit.
- Enemy projectiles cannot pass through fully closed shutters.
- Hydraulic impacts produce appropriate audio and environmental feedback.

A satisfying emergent gameplay moment should be possible where Brock narrowly passes beneath a closing door and a pursuing enemy is trapped or crushed behind him.

Validate all collision and damage behaviour.

Avoid:

- Invisible collision barriers.
- Clipping.
- Unfair instant deaths.
- Enemies passing through closed shutters.
- Player entrapment inside moving geometry.
- Permanent progression failures.

The crushing mechanic is secondary to reliable door movement and collision. If it creates substantial technical complications, prioritize reliable containment behaviour.

---

# PART G — LOCKDOWN ROUTE ARCHITECTURE

## 21. General route philosophy

Do not make the lockdown a single long corridor.

The escape should pass through several recognizable environments with different movement and combat requirements.

The player should constantly move forward, engaging enemies where necessary and making rapid decisions.

The sequence should reward:

- Movement.
- Situational awareness.
- Appropriate weapon selection.
- Target prioritization.
- Quick decisions.
- Efficient navigation.

The player should not be rewarded for methodically clearing every room before advancing.

## 22. Stage One — Containment Corridor

Introduce the lockdown mechanic through a relatively straightforward passage.

Include:

- A clearly visible closing blast door.
- Emergency warning lights.
- Limited enemy opposition.
- A straightforward escape route.
- Hydraulic machinery sounds.

This section teaches the player that stopping to kill every enemy may result in containment.

The first shutter should be comparatively forgiving.

## 23. Stage Two — Hydraulic Machinery Hall

Create a larger industrial room containing:

- Hydraulic equipment.
- Large mechanical structures.
- Pipes.
- Structural supports.
- Machinery platforms.
- Enemy firing positions.
- Multiple obstacles.

The player must move around machinery while fighting or avoiding enemies.

Maintain a clearly readable main escape route.

The next blast door should become visible at an appropriate point during traversal.

This section should introduce greater combat pressure and more interesting movement decisions.

## 24. Stage Three — Emergency Catwalk

Introduce vertical architectural variation.

Where supported by the existing engine, include:

- An elevated industrial catwalk.
- A lower machinery chamber or natural cavern.
- Industrial support structures.
- Visible supernatural corruption.
- Enemies positioned at different elevations.
- Emergency route markings.
- A visible containment shutter at the far end.

The player should briefly experience the scale of the underground facility.

Consider exposing a large infernal cavern beneath the industrial infrastructure.

Avoid difficult precision platforming.

The challenge should remain movement and combat under pressure.

## 25. Stage Four — Emergency Relay Room

Retain or repurpose the existing emergency relay room.

This should provide a short and natural interruption in the containment sequence.

Possible environmental explanation:

The containment system temporarily loses hydraulic pressure or encounters an administrative authorization conflict.

Allow the player a brief opportunity to:

- Reload.
- Collect limited ammunition.
- Recover health if appropriate.
- Reorient themselves.
- Prepare for the final containment section.

Do not require another manually activated countdown.

The containment system should resume automatically following a clearly communicated trigger.

This area may serve as an intermediate checkpoint.

## 26. Stage Five — Final Containment Line

Create the most intense portion of the lockdown.

The Sergeant Major deploys remaining available personnel to prevent Brock from reaching the next section.

Use a combination of:

- Pursuing Chargers.
- Forward-positioned Shooters.
- Flankers.
- Shield enemies.
- Supporting Officers where appropriate.

The final containment shutter should be visible before Brock reaches it.

The player must break through or evade the defensive formation before the door closes.

Do not require elimination of every enemy.

The intended experience is a desperate final sprint through hostile opposition.

---

# PART H — COMBAT DURING LOCKDOWN

## 27. Lockdown-specific enemy placement

Use existing enemy types.

Do not introduce unnecessary new enemy classes.

Enemy placement should create pressure from both behind and ahead of the player.

Potential roles:

CHARGERS:

Pursue Brock from behind and discourage stopping.

SHOOTERS:

Occupy forward defensive positions and force movement decisions.

FLANKERS:

Enter from side passages and create unexpected pressure.

SHIELD ENEMIES:

Obstruct selected routes while leaving viable opportunities to evade or eliminate them.

OFFICERS:

Support organized defensive groups and reinforce the Sergeant Major's command identity.

Avoid excessive enemy congestion near shutter openings.

The player must not become permanently trapped by overlapping enemy collision volumes.

## 28. Combat philosophy

The lockdown should create a different combat rhythm from previous levels.

The player should occasionally choose to leave enemies alive because reaching the next shutter is more important.

Enemies should remain dangerous, but their primary purpose is to complicate movement.

Do not introduce:

- Mandatory kill counts during timed sections.
- Enemy-clearance doors during timed sections.
- Lengthy stationary encounters.
- Excessive ammunition scarcity.
- Unavoidable enemy blockages.
- Large enemy health increases.
- Excessive reinforcement spawning.

The challenge comes from simultaneous movement, combat and time pressure.

Enemy behaviour should reinforce the urgency of the sequence without making successful traversal dependent on perfect combat execution.

---

# PART I — CONTAINMENT FAILURE

## 29. Sergeant Major frustration

The Sergeant Major should react to Brock's progress throughout the lockdown.

Suggested announcements:

FIRST CONTAINMENT BREACH:

"Corporal, that was not an invitation to proceed."

SECOND CONTAINMENT BREACH:

"Reduce the containment interval."

THIRD CONTAINMENT BREACH:

"Who authorized these doors to remain open?"

EMERGENCY RELAY FAILURE:

"I don't care what the maintenance schedule says!"

FINAL CONTAINMENT LINE:

"I want every available member at the final containment line!"

The Sergeant Major should become increasingly frustrated as the containment system fails.

Avoid excessive dialogue that obscures important gameplay warnings.

## 30. Containment status displays

Introduce or refine electronic status displays throughout the facility.

Example:

DIVISION CONTAINMENT CONTROL SYSTEM

SECTOR 01: BREACHED

SECTOR 02: BREACHED

SECTOR 03: BREACHED

SECTOR 04: CLOSURE PENDING

OPERATIONAL STATUS: FULLY FUNCTIONAL

INCIDENT CLASSIFICATION: MINOR

ADDITIONAL PAPERWORK REQUIRED

Where practical, update selected displays according to actual gameplay progression.

The humour should arise from the bureaucracy refusing to acknowledge the obvious failure of the containment system.

## 31. Final containment failure

Following the final shutter breach, create a short scripted environmental resolution.

The containment system begins malfunctioning as a result of repeated closures, excessive demands or the Sergeant Major's attempted overrides.

Potential effects:

- Hydraulic pressure failure.
- Mechanical grinding.
- Sparks.
- Warning lights.
- A partially jammed shutter.
- Automated system warnings.
- A sudden reduction in alarm intensity.

Suggested dialogue:

SGT MAJ: "Override the safety interlocks!"

AUTOMATED SYSTEM: "Command authorization denied. Equipment damage detected."

SGT MAJ: "I AM THE COMMAND AUTHORIZATION!"

AUTOMATED SYSTEM: "Please submit a maintenance request."

BROCK: "Outstanding leadership."

The Sergeant Major finally abandons his reliance on the containment system.

SGT MAJ: "Enough! Open the final security gate."

AUTOMATED SYSTEM: "Warning. Opening this gate will compromise containment."

SGT MAJ: "I SAID OPEN IT!"

The final security gate opens, revealing the route into the Sergeant Major's personal domain.

BROCK: "Personal interview? I'm flattered."

Keep this sequence relatively short.

The player has overcome the facility's containment system.

The Sergeant Major will now attempt to stop Brock personally.

---

# PART J — RECOVERY AND BOSS APPROACH

## 32. Recovery area

Provide a short recovery area between the lockdown and boss encounter.

Allow the player to:

- Reload weapons.
- Collect ammunition.
- Restore health where appropriate.
- Collect armour where appropriate.
- Explore briefly.
- Discover optional environmental details.
- Prepare for the confrontation.

Do not introduce another lengthy objective or major combat encounter.

The recovery area should provide a deliberate contrast to the preceding urgency.

The alarms should diminish.

The environment should become quieter.

The player should recognize that something significant lies ahead.

## 33. Sergeant Major's personal domain

The approach to the boss arena should gradually transition from industrial containment infrastructure into monumental military authority.

Potential environmental features:

- Large ceremonial doors.
- Military banners.
- Display cases.
- Inspection records.
- Symmetrical columns.
- Ceremonial equipment.
- Elaborate rank symbolism.
- Precisely arranged furniture.
- Increasingly infernal architectural elements.

Consider including an immaculate Sergeant Major's office or inspection station immediately before the arena.

The surrounding facility may be collapsing, but this area remains perfectly organized.

Potential notice:

ALL PERSONNEL WILL REPORT FOR FINAL INSPECTION.

NO EXCEPTIONS.

---

# PART K — SERGEANT MAJOR BOSS ARENA

## 34. Arena identity — The Final Inspection

Create a substantial and visually distinctive boss arena provisionally titled:

**THE FINAL INSPECTION**

Alternative environmental designation:

THE PARADE SQUARE

The arena should express the Sergeant Major's obsession with authority, discipline, conformity and control.

It should visually contrast with every previous boss arena, particularly the Police Operations WO's irregular biological hive.

The environment should feel:

- Monumental.
- Symmetrical.
- Ceremonial.
- Oppressive.
- Militaristic.
- Increasingly infernal.

The architecture should communicate that this is the Sergeant Major's personal domain.

## 35. Arena architecture

Potential architectural features include:

- A substantial central parade or inspection square.
- An elevated inspection platform.
- Large symmetrical structural pillars.
- Enormous military banners.
- Heavy blast doors.
- Clearly marked floor sectors.
- Selected elevated observation galleries.
- Ceremonial architectural features.
- Reinforced concrete merging into infernal stone.
- Supernatural fissures.
- Unnaturally symmetrical demonic growth.
- Dramatic lighting.

Even the corruption should appear organized.

Organic growth may follow identical patterns along opposing pillars.

Military banners should remain evenly spaced.

Floor markings should remain immaculate.

The environment should resemble a military parade square constructed within an increasingly infernal cathedral.

Avoid making the entire arena visually red.

Use a deliberate combination of concrete, dark military colours, blackened stone, restrained crimson, industrial amber and supernatural lighting.

## 36. Arena gameplay layout

The arena must support enjoyable retro FPS combat.

Provide sufficient space for:

- Sprinting.
- Strafing.
- Dodging.
- Reloading.
- Weapon switching.
- Repositioning.
- Engaging enemies at different distances.

Use pillars and selected structures to break sightlines.

Avoid excessive furnishing or geometry that creates movement frustration.

Avoid creating a simple circular perimeter that becomes the only effective combat strategy.

Establish clearly recognizable arena sectors that may support future environmental control mechanics.

Potential arena elements include:

- Independently controlled blast doors.
- Side reinforcement entrances.
- Distinct floor sectors.
- Elevated command positions.
- Central inspection space.
- Distributed ammunition and health pickups.

Arena geometry should anticipate future boss mechanics without unnecessarily restricting player movement.

---

# PART L — SERGEANT MAJOR BOSS DEVELOPMENT

## 37. Boss creative direction

The Sergeant Major must be the concluding boss of Level 8.

His defining gameplay identity should be CONTROL.

The boss should not simply be a larger enemy with increased health and damage.

The encounter should express his obsession with controlling:

- Personnel.
- Movement.
- Space.
- Discipline.
- Formations.
- Access.
- Authority.

The player should gradually dismantle that control.

The lockdown sequence establishes the Sergeant Major's ability to manipulate the facility.

The boss encounter should build upon that established identity.

## 38. Provisional boss mechanics

The following are creative directions for subsequent boss development.

They are not finalized implementation requirements.

### A. Sector Containment

The Sergeant Major temporarily closes selected arena sectors using heavy security infrastructure.

This forces the player to reposition and adapt.

Any sector closure must be clearly telegraphed and leave viable escape routes.

### B. Inspection Detail

The Sergeant Major deploys organized subordinate enemies.

Reinforcements should arrive in recognizable formations or from clearly identifiable entrances.

Use finite reinforcement groups rather than uncontrolled spawning.

### C. Corrective Action

A distinctive, telegraphed heavy attack that forces the player to move.

The attack should communicate the Sergeant Major's physical power and authority.

### D. Formation Change

The Sergeant Major orders subordinate enemies to change their behaviour or positioning.

This could involve defensive formations, coordinated movement or temporary offensive pressure.

### E. Loss of Control

As the Sergeant Major approaches defeat, his organized behaviour deteriorates.

He becomes increasingly aggressive, frustrated and direct.

His obsession with discipline gives way to personal rage.

The final phase should communicate that Brock has destroyed his ability to control the situation.

## 39. Boss phase philosophy

A potential three-phase structure is:

PHASE ONE — AUTHORITY

The Sergeant Major remains composed, organized and confident.

He attempts to control Brock through deliberate attacks and environmental restrictions.

PHASE TWO — ENFORCEMENT

The Sergeant Major increases pressure, deploys subordinate personnel and makes greater use of arena control.

PHASE THREE — LOSS OF CONTROL

The Sergeant Major becomes increasingly aggressive and abandons some of his organized behaviour.

The player should experience a meaningful progression in the encounter rather than three identical phases with different health thresholds.

Do not finalize phase thresholds, attack timings, health values or damage values until the boss design has been approved and tested.

## 40. Boss development scope

During the initial architectural development pass:

- Establish the arena geometry.
- Establish potential environmental control sectors.
- Establish reinforcement entrances.
- Establish boss activation triggers.
- Establish arena entry and exit logic.
- Establish appropriate pickup locations.
- Establish future audio and dialogue integration points.

Do not independently finalize:

- The Sergeant Major's physical appearance.
- A new boss sprite sheet.
- Complete animation requirements.
- Final attack repertoire.
- Final health and damage values.
- Final phase thresholds.
- Final reinforcement quantities.

These elements require a separate creative design and balancing pass.

A temporary development exit or clearly documented testing mechanism may be retained while the boss is being developed.

However, the completed campaign version of Level 8 must include a functional and satisfying Sergeant Major boss encounter.

## 41. Boss combat fairness

The eventual encounter must preserve:

- Readable attack telegraphs.
- Avoidable damage.
- Reliable hit detection.
- Responsive movement.
- Meaningful weapon selection.
- Opportunities to reload and reposition.
- Finite reinforcement pressure.
- Fair environmental restrictions.
- Clear phase transitions.

Avoid:

- Unavoidable arena-wide damage.
- Permanent player entrapment.
- Excessive invulnerability.
- Arbitrary weapon resistance.
- Excessive boss health.
- Infinite reinforcements.
- Long periods of boss inactivity.
- Repetitive attacks without meaningful variation.

The boss should be challenging because of his behaviour and control of the environment, not simply because he takes a long time to kill.

---

# PART M — VICTORY AND EXTRACTION

## 42. Sergeant Major defeat

Following the eventual defeat of the Sergeant Major:

- Stop active boss attacks.
- Resolve temporary arena restrictions.
- Unlock the appropriate exit.
- Resolve remaining reinforcement behaviour.
- Update campaign progression.
- Provide satisfying audiovisual feedback.
- Communicate that the Sergeant Major's authority has ended.

Potential environmental changes:

- Security doors return to normal operation.
- Containment indicators deactivate.
- Military formations collapse.
- Command displays report an authority failure.
- Alarms diminish.
- Arena lighting changes.
- The previously restricted extraction route becomes available.

Potential status display:

COMMAND AUTHORITY: NOT DETECTED

DISCIPLINARY CONTROL: OFFLINE

PERSONNEL COMPLIANCE: UNSATISFACTORY

INCIDENT STATUS: CLOSED PENDING REVIEW

## 43. Extraction and campaign transition

Preserve or refine the existing extraction elevator.

Provide a short opportunity for the player to appreciate the aftermath of the confrontation.

Do not introduce another major combat encounter or lengthy assignment.

Include appropriate Ottawa communication consistent with the established campaign narrative and progressively diminishing promised rewards.

Review existing Ottawa dialogue before introducing new reward-related dialogue.

Do not contradict established campaign continuity.

The player should receive a clear indication that they are descending into the CO's domain.

The environment immediately preceding extraction may provide a restrained preview of the increasingly infernal architecture awaiting Brock.

Preserve the intended transition into Level 9.

---

# PART N — ENVIRONMENTAL PRESENTATION AND HUMOUR

## 44. Visual progression

During the opening section, use:

- Institutional military lighting.
- Weathered concrete.
- Dark green and grey surfaces.
- Military signage.
- Symmetrical architecture.
- Controlled supernatural corruption.

During escalating restrictions, introduce:

- Security warnings.
- Closed access barriers.
- Localized emergency lighting.
- Increased environmental tension.

During total lockdown, transition to:

- Amber and red warning lights.
- Moving hydraulic machinery.
- Mechanical alarms.
- Localized sparks.
- Dust and debris.
- Active containment displays.
- More aggressive environmental audio.

During containment failure, use:

- Malfunctioning equipment.
- Damaged lighting.
- Reduced alarms.
- Mechanical failure sounds.
- A gradual return to relative quiet.

During the boss approach and arena, transition toward:

- Monumental architecture.
- Ceremonial lighting.
- Deep shadows.
- Military banners.
- Infernal architectural elements.
- A sense of oppressive authority.

Maintain sufficient visibility throughout the level.

Avoid excessive flashing, darkness and camera shake.

## 45. Environmental humour

Use military disciplinary absurdity selectively.

Potential notices:

"Death does not constitute an approved absence."

"Personnel without legs are still required to attend parade."

"Freedom of movement is not an entitlement."

"Horns must not interfere with the proper wearing of headdress."

"All personal possessions must remain within the designated pentagram."

"Unauthorized resurrection following lights out is prohibited."

"Personnel are reminded that demonic possession does not exempt them from room inspections."

"All screaming must cease during quiet hours."

"Containment failure does not constitute authorization to leave the facility."

"Personnel are reminded that additional limbs must be declared through the appropriate administrative channels."

"Uniform modifications resulting from possession require prior approval."

"All personnel will maintain military bearing regardless of their current biological classification."

"Members are reminded that the end of the world does not constitute an early dismissal."

Use these selectively.

The humour should appear naturally within an otherwise threatening environment.

Do not turn every room into a comedy exhibition.

The Sergeant Major should take his own authority completely seriously.

The absurdity should arise from military discipline being applied to increasingly impossible circumstances.

---

# PART O — AUDIO AND GAMEPLAY FEEDBACK

## 46. Lockdown audio

Establish a recognizable audio identity for the lockdown sequence.

Potential audio elements:

- Heavy hydraulic machinery.
- Blast door warning tones.
- Mechanical grinding.
- Door impacts.
- Facility-wide sirens.
- Emergency announcements.
- Distant enemy activity.
- Electrical failures.
- Pressure release.
- Machinery malfunction.

Important door warnings should remain audible during combat.

Avoid overwhelming the player with constant overlapping alarms.

Use positional audio where supported.

## 47. Music direction

Establish integration points for:

- Normal Level 8 exploration music.
- Increasing tension during Sergeant Major interference.
- High-energy industrial metal during lockdown.
- Reduced intensity following containment failure.
- A distinctive Sergeant Major boss theme.
- Victory and extraction audio.

The lockdown music should reinforce forward momentum and urgency.

The boss music should communicate authority, aggression and confrontation.

Potential boss music identity:

Heavy industrial metal combined with militaristic percussion, oppressive rhythms and increasingly chaotic instrumentation.

Do not introduce large new audio assets unless necessary.

Use existing audio systems and editable integration points for future finalized music.

## 48. Physical feedback

The blast doors should feel substantial.

Use appropriate combinations of:

- Mechanical impact sounds.
- Restrained camera vibration.
- Localized dust.
- Sparks.
- Hydraulic pressure release.
- Warning lights.

Effects must correspond to actual gameplay events.

Do not allow environmental effects to interfere excessively with aiming, visibility or navigation.

---

# PART P — TIMING, CHECKPOINTS AND FAIRNESS

## 49. Escape duration

Target approximately 90–150 seconds of active lockdown gameplay as an initial design goal.

This is a flexible target, not a mandatory duration.

Determine the final duration through actual traversal and combat testing.

The sequence should be long enough to feel substantial but short enough to maintain excitement.

Avoid exhausting the player through excessive repetition.

Remember that a major boss encounter follows the lockdown.

## 50. Failure and retry handling

Preserve and improve the existing section retry system.

Create a checkpoint immediately before lockdown activation.

Use the emergency relay room as an intermediate checkpoint where appropriate.

Create an appropriate checkpoint before the boss encounter.

If the player fails:

- Clearly communicate whether they were killed or contained.
- Provide an immediate retry opportunity.
- Restore the appropriate checkpoint state.
- Restore shutter positions and timing.
- Restore enemy states.
- Restore relevant dialogue triggers.
- Restore player inventory and health according to established checkpoint behaviour.
- Restore relevant pickup and collectible states.
- Restore environmental effects and progression flags.

Do not require replaying the entire opening section after missing a shutter.

Do not require replaying the entire lockdown after dying during the boss encounter.

Prevent permanent softlocks.

Prevent checkpoint retries from duplicating ammunition, health, score or collectible rewards.

## 51. Navigation readability

During lockdown, the player should understand where to go without repeatedly consulting the map.

Use:

- Directional lighting.
- Emergency exit markings.
- Visible blast doors.
- Floor markings.
- Architectural composition.
- Clear route geometry.
- Appropriate objective indicators.

Do not introduce confusing junctions, mandatory puzzles or unnecessary backtracking during timed sections.

Important gameplay warnings should not rely exclusively on colour or audio.

## 52. Collectibles and secrets

Preserve the existing Lost IDs and secret opportunities, relocating them where appropriate.

Place most optional exploration before or after the timed lockdown.

Do not force the player to choose between collecting an important Lost ID and successfully completing the escape.

Preserve campaign-wide collectible tracking.

Additional collectibles or environmental stories may be introduced where appropriate, but do not expand collectible systems unnecessarily.

---

# PART Q — IMPLEMENTATION AND DEVELOPMENT STAGES

## 53. Incremental implementation

Do not attempt to implement the entire level overhaul in a single uncontrolled update.

Develop the level in recoverable stages.

### STAGE 1 — ARCHITECTURE AND GREYBOX

- Inspect the existing Level 8 implementation.
- Establish the revised overall layout.
- Develop or repurpose the principal rooms.
- Greybox the complete lockdown route.
- Establish the recovery area.
- Greybox the Sergeant Major boss arena.
- Establish extraction and campaign progression.
- Validate geometry, collision and navigation.

Prioritize architectural functionality over detailed furnishing.

### STAGE 2 — LOCKDOWN MECHANICS

- Implement involuntary lockdown activation.
- Develop progressive shutter closure.
- Implement warning systems.
- Establish hydraulic feedback.
- Implement checkpoint and retry behaviour.
- Test the complete escape route without substantial enemy opposition.

### STAGE 3 — COMBAT AND ENEMY PLACEMENT

- Introduce conventional opening encounters.
- Implement organized defensive positions.
- Establish pursuit pressure.
- Introduce forward defensive encounters.
- Calibrate shutter timing with combat enabled.
- Test multiple weapon loadouts and difficulty settings.

### STAGE 4 — ENVIRONMENTAL PRESENTATION

- Refine furnishing.
- Add lighting.
- Add environmental corruption.
- Add signage.
- Add military humour.
- Implement dialogue hooks.
- Improve audio and environmental feedback.
- Develop containment failure presentation.

### STAGE 5 — SERGEANT MAJOR BOSS DEVELOPMENT

Following separate creative approval:

- Establish the final boss appearance.
- Integrate the approved sprite sheet.
- Implement the approved attack repertoire.
- Implement environmental control mechanics.
- Implement phase behaviour.
- Balance subordinate enemy pressure.
- Test arena geometry and combat.
- Implement boss defeat and progression.

### STAGE 6 — EXTRACTION AND CAMPAIGN INTEGRATION

- Finalize victory presentation.
- Implement appropriate Ottawa communication.
- Refine extraction.
- Validate progression into Level 9.
- Verify inventory and collectible persistence.

### STAGE 7 — TESTING AND LEVEL COMPLETION

- Conduct full Level 8 playthrough testing.
- Balance encounters and timing.
- Validate checkpoint restoration.
- Address performance problems.
- Conduct regression testing.
- Document remaining polish opportunities.

Create a recoverable development checkpoint after each major stage.

---

# PART R — TECHNICAL REQUIREMENTS

## 54. Performance and optimization

Preserve the project's compact and portable architecture.

Reuse existing assets and systems wherever practical.

Monitor:

- Frame rate.
- Enemy activation.
- Collision performance.
- Moving door geometry.
- Lighting.
- Environmental effects.
- Audio playback.
- Entity cleanup.
- Checkpoint restoration.
- Level transition behaviour.
- File-size growth.

Optimize demonstrated bottlenecks.

Do not prematurely reduce visual or audio quality solely to achieve an arbitrary file-size target.

Avoid uncontrolled particle effects, excessive dynamic lighting and unnecessary duplicated assets.

## 55. Preservation requirements

Preserve:

- Levels 1–7.
- Existing approved architecture and furnishing.
- Existing approved sprites.
- Existing weapons.
- Existing enemy classes.
- Existing player controls.
- Campaign inventory progression.
- Collectible persistence.
- Difficulty systems.
- Offline functionality.
- Portable HTML architecture.

Do not introduce external runtime dependencies.

Do not unnecessarily modify global enemy behaviour.

Do not begin implementing additional campaign levels.

Do not begin the fifteen-level campaign expansion.

Where practical, avoid introducing new hardcoded dependencies that would prevent future insertion of campaign levels.

## 56. Testing requirements

Where possible, test Level 8 in a running game.

Evaluate:

ARCHITECTURE:

- Geometry.
- Collision.
- Room connectivity.
- Catwalk traversal.
- Door clearance.
- Navigation readability.
- Enemy navigation.

LOCKDOWN:

- Activation.
- Player understanding of the objective.
- Shutter movement.
- Actual traversal times.
- Timing margins.
- Enemy pursuit.
- Enemy interaction with closed shutters.
- Combat pressure.
- Failure handling.
- Checkpoint restoration.

BOSS:

- Activation.
- Arena accessibility.
- Attack readability.
- Hit detection.
- Environmental control.
- Reinforcement pressure.
- Phase transitions.
- Player movement.
- Weapon effectiveness.
- Defeat behaviour.

CAMPAIGN:

- Inventory persistence.
- Collectible persistence.
- Secret tracking.
- Extraction.
- Progression into Level 9.
- Restart behaviour.
- Earlier level regression testing.

Do not claim successful runtime testing if only static code inspection was performed.

---

# PART S — ACCEPTANCE CRITERIA

## 57. Level 8 completion standards

The completed Level 8 is successful when:

- It has a distinctive military disciplinary identity.
- Its architecture reflects the Sergeant Major's obsession with order and authority.
- The opening section provides meaningful exploration and combat.
- The Sergeant Major progressively interferes with Brock's movement.
- The lockdown is initiated against the player's will.
- Blast doors visibly and progressively close.
- The player experiences genuine urgency.
- Movement and combat occur simultaneously.
- The escape route contains architectural variety.
- Enemy pressure is challenging but fair.
- The player can genuinely fail by moving too slowly.
- The route remains readable to a first-time player.
- Failure and retry behaviour are reliable.
- Environmental humour reinforces the game's identity.
- Containment failure provides a satisfying resolution to the escape.
- The recovery area provides appropriate preparation.
- The Sergeant Major boss arena is visually distinctive.
- The boss encounter expresses control and authority.
- The Sergeant Major's defeat provides a satisfying conclusion.
- Extraction establishes progression into the CO's domain.
- Earlier levels remain unaffected.
- Offline functionality and acceptable performance are preserved.

---

# PART T — DEVELOPMENT REPORTING

## 58. Reporting requirements

Following each implementation stage, provide:

- A summary of changes.
- New, retained and repurposed rooms.
- Revised level progression.
- Existing systems reused.
- New systems introduced.
- Relevant implementation details.
- Shutter timing values where applicable.
- Enemy encounter design.
- Checkpoint and retry functionality.
- Environmental changes.
- Boss development status.
- Performance observations.
- File-size changes.
- Testing actually performed.
- Known limitations.
- Remaining development requirements.
- Recommended next development stage.

Clearly distinguish:

- Proposed functionality.
- Implemented functionality.
- Statically inspected functionality.
- Successfully runtime-tested functionality.

Do not claim that a feature works solely because code has been written.

---

# FINAL CREATIVE DIRECTIVE

Level 8 should begin as a conventional retro FPS level and gradually transform into a desperate escape through a facility that is actively attempting to contain the player.

The Sergeant Major initially believes that military authority, established procedures and security infrastructure will stop Brock.

As Brock continues advancing, that confidence deteriorates into frustration and desperation.

The Sergeant Major attempts to contain Brock through the full weight of military authority, organized personnel, industrial security infrastructure and demonic power.

Brock overcomes the containment system through movement, awareness, firepower and determination.

The Sergeant Major is finally forced to confront Brock personally.

The boss encounter should represent the final collapse of the Sergeant Major's authority and control.

Level 8 should be remembered for two things:

The desperate run-and-gun escape through progressively closing blast doors.

The final confrontation with the Sergeant Major in his own domain.

Make the level memorable because of what the player experiences, not simply because of its size.

The Sergeant Major controls the facility.

**Brock controls the situation.**

---

# IMMEDIATE IMPLEMENTATION INSTRUCTION

Treat this document as the complete Level 8 development specification.

For the immediate update, begin with STAGE 1 ONLY: Architecture and Greybox.

Establish the complete intended layout, including the disciplinary complex, containment route, recovery area, Sergeant Major arena and extraction route.

Reuse appropriate existing Level 8 infrastructure.

Do not finalize detailed furnishing, boss behaviour, attack mechanics or combat balancing during this initial pass.

Provide a playable architectural development build for review before proceeding to Stage 2.