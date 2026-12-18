# V300 — Sergeant Major

Historical release report: all associated development is now consolidated on **main**. Branch references below describe the original release.

[Download the standalone HTML](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html) · [Source and tests](tools/level8_v300/README.md) · [Sprite review / corrections needed](docs/level8-v300/ASSET_REVIEW.md)

The supplied directional Sergeant Major now replaces Level 8's old front-only boss. His two-phase encounter uses the existing Final Inspection island, navigation, weapons, four-reserve budget, health bar, audio facilities and service-lift progression. This candidate is on `level8/sergeant-major-runtime`; main has not been merged.

## Play offline

1. Download `MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html` and open it in a modern Chrome/Edge browser. Allow a moment for the existing game art and new atlas to decode. No asset folder, server, JSON fetch, CDN or network permission is needed to play: the supplied WebP/metadata are embedded.
2. Choose **Mission Select → Floor 8 · Ceremonial Inferno** for a fresh review run. Campaign Continue retains compatible V298/V299 facility checkpoints and equipment. The route still requires the warrant and pressure objectives, the command approach, both containment sections and recovery before the boss.
3. Use the existing movement, aiming, firing, reload and interact controls. **Space jumps during the Final Inspection arena only.** Jump as the expanding ring reaches you; step out of amber melee arcs and the marked molten landing spot. Permanent map lava remains lethal, including during a jump.
4. At half health, watch the one-time tentacle unfurl. Defeat him, let the three death stages finish, then board and operate the existing service lift to complete Floor 8.

The ten-main-level campaign order is unchanged. This repository still deploys eight playable floors; Floor 9 remains the existing next-domain destination. V300 does not invent Floor 9 or 10 gameplay.

## Changes

- **Directional art:** supplied 16-row × 8-column atlas; every direction is independently selected with 45° wraparound. Rows represent poses, not eight sequential animation frames. Nearest filtering and the manifest's (160,468) anchor keep edges crisp and feet grounded. The final corpse retains the same canvas scale.
- **Phase 1:** deliberate synchronized marching; short front-biased pace-stick strikes; expanding, jumpable stomp waves; three native ballistic molten shots which leave cooling patches.
- **Phase 2 at 50%:** one unfurl/grace transition, correct tentacle idle at rest, telegraphed tentacle sweep, faster marching and occasional measured double stomps. No third combat phase. The existing finite reserve budget is retained.
- **Readability:** attacks lock their direction/landing point during the tell. Pace tell .68 s; stomp/tentacle .78 s; molten tell .85 s; explicit recovery periods. Waves move at 8.5 units/s and can contact the player only once. Double-stomp impacts are 1.70 s apart, leaving time for two jumps.
- **Jump:** arena-only vertical dodge, about .77 s in flight and 1.12 units high. Native horizontal movement, terrain, moving bridges and lethal environmental lava stay authoritative. Required clearance above a wave is .58 units. The HUD exposes Space and the stomp instruction.
- **Cooling patches:** at most three, radius 1.1, .55 s landing grace, 4.2 s lifetime, five base damage at .65 s intervals. Unsafe edges/uneven ground are rejected; footprints stay small enough to leave escape routes. Permanent environmental lava is unchanged.
- **Damage/death:** native weapon damage, ranges, difficulty multipliers, armour and score handling are reused. Hit recoil has a cooldown and resumes the interrupted movement/recovery timer, so repeated C8 hits cannot indefinitely postpone attacks. The larger grounded body supports vertical aim and respects nearer world/raised-bridge hits. Death stops boss effects, plays .30/.45/held stages, then releases the established exit exactly once. Checkpoint-restored dead actors retain their final pose.
- **Sound:** heavy synthesized footfalls, attack cues, native spatial impact sound and existing Sergeant Major/Ottawa callout/HUD hooks. No recorded voice pack was supplied; these are procedural cues and text callouts, not new spoken dialogue.

Level 8's red/gold architecture, banners, thermal works, open lava pits, nonlinear wings, reward placement, clear emergency catwalk/relay threshold, six pre-boss blast shutters and island drawbridges are preserved. Source comparisons also confirm the earlier engine and Floors 1–7 are byte-identical apart from title/version metadata. New adapters live inside the Floor 8 module and check the active floor/boss before affecting shared paths.

## Native screenshots

[Idle](docs/level8-v300/01-idle.png) · [March](docs/level8-v300/02-march.png) · [Pace tell](docs/level8-v300/03-pace-tell.png) · [Impact](docs/level8-v300/04-pace-impact.png) · [Stomp wave](docs/level8-v300/05-stomp-wave.png) · [Molten shots/pools](docs/level8-v300/06-molten-pools.png) · [Transformation](docs/level8-v300/07-transformation.png) · [Tentacle tell](docs/level8-v300/08-tentacle-tell.png) · [Strike](docs/level8-v300/09-tentacle-strike.png) · [Held corpse](docs/level8-v300/10-corpse.png) · [Live-route victory](docs/level8-v300/live-victory.png)

