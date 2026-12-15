# CODEX IMPLEMENTATION PROMPT — MP SHOOT Level 8 Sergeant Major Boss

You are modifying my existing **MP SHOOT** offline, portable HTML/JavaScript retro FPS. Your task is to integrate the Sergeant Major boss into **Level 8**, using the supplied sprite asset pack. **Inspect the repository and the existing Level 7/8 rendering, enemy AI, collision, map, projectile, boss, audio and progression systems before editing.** Reuse existing patterns; do not rewrite the renderer, invent new architecture, or rebuild levels unnecessarily.

## 1. Scope and safety rails

- The campaign is currently **10 main levels**. Level 8 is the Sergeant Major's boss level. Do not invent an additional level or alter the campaign order.
- Level 8 already establishes a **red-and-gold palette**, **dangerous lava sections**, and a **blast-door lockdown** sequence in the run-up to the boss. **Keep those intact.** The lockdown should be part of the larger, nonlinear level, not the entire level or a replacement for the boss fight.
- Do not overwrite approved work in Levels 1–7, or unrelated enemy definitions, weapon balance, collision rules, controls, vertical aiming, and UI. Make the smallest set of changes needed.
- Everything must run **offline** from local game files; no remote libraries, CDNs, API calls, or network permissions. Be careful with `file://` restrictions: load images by normal relative paths, and load JSON from an embedded object or repository-supported loader if browser `fetch` of a local file is blocked.
- Preserve the existing game style, player controls, and playable frame rate. Avoid large, per-frame allocations or expensive pixel-read loops.
- Do not silently call a sprite row 'finished' if it has a visual issue. See the QA section below.

## 2. Sprite assets and directions

The full asset pack contains the following; the **compact runtime ZIP** includes only the WebP atlas, manifest, documentation and preview files. If using the compact ZIP, the optional PNG, individual frames and source art are in the separately provided full archive.


- `sgt_major_full_atlas.webp` — **preferred compact runtime texture** with alpha (~5 MB), if supported by the existing loader.
- `sgt_major_full_atlas.png` — lossless PNG fallback, same rectangles (~17 MB).
- `manifest.json` — describes frame rects and source information for each animation.
- `rows/*.png` — one transparent strip per animation, eight directions across; use these instead if the engine prefers separate animation sheets.
- `frames/<animation>/<number>_<direction>.png` — individual transparent frame files, convenient for frame-by-frame QA and engines with individual sprite loaders.
- `previews/` and `preview.html` — inspect the assets locally.

**Do not copy all of these redundant representations into the shipped game.** Prefer the WebP atlas, with a PNG fallback only if required. Each atlas cell is **320 × 480 pixels**. The full atlas is **2560 × 7680 pixels** (8 columns, 16 rows). Every row has **one pose per direction**, not eight time-sequential poses. For timed animation, play **between rows**, selecting the correct direction column on each render.

**Column order (repeated for every animation row):**

0. `front` (0°)
1. `front_right` (45°)
2. `right` (90°)
3. `back_right` (135°)
4. `back` (180°)
5. `back_left` (225°)
6. `left` (270°)
7. `front_left` (315°)

Choose the sprite direction based on the camera's location relative to the boss's facing direction, with proper 45° angular quantization and angle wraparound. **Do not mirror the left/right frames**: his beret, insignia, shoulder decorations, and pace stick are asymmetrical. A `front` sprite means the camera sees his face; a `back` sprite means the camera sees his back.

**Animation row indices (also explicitly specified in `manifest.json`):**

| Index | Key | Action |
|---:|---|---|
| 0 | `idle` | Phase 1 standing still, no tentacles |
| 1 | `walk_a` | Marching stride A |
| 2 | `walk_b` | Marching stride B |
| 3 | `pain` | Hit recoil |
| 4 | `death_1` | Stagger / dying begins |
| 5 | `death_2` | Collapsing |
| 6 | `death_3` | Final, motionless corpse |
| 7 | `pace_a` | Pace stick raised / wind-up |
| 8 | `pace_b` | Pace stick impact |
| 9 | `stomp_a` | Raised boot / warning |
| 10 | `stomp_b` | Boot slammed down |
| 11 | `lava` | Mouth open, lava emission |
| 12 | `tentacle_a` | Tentacles extend / wind-up |
| 13 | `tentacle_b` | Tentacles strike |
| 14 | `tentacle_recovery` | Tentacles retract / recover |
| 15 | `phase2_idle` | Phase 2 idle with tentacles out |

