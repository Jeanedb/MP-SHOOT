# V246 — Police Operations WO

- Prepared the supplied 8x8 MP Beret Beast sheet with transparent background, fixed 128x112 frames and a consistent baseline. Atlas: 1024x896 lossless WebP, 1,074,018 bytes. Reusable atlas and metadata in assets/polops-wo; the playable HTML embeds the image and needs no external assets.
- Separate WO skin preserves ordinary crawler art. Mapped idle, walking, attack, pain and three death rows to all eight directions.
- createPolopsWO246 creates a crawler-powered WO actor with shared wall/ceiling surface nodes, evasive relocation, pounce, stun, damage and death support. The corrected V245 wall attachment basis is reused.
- Bridge sabotage now shows the new WO perched on the far-side rock, pouncing onto the surviving bridge end, detonating, and retreating up the rock. Camera follows him before showing the explosion. Service-side trigger uses a visible bridge starting position to avoid the field-station wall obscuring his appearance.
- Scripted scene actor is excluded from threats, enemy drops and kill requirements. The WO still escapes to the lower level; this does not add a new Floor 5 boss fight.

Validation: 64 textures loaded; pose selection and pain/death frames; WO uses crawler pounce logic and surface nodes; scripted actor excluded from threats; sabotage and return route; override/elevator progression; both event triggers; replay reset; all five floors render without browser errors. Captures and checks: /workspace/mp-shoot-v246.
