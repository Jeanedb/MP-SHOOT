# V14.6B.286 — Cavern Stalactites

Added irregular stalactite clusters to the muster cavern ceiling. The 41 formations combine larger hanging points with smaller growths, varied lengths, uneven cross-sections and slightly bent tapers. Broad roots intersect the actual triangulated vault surface. Faceted stone uses the cavern's existing rock texture with restrained variations in tone.

Kept the formations clear of the ceiling lights, the entrance opening, banners and gallery sightlines. The lowest tip remains above nine metres, leaving the floor and raised routes unobstructed. Geometry is static and grouped into three draw batches.

Upward shots use triangle-level collision against the visible rock surface, including ordinary impact marks and stone impact sounds. Horizontal combat shots retain the existing trace path. No falling formations or new hazards were added.

## Validation

- JavaScript syntax and browser/WebGL rendering passed; checked views from the reported position, the hall floor and the upper gallery.
- All formations are closed meshes without degenerate triangles; verified roots intersect the ceiling and clear the fixtures and entrance.
- Hall, gallery, service and objective routes and combat sightlines passed.
- Verified an exact upward rock hit and impact mark, a miss through empty space inside a bounding box, and unchanged firing-range target hits.
- Rebuilding Floor 7 produces the same formations; returning to Floor 6 restores its original scene.

Includes the three Level 7 passes from V283–V285. The approved Level 6 Visual Lab 18 remains a separate download.
