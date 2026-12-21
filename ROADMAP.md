# ARTELL roadmap

**All work IDs inherit [four-player acceptance](COOP.md).** Each feature handoff reports performance and alignment independently. Missing measurements stay unverified, including for previously shipped features.

**Public baseline** [ec92f38](https://github.com/unfoldedtree/artell-playtest/commit/ec92f38). Both forms, transformations, the Hunter editor, directional defense, reversals, finishers, locked aerial melee, seeded districts, destruction, reconstruction, contextual dialogue and four-player play are in the playtest. See the [player guide](README.md) for controls.

## Gangs and Consequences

The public playtest includes five territorial gangs, destructible strongholds, rank-based outfits and weapons, Crime Radar, witness memories and succession. The next validation pass covers four separate phones, reconnects across districts and frame pacing in crowded fights. Please include the district, player role and form when reporting an issue.

## Proposed city layout pass

Let the district seed group adjoining lots into wider and deeper properties. Choose height independently. Mix narrow towers with low 2×1 retail buildings, 1×2 workshops, surface parking and usable parking garages. Keep roads clear and reserve connected pedestrian entrances and driveway access.

Support L-shaped footprints in all four orientations. In the example below, B is one connected building and P is an open parking lot with street access. Generate exterior walls along the inside corner. The roof, interiors, collision and map must leave P clear.

```
P B
B B
```

Version the layout rules before changing existing worlds. Verify that four clients agree on footprints, loading across district boundaries, navigation, ownership, damage and reconstruction. Preserve existing deeds, landmarks and saves.

## Work queue

Owner means the person or agent actively editing the work. A dash means unassigned. Scope labels below describe responsibilities. Implementation source is maintained separately from this packaged repository.

| ID | Status | Owner | Scope and dependency | Done when |
| --- | --- | --- | --- | --- |
| AIR-01 | Private preview | — | Combat. Chain confirmed aerial hits, switch targets and transform into a slam. Builds on ec92f38. | Show the full move and misses. Verify host and guest initiation, input interruption, Android and creator approval. |
| NET-01 | Proposed | — | Networking. Measure observer delay on fast knockback. Coordinate snapshot changes with AIR-01. | Four clients agree on settled state and damage. Publish peak in-flight error, latency and frame cost. |
| MOVE-01 | Proposed | — | Animation. Polish both forms after AIR-01 timing settles. | Review full-speed and slow-motion transitions for wall release, pursuit, landing, follow-through and backpedaling. |
| PERF-01 | Proposed | — | Performance. Repeat the [sustained destruction route](TESTING.md#performance-evidence) on physical hardware. | Compare Android solo, four-player and laptop results with matched images and frame distributions. |
| INPUT-01 | Proposed | — | Controls. Exercise physical GameSir, touch fallback and controller-only menus in browser and PWA. | Record hot-plug, remap, resume and disconnect results on device. |
| AI-01 | Proposed | — | Encounters. Prototype telegraphed SWAT attacks and defensive counters. See [enemy plan](ENEMY-ROADMAP.md). | Cover and dodge outcomes agree for host and guest. Handgun balance remains intact. |
| AI-02 | Proposed | — | Enforcer and enhanced humans. Reuse encounter rules from AI-01. | Demonstrate readable weak points, reusable damage reactions and bounded squad cost. |
| WORLD-01 | Backlog | — | Military vehicles, aircraft and articulated weapons. Depends on encounter and collision tests. | Verify detached parts remain interactive and replicated. |
| AUDIO-01 | Backlog | — | Expand [speaker profiles](DIALOGUE.md) and contextual delivery. | Check trigger truth, voice consistency, subtitles and on-demand download size. |
| REPO-01 | Review later this week | — | Evaluate private source hosting. Preserve the public playtest URL. | Confirm plan costs, asset rights, CI access, PWA updates, invite continuity and rollback before any change. |

## Dividing the work

1. Read [design principles](DESIGN.md), [decisions](DECISIONS.md) and [test strategy](TESTING.md). Pick a work ID. Record the owner, branch, starting commit and intended files before editing.
2. Give one owner responsibility for each shared interface. Agree on fields, units, authority and backward compatibility before multiple tasks consume it. Separate branches or worktrees prevent generated files from colliding.
3. Parallel examples include profiling a frozen baseline, writing a controller test and designing an encounter. Serialize edits that touch the same combat state or network schema. Only the release owner refreshes the packaged site.
4. Hand off with the work ID, changed files, decisions, exact test commands, observed results, capture links, gaps and next action. Keep private assets and unpublished footage outside public commits.
5. Move from proposed to active, private preview, verified and shipped. Include the release commit and test evidence when closing. Mark a blocked task with its dependency. Never infer a shipped feature from a concept clip.
