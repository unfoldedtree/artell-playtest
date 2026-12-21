# Decision log

Record a new row when a choice affects more than one system. Keep superseded decisions with a link to the replacement. Historical summary through playtest ec92f38.

| ID | State | Decision and reason | Revisit when |
| --- | --- | --- | --- |
| D01 | Adopted | Ship an installable browser playtest first. Preserve the root URL and invite flow so friends can join from phones. | Native Android features become necessary. |
| D02 | Adopted | Keep portable physics, generation and dialogue logic separate from game-specific rendering and controls. | A shared interface or serialization format changes. |
| D03 | Adopted | Hunter favors agility and precise cuts. Brute favors weight and destruction. Both retain momentum when switching. | A move forces a stop or makes the other form redundant. |
| D04 | Adopted | Drive destruction from contact and support. Keep collision aligned with damage, even after repeat hits. | Introducing a new destructible material or articulated weapon. |
| D05 | Adopted | Keep the city seeded. Persist session damage while streaming and pause repairs near any player. | Cross-session saves or mission-specific structures arrive. |
| D06 | Adopted | Support up to four players with shared object ownership and host migration. Keep single-player independent. | A new enemy, attack or object needs replicated state. |
| D07 | Adopted | Use hold-to-sprint, hold-to-lock and contextual actions. Separate airborne melee from the downward attack. | Remapping or physical controller tests reveal conflicts. |
| D08 | Adopted | Target smooth mobile play and preserve the cel-shaded look. Use bounded work, prediction and distance detail. | A matched test shows visual regression or sustained frame loss. |
| D09 | Adopted | Use nearby respawn and retain world damage. Resurrection remains a future unlock idea. | Progression is designed. |
| D10 | Adopted | Keep plot reveals and credentials outside this public repository. Publish only the [premise](LORE.md). | The creator approves a specific disclosure. |
| D11 | Proposed | Keep a separate private source repository, with curated public playtest artifacts here. | Source ownership, asset distribution and CI access are reviewed. |
| D12 | Adopted | [Four-player performance and alignment](COOP.md) are acceptance criteria for every feature. Record the slowest seat and worst disagreement. | Revisit thresholds with measured device and network evidence. |
| D13 | Adopted | The host orders reputation events. Each city tracks up to 500 people with ten memories each. Guests keep their own solo history. | Revisit if longer campaigns require older memories or cross-device saves. |
| D14 | Adopted | Warm the shared speaking gang material during loading to prevent a first-encounter shader stall. | Repeat the cold-start combat trace when changing face or uniform shaders. |

For a new decision, add the next ID, status, rationale, affected roadmap IDs, evidence and what would warrant changing it. A prototype does not establish a permanent design choice.