Sprite anchors are **bottom-centre**, nominally (160, 468) within the cell. Treat dead bodies with the same grounded anchor; do not stretch a collapsed corpse back to standing height. Keep pixel edges crisp (`imageSmoothingEnabled = false` in the Canvas renderer, or the existing equivalent). Do not accidentally draw the checkerboard previews or source image backgrounds.

## 3. Boss design and personality

The **Sergeant Major** is a huge (conceptually 10–12 feet), **obese, hideous demonic authority figure**, not an animal and not a second crawler. He wears an absolutely immaculate dark military dress uniform, ornate gold epaulettes and cords, medals, polished black boots, and a pristine red Military Police beret. He carries a gold-topped ceremonial pace stick. His posture is uncomfortably rigid and authoritative. Even while unleashing demonic attacks he treats professional dress standards as sacred. His beret stays in place. His marching is deliberately synchronized and heavy, not a running animation.

Use the existing dialogue/audio hooks if available; otherwise provide lightweight placeholder callouts only. Suggested lines: **"MAGNUM. YOU ARE OUT OF DRESS."**, **"MARK TIME!"**, **"STAND FAST!"**, **"UNSATISFACTORY!"**, **"I HAVE BEEN EXTREMELY PATIENT WITH YOU."** The joke is that he is angrier about procedure than the demon invasion.

## 4. Gameplay and state machine

Implement a readable, deterministic boss finite-state machine that fits the engine's existing update loop. Recommended conceptual states:

`dormant` → `intro` → `idle` / `march` → `pace_windup` → `pace_impact` → `recover` → `idle`;

`idle` / `march` → `stomp_windup` → `stomp_impact` → `recover`;

`idle` / `march` → `lava_windup` → `lava_emit` → `recover`;

At the configured health threshold (suggest 50%, tune to current boss health model), trigger `phase2_transition` **once** and thereafter enable `phase2_idle`, `tentacle_windup`, `tentacle_strike`, `tentacle_recovery`. Allow Phase 2 to use modified versions of the first-phase attacks, without overlapping multiple attacks in a way that produces unavoidable damage.

When HP reaches zero, enter `death_1` → `death_2` → `death_3` and keep the body in the final frame; stop attacks/collision damage, update boss HUD and progression, and unlock the existing exit/objective trigger. Ensure victory handling runs **once**.

Implement reasonable cooldowns, clear tells, and appropriate difficulty for the player's existing weapons and movement. Suggested starting frame/state timings (not fixed requirements): marching steps 200–280 ms each, pace telegraph 450 ms and impact 150 ms, stomp telegraph 600–750 ms and impact 200 ms, lava attack about 650 ms, tentacle wind-up 550–750 ms and strike 250–350 ms, pain 200 ms, collapse stages 300/450/held. Use animation timing derived from delta-time, not frame counts.

### Stomp: "MARK TIME!"

- **Signature attack** available in Phase 1 and Phase 2. Show `stomp_a` with boot raised and an audible/visual warning, then `stomp_b` precisely when the foot hits the ground.
- Spawn an **expanding ground-hugging radial shockwave** using a separate effect/hitbox so the player can jump over it (consistent with existing movement/collision). It should inflict damage **at most once** per wave on a player it contacts.
- Phase 2 can sometimes do a measured **double stomp**, but give the player time to recover and jump twice. If Level 8 already has lava features, a special stomp may briefly light cracks or interact with them, but must not make the whole arena permanently impassable.
- The supplied stomp art contains some integrated ground effects. Don't compound them into an opaque, unreadable explosion; prefer game-engine world effects for collision and use the sprites as the boss motion.

### Pace stick

- `pace_a` = exaggerated overhead wind-up; `pace_b` = decisive heavy downward impact. This is a short-range, front-biased attack with a sensible collision area and a clear recovery window.
- Make the impact feel weighty using a short camera shake / impact sound **only if already supported by the game**. Don't permanently lock or disorient the camera.

