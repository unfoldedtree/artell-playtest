# Four-player co-op acceptance

**Every feature gets a four-player check.** Evaluate performance and world agreement separately. A smooth session with conflicting damage fails. Identical final positions can still hide an unacceptable mid-action snap. A solo result or a two-player recording alone leaves four-player readiness unverified.

## Reproduce the session

1. Pin the candidate and baseline hashes, seed, settings, route and input sequence. Run solo first. Then connect a host and three independent guests with the same version. Record device, browser, network conditions, input, resolution and render mode for each seat.
2. Exercise the feature as host, then guest. Give the other two players different views and actions. Split across districts, regroup and repeat during destruction. Try simultaneous input on one shared target. Join late, then migrate the host during the busiest action. Verify recovery, ownership and stale-event rejection.
3. Separate simulation and physical evidence. Four local browser clients test logic. Repeat on a real network with a physical Android host and guest, then swap roles. Include at least one installed PWA. Record sustained play after warm-up. Android claims require device evidence.
4. Compare aligned samples at input, contact, interruption, recovery, settlement and rejoin. Use shared event IDs or capture markers, not wall clocks alone. Preserve both perspectives where differences appear.

## Score each axis

| Axis | Collect per seat | Review rule |
| --- | --- | --- |
| Frame pacing | Median, p95, p99 and worst frame ms, counts over 33/50 ms, recovery, heat and memory trend | Target 60 FPS where supported. Compare candidate against the same four-player baseline and solo overhead. Investigate repeatable regressions and the slowest seat. |
| Network load | RTT, jitter, bytes per second, backlog, join hitch and migration interruption where measurable | Flag growing queues, stalled input and delivery bursts. Mark unavailable metrics explicitly. |
| Authority | Object ID, owner, event sequence, hit count, health, form, equipment, damage and seed history | One authoritative outcome per event. No duplicates, stale grabs, phantom blockers, resurrected objects or divergent mission state. |
| Motion | Compare actor and target positions over time, peak transient distance, impact time spread, visible corrections and settled error | Record units and sample cadence. Explain interpolation delay. Persistent mismatch or visible teleportation fails. Establish feature-specific tolerances before testing. |
| Presentation | Remote pose, effect origin, timing, visibility and audio/subtitles | All relevant observers should understand the same event. Local camera, settings, cosmetics and detail level may differ intentionally. |

For local-only changes such as menus or graphics, verify settings remain local, other players continue uninterrupted, no input leaks to gameplay and the extra UI does not stall the host. For documentation-only updates, verify the packaged game digest is unchanged. No new gameplay verification is implied.

## Required handoff

Copy this table into the feature record. Use pass, fail or unverified. Attach evidence or state the missing test. A feature is four-player verified only when both axes pass. Record any accepted release exception with its owner and follow-up.

| Seat | Device and role | Frame pacing and network | State and motion | Evidence or gap |
| --- | --- | --- | --- | --- |
| P1 | Host | Unverified | Unverified | |
| P2 | Guest attacker | Unverified | Unverified | |
| P3 | Nearby observer | Unverified | Unverified | |
| P4 | Remote observer / rejoin | Unverified | Unverified | |

Include the solo comparison, worst seat, host/guest swap, simultaneous action, late join, migration result and outstanding issues. Do not average away one failing player.