The pose screenshots use controlled states and the native renderer. The separate live-route test plays the actual level with native navigation, movement, C8 fire/reload, doors, objective interactions and timed Space input.

## Verification

| Check | Result / evidence |
| --- | --- |
| All 128 pose/direction combinations | Passed native renders, angle wraparound, row selection, grounded canvas, unique unmirrored textures; [log](docs/level8-v300/directions.log), [all images](docs/level8-v300/ASSET_REVIEW.md) |
| Attack/jump interactions | Grounded wave damage once, actual Space clears/lands, two separate double-stomp jumps, locked melee dodge, finite pools/grace/damage cadence, native projectile impacts; [mechanics](docs/level8-v300/mechanics.log) |
| State/damage/progression | One transformation, no inherited relay shield, bounded recoil/CEW, shared weapon profiles, pause, staged death/once-only kill and score, exit release, corpse checkpoint and actual Retry button/re-entry; [mechanics](docs/level8-v300/mechanics.log) |
| Lower frame rate | Wave contacts and complete Phase 2 attack/recovery sequences agree through native fixed-step simulation at 60 Hz and 10 Hz; same mechanics log |
| Full Standard level route | Both wings, galleries/thermal loop, six shutters, boss, actual service-lift completion and campaign save; [live log](docs/level8-v300/live-standard.log) |
| Recruit / Standard / Hard boss fights | Normal 100 HP / 50 armour loadout, actual C8 fire/reload and Space dodges, four finite reserves, both phases and death; [results](docs/level8-v300/boss-live-results.json) |
| Collision/save/regressions | Raised drawbridge blocks enlarged boss hitscan; permanent map lava remains lethal; reusable effects stay bounded; fresh-page campaign Continue restores pre-boss supplies; Floors 1–7 start/update/render; unavailable atlas falls back with one warning; [log](docs/level8-v300/regression.log) |
| Offline shipping bytes | Exact uninstrumented HTML starts Floor 8 with outbound requests blocked, no attempted external dependency or page error; [log](docs/level8-v300/offline.log), [capture](docs/level8-v300/offline-shipping.png) |
| Preservation/rebuild/syntax | Earlier source, map/actors/IDs/lockdown/checkpoint format/bridges preserved; supplied WebP embedded exactly once; no eval test bridge shipped; deterministic rebuild and JS syntax passed; [source check](docs/level8-v300/source-check.log) |

The isolated boss runs finished at 100 HP, with 29 / 22 / 6.8 armour remaining for Recruit / Standard / Hard respectively and 114 C8 rounds remaining. The full Standard route finished the boss with 100 HP / 77 armour before the exit approach. These are scripted accurate-aim routes, not estimates of human difficulty. All browser suites ended without page or WebGL errors.

During verification, the raised-bridge test exposed the legacy boss body's ability to ignore that moving slab on hitscan. The new boss trace now checks the existing hinged slab/floor geometry before accepting a body hit. Retry testing uses the actual failure-screen button so browser pointer-lock lifecycle is exercised correctly.

## Remaining issues / limits

The art is usable as a candidate, not hand-finished. [Exact logical filenames and recommended corrections](docs/level8-v300/ASSET_REVIEW.md): same-leg front march A/B, insufficiently distinct early death silhouettes, slumped rather than fully fallen final corpse, missing Phase 2 variants for ordinary actions/death, abrupt rear tentacle recovery, and minor body/plume/edge consistency. Supplied bytes remain unchanged. Phase 2 idle and tentacle attacks show tentacles correctly; base walking/pace/stomp/lava/pain/death rows currently omit/retract them because those variants were not supplied.

One WebP is decoded once into 128 small native textures, avoiding a 7680-pixel GPU texture. That is approximately 75 MiB of RGBA texture storage plus transient image decode memory. Wave/pool/tell buffers are bounded and reused; there is no per-frame pixel scan. No Windows hardware FPS guarantee is claimed from software-rendered Cloud Chromium. Human playtesting should assess attack recognition, fun, non-C8 loadouts and audio mix. Managed browser policy blocks direct `file://` navigation, so the final Windows/Edge double-click launch remains a manual check; loopback testing used the exact standalone shipping bytes with external requests blocked.

## Files and integrity

Runtime: `MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html`. Editable adapters/builder/tests: `tools/level8_v300/`. Original inputs: `assets/bosses/sergeant_major/sgt_major_full_atlas.webp`, `manifest.json`. Original invoked document: [CODEX_PROMPT.md](docs/level8-v300/CODEX_PROMPT.md). Evidence and art review: `docs/level8-v300/`. Development record: [journal](LEVEL8_V300_JOURNAL.md).

The five-build retention window advances to V296–V300; V295 HTML is retired from this review branch, with its reports and Git history preserved. Unrelated work and visual labs are retained.

- HTML size: **56,383,886 bytes**.
- HTML SHA-256: `e225df9ab01d4504ca9973f378cda0dafd184b927ecbdb6792f3303c63657403`.
- Supplied WebP SHA-256: `f47c118fd8d271c94e6ab2fa1cde2a65652c3cf2d75c5906f300091924e20e90`.
