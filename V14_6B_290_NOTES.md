# V14.6B.290 — Garrison Atmosphere

Pass 4 gives the working wings distinct finishes and lighting, adds small human details and makes the Sgt Major's maintained office a visible focal point. It completes the planned four-pass revision of the Garrison.

## Wing identity and lighting

- Welfare uses faded green-grey wall panels, worn sealed tiles and green-white practical lights.
- Training uses gunmetal panels, a quieter floor finish, stainless hardware and cooler range lighting. The four functional firing lanes, raised communications gallery and gym equipment remain.
- Services uses charcoal records-room finishes, restrained metal trim and warmer task lighting.
- The muster cavern, arrival bulkhead and command areas retain the red, black and brass identity. The thermal plant retains warm amber light and its existing machinery.

The light map now uses room colours and local pools around existing story/task areas. Contributions from other wings are reduced; bright pools scale their RGB channels together to preserve colour. The added working-room floors are matte rather than receiving the muster floor's gold specular treatment.

Fixed the broad fixture-raising rule that had moved lights in some welfare, gallery and office rooms above their ceilings. Only the muster cavern pendants are raised. Removed six duplicate Services fixtures that were already created by the base room loop. Lockdown changes the muster fixtures without recolouring welfare lights.

## Human traces and command presence

Accommodation has boots beneath a bunk, a packed bag and a folded blanket. Meal trays and cups remain on the mess tables. A denied-evacuation card is attached to the existing stretcher. Processing has a small return tray and stamp on an existing desk. These are physical details with no additional objectives or interactions.

The two identical inspection workstations in the raised Sgt Major office are replaced by one command desk, an empty chair and a clean bordered rug. Aligned document trays, a closed ledger, ruler, shaded desk lamp and PA microphone keep it deliberately maintained. The large corrections board shows sections that failed to return being amended to PRESENT. The office can be viewed from the inspection gallery; it does not contain a new mandatory task or encounter.

## Editing

Removed two of the four repeated cavern standards, two classroom workstations and half the Daily Orders chairs. The remaining standards refer to assigned posts and remaining in place, keeping this level centred on Order. Ordinary division doors now have ribbed steel faces instead of repeating the same Division Seal poster; the monumental bulkhead keeps its distinct treatment and all door access rules remain.

The added details largely replace repeated props: the initial scene contains 2,942 objects, compared with 2,947 in V289. The level retains 47 actor entries, including 36 live enemies, 22 initial pickups and 15 Level 7 interactions. No extra wing, key, mission checklist or lava-moat railing was added. The Level 8 timed escape remains separate.

## Validation

- Passed JavaScript syntax and browser/WebGL checks; reviewed before/after wing views and final accommodation, register, mess, range, Services, command office, muster, thermal plant and lockdown views.
- Checked fixture heights and wing hues, task props, ordinary door materials and distinct bulkhead appearance.
- Passed the existing formation, solid-cover, staged reinforcement and manual-release checks.
- Passed actual failure/retry before deployment, during release and after release, including crew kills, door states and repeated retries.
- Walked the cover passages, gallery ramps, range-gallery approach, Services circuit and both return approaches on the actual movement geometry.
- Completed all six assignment orders after briefing and all six before briefing through elevator departure. Verified campaign carry-over, completion/save and restoration of the Floor 6 scene/HUD.
- Checked task-completed and lockdown visuals, the 1024-pixel desktop HUD, repeated scene construction without duplicate props, and isolation from Floor 6.

The checks establish functional routes and presentation; final difficulty and atmosphere still benefit from a human playthrough. The approved Level 6 Visual Lab 18 remains a separate experiment.
