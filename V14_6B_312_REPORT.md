# Floor 9 · Hell on File

**V14.6B.312 · Beyond Jurisdiction · Stage 1 art pass**

[Download the game](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_V312_HELL_ON_FILE.zip) · [Build and checks](tools/level9_v312/README.md) · [Previous walkthrough](V14_6B_311_REPORT.md)

Extract the ZIP and open **PLAY_MP_SHOOT.html**. Select **Choose a Floor → 09 Beyond Jurisdiction**. Press **M** for the route and **E** at terminals. The Floor 8 transfer chute also leads to this preview. If you move a save between files, use the backup and restore options in Settings.

## Observation Gallery

![View down the causeway under the eclipse, with a giant skull and exposed ribs flanking Command](docs/level9-v312/gallery.png)

The eclipse, bands of orange light and airborne embers remain. The old tower stacks and smooth peaks gave way to a volcanic gorge. A giant skull is wedged into one bank. On the other side, the service path runs along the exposed ribs of a second giant. The teeth, sockets, bars and chains are 3D geometry, so you can look around them as you walk.

[First view from Visitor Screening](docs/level9-v312/reveal.png) · [Styx Overlook](docs/level9-v312/styx.png)

## Executive Conference Chamber

![A broken-horned skull and a cavern seen beside the Command Access door](docs/level9-v312/window.png)

The conference table still has a good view. A horned skull overlooks Command Access. At the [south windows](docs/level9-v312/south.png), a skeleton hangs in an iron cage above the lava. Inside, Command has found a use for the smaller skulls as paperweights.

## Last Parade

![The view toward the Threshold under a broad stone arch](docs/level9-v312/court.png)

A rough stone vault frames the violet Threshold. Look across the [balconies](docs/level9-v312/flank.png) for lava falls, exposed ribs and the remains of bridges suspended over the chasm.

## Scope and verification

The new scenery is decorative. Walking surfaces, hazards, the archive reveal, posting order, checkpoint rules and the ending are unchanged. This preview has no Floor 9 enemies, collectibles or persistent completion. V310 remains the separate patrol alpha.

- The two comparison cameras use the positions and headings from the V311 screenshots. The window view has Executive Access unlocked. Visual captures are staged with fixed cameras. Navigation was tested separately.
- A Chromium walkthrough used the normal movement and collision logic with fixed 20 ms updates. It visited all 52 sections, tested all 61 links before and after unlocking, checked the locked door, ran both causeway routes, fell and retried, collected the order, retried again, reached the Threshold and replayed. Practice preserved the save.
- The geometry check clipped the exterior rock, bone, iron and lava meshes against the first 2.35 units of headroom above each open-world deck, including slopes. The separate archive interior and tabletop and lamp decorations are excluded. All checked decks were clear. The shared boundary test passed 19,676 wall and railing samples.
- The package checks verified unchanged embedded assets, JavaScript syntax, ZIP integrity, the launch instructions and a byte-identical rebuild.
- Campaign checks used a simulated post-boss state on Floor 8, then exercised the real chute and debrief. Entry and Continue preserved 73 health, 29 armour and 7/54 C8 ammunition. The practice all-weapons option issued all nine weapons and left the campaign unchanged. The Sergeant Major encounter itself was outside this test.
- The smoke test used the unmodified HTML extracted from the ZIP. It passed pointer lock, keyboard movement, map toggling and WebGL checks with no external requests. This environment blocks direct `file://` navigation in Chromium, so Playwright supplied the local bytes at an intercepted address. Windows launch and hardware performance still need field testing.

## Rendering cost

The new landscape uses six custom meshes, including two animated lava meshes. The scene recorded 1,918 objects and 212 static batches. The renderer skips exterior scenery in the Archives and behind the offset reception doors. The final visibility change was checked at reception, in the gallery, at the executive windows and in the archive.

Chromium with software SwiftShader at 960 × 540 took 28.8 seconds for 31 animation callbacks during arrival. V311 took 22.4 seconds on the same system. Both were very slow. These single runs cover the arrival area only. A hardware-accelerated check of the exterior is still needed.