### Lava: "MOLTEN REPRIMAND"

- Use `lava` during mouth emission. Add a short anticipation phase using the existing sprite if needed.
- Launch readable molten projectiles or a sweeping stream. On impact, create **temporary** damaging lava patches that cool/expire. The player must always have a viable escape path; preserve enough navigable arena area.
- Keep emitted projectile trajectory and floor hazards separate from animation art. Avoid duplicate projectile effects if the sprite already includes visible lava around the mouth.

### Tentacles: Phase 2

- **Never show tentacles in Phase 1.** On the one-time transformation, they unfurl from his back while his uniform and beret remain immaculate.
- Use `tentacle_a` to telegraph, `tentacle_b` to strike with a clear attack arc/reach, and `tentacle_recovery` for the recovery. Use `phase2_idle` when at rest during Phase 2 if tentacles stay extended.
- Prefer well-defined sweeping or lashing zones over hitboxes that instantly damage the entire arena. Warn the player and allow dodging. A tentacle may also cause a slam, but do not stack it with the unavoidable part of a stomp.
- The Sergeant Major remains mostly **upright** even when attacking; his appendages are aggressive, but his military bearing is controlled.

## 5. Level 8 integration

- Find the **existing Level 8 boss arena** after the substantial, non-linear exploration and **blast-door lockdown** sequence. Use that arena and existing triggers. Do not turn the whole level into a hallway or rebuild the level layout.
- Trigger the boss only when the player reaches the intended arena. Prevent the player from accidentally bypassing the encounter, but do not soft-lock them if they die, restart, save, or re-enter.
- Preserve Level 8's red/gold visuals and existing environmental lava features. The boss's molten attacks should work with them and remain distinguishable from permanent map hazards.
- Integrate health bar, combat audio hooks, hit feedback, death and level completion into the game's established systems; don't add intrusive external UI systems.
- If the game has difficulty modes, respect its existing scaling rules and test all applicable modes.

## 6. Implementation quality and tests

1. First summarize the relevant files/modules and the precise intended changes; then implement them, using the repository's conventions.
2. Copy **only the runtime texture(s) and data you actually need**, e.g. into `assets/bosses/sergeant_major/`; don't ship the same visuals three times as atlas + rows + individual frames unless the engine demonstrably needs them.
3. Add a small helper or declarative table that maps animation key + direction index → source atlas rectangle (or per-direction PNG). Use the supplied `manifest.json` for exact rectangles and order.
4. Ensure image assets load relative to the offline HTML game. On missing images, degrade gracefully and print a concise diagnostic rather than crashing.
5. Validate all 8 angles for idle, both walks, pain, attacks, and deaths. Validate each phase, especially correct hidden-vs-extended tentacles and that movement doesn't switch back to the wrong phase idle.
6. Verify the player can jump the stomp shockwave; lava pools expire; melee contact distance is fair; Phase 2 transition happens once; the final corpse stays down and no longer attacks; the exit becomes available.
7. Test gameplay at normal frame rate and lower frame rate to confirm delta-time behaviour and no repeated contact damage.
8. Produce screenshots or a short local test harness illustrating idle, movement, attack wind-up, impact, transition, death and the Level 8 arena.
9. **Important visual QA:** the images are cleaned AI-generated artwork, not hand-corrected model renders. Some directions and frames may still contain minor anatomical inconsistencies or edge artifacts. The recreated `walk_a` is a **candidate**, so compare its forward-leg phase against `walk_b`. `death_1` and `death_2` need a check for sufficiently distinguishable silhouettes. If art is inadequate, list exact sprite filenames and the needed correction; do not hide issues by changing player-facing mechanics or pretending the art is perfect.
10. Keep changes well-scoped. Report files modified, gameplay implemented, tests performed, any remaining issues, and exact instructions for launching and verifying Level 8 offline.

**Priorities:** a fun, readable, performant Level 8 boss using the supplied assets; a distinctly grotesque, disciplined Sergeant Major personality; a functional stomp/lava/tentacle progression; zero unnecessary changes elsewhere.
