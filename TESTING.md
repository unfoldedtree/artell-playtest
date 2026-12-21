# Test strategy

Apply the [four-player performance and alignment checklist](COOP.md) to every feature. Attach the per-seat evidence table even when some tests are unverified.

Start with the [design principles](DESIGN.md). Record the exact commit, build type, seed, spawn, outfit, form, controls, graphics settings, browser and device. Change one variable at a time. Keep the input sequence and camera route so another person can reproduce failures.

## Pick a test by risk

| Change | Repeatable check | What to inspect |
| --- | --- | --- |
| Locomotion | Sprint across a curb, brush a wall, round a corner, remove the supporting panel and land. Repeat with a wall breach and a pitched roof. | No planted foot skating, phantom collision, sudden yaw or jump required to escape. |
| Aerial combat | Test both forms, tap and hold melee from above and below, then miss, switch targets, lose line of sight and transform. Repeat with a moving target. | Confirm contact, damage and recovery separately. Verify a miss grants no extra lift. B must still dive or slam. |
| Hunter traversal | Chain early and late swing releases, zip to a wall, vault a rail and press Jump again. Interrupt with dash or transform. | Check anchor clearance, release velocity, ankle angles, camera and whether the air jump refreshes. |
| Destruction | Graze two adjacent panels, dash through a slab, cut a dented car twice, walk through the gap and ram both halves. | Compare visible geometry to collision. Look for floating frames, incorrect material, static wheels and duplicate hits. |
| Reconstruction | Remove one high wall, damage scattered floors, then collapse a tower. Leave and return with a teammate still nearby. | Preserve damage while occupied. After everyone leaves, verify supported work first, then stop on return. |
| Appearance | Repeat a close, medium and distant pass at street level and high altitude. Compare the same light and seed before and after. | Check glass seams, texture shimmer, empty floors, clothing intersections and visible detail changes. |
| Controls | Start with touch, connect a GameSir, remap, pause, resume, disconnect and relaunch. Repeat in the installed app. | Check stick access, button prompts, saved bindings, touch fallback and menu focus. |
| Co-op | Two clients first, then four. Repeat as host and guest. Contest a grab, join late, disconnect the host mid-action and reconnect. | Log actor IDs, owner, event order, form, position at contact and rest, and damage. Separate temporary interpolation lag from persistent disagreement. |

## Performance evidence

1. Compare a baseline and candidate on the same device at the same resolution. Record cold launch separately from a warmed run. Use a physical Android phone for mobile conclusions. Add a lower-powered laptop and desktop Chrome when available.
2. Run the same street circuit, dense traffic fight, vertical dash and five consecutive tower collapses without resetting the city. Record three runs per build. Repeat the busiest section with four clients and a late join.
3. Report median, p95, p99 and worst frame time, frames over 33 and 50 ms, and recovery after each collapse. Compare retained heap after settling where available. Flag missing readings. A 60 FPS average can hide a single long hitch.
4. The compact CPU and GPU figures show frame-budget shares. Heap is JavaScript memory. Record device heat and background apps. Avoid drawing device-wide utilization conclusions from these readings.
5. Compare matched frames and a continuous full-speed clip. Use half speed to diagnose contact and animation. Record video separately from timing measurements.

## Automation and release

See [running the browser suites](README.md#running-the-packaged-build-and-tests). Run the affected suite first. CI runs mechanics, trafficCheck, drivemobile, chaos, freight, combat, traversal, people and visual. Checkpoint mode tests logic. Measure performance with full rendering. Review the separate full-render workflow after release.

Before publishing gameplay, record outstanding gaps and obtain preview approval. Verify the public root, an existing PWA cache, a fresh install and an invite with matching versions. If a regression ships, revert the responsible release change and verify the redeployment.

## Copy into a test report

| Build and baseline | Scenario and input | Device and session | Expected / observed | Measurements and evidence | Remaining risk / owner |
| --- | --- | --- | --- | --- | --- |
| commit IDs | seed, route, repetitions | browser, hardware, player role | pass / fail / untested | clip, logs, frame times | next action |

## Crime Radar and gang encounters

1. Start with four players on the same version. Visit a stronghold. Compare roster, ranks, weapons, destroyed objects and known identities on each screen.
2. Leave the host airborne while a guest approaches a patrol on foot. Confirm damage reaches the intended player once. Repeat behind intact cover.
3. Transform in sight of a witness, leave the district and return. Reload the same seed after updating. Check identity, recognition and rank. Verify the guest's local world separately.
4. Damage an exterior and an interior. Leave one player nearby and verify repairs wait. Move everyone away, revisit during reconstruction, then check completion after everyone leaves again.
5. Record first contact with a speaking gang member and compare frame times on each device. Include the build, seed, phone model and whether the session used the installed app or a browser tab.
