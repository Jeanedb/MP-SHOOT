# V14.6B.249 — Mission Access Terminals

Shared visual identity for interactive mission computers across Floors 1–5.

- Replaced floating access-card art with permanent computer kiosks. Blue, red, green and gold screens identify the authority issued.
- Access requires E; proximity alone no longer grants it. Activated computers remain in place and show authorization active.
- Existing access handlers retain prerequisites, security lockdowns, rewards and checkpoint state. Repeated interaction does not award points again.
- Objective screens gain illuminated cyan frames and keyboards; Floor 5 blue/red authority consoles also use their access color.
- Added terminal screens for early Command, armoury-code and lift-power objectives and the Floor 2 Command station.
- Ordinary office computers retain their existing appearance. Elevator cabin panels and fire extinguishers retain their existing functions and appearance.
- Updated card-related instructions to terminal terminology.

Validation: browser checks cover deliberate activation on Floors 1–4, all four access colors, no proximity activation, repeat-use reward protection, and the Floor 2 firing-range prerequisite. Dynamically issued Floor 3/4 access is tested. Render checks cover all five floors. The Level 5 regression covers sabotage, return through service bridge and cave, completion, replay and WO animation/movement.

Retains V245–V249; older builds remain available in Git history.
