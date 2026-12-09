# V14.6B.278 — Rigid blast doors

The two major Level 7 blast doors previously reduced their mesh height while opening, compressing the steel panels, red band and lettering. They now retain their full eight-metre height and translate vertically through an 8.35-metre travel into fixed overhead storage pockets.

Added pocket covers, side guides, top caps and brass lower lips. Nameplates and movement beacons sit outside the new covers. Existing slow travel, locking bolts, sound and warning behavior remain.

Infantry collision clears according to the actual bottom edge of the raised panel. Shot and projectile collision still includes the full raised panel overhead; a clear opening beneath it does not make the remaining steel nonphysical. Smaller room doors and earlier floors retain their existing behavior.

Validation: both door poses at 0%, 25%, 50%, 75% and 100% retain height eight and move through the expected world positions; fixed-camera screenshots at four positions; infantry clearance and high/low shot blocking; animated opening and closing with rendering; lockdown/released checkpoint retries, reserve counts, elevator departure, campaign save and Floor 6 room restoration. JavaScript syntax and browser/WebGL checks pass.
