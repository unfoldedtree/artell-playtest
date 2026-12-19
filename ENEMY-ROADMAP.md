# ARTELL enemy and escalation roadmap

Every encounter and damage profile inherits [four-player acceptance](COOP.md).

## H8 — Defensive combat
- [x] Wall impacts, directional deflections, furniture damage and synchronized landings.
- [x] Directional dodges, timed evasion and attacker-specific counters. Both forms tested against handgun fire.
- [x] Grab reversals and ground finishers. Preserve interruption and target ownership rules.
- [ ] Test cover, simultaneous attacks, host migration and phone performance before expanding encounters.

## H9 and beyond — City response

| Alert | Response | Tactics and equipment |
| --- | --- | --- |
| 1 | Patrol police | Investigate, warn, engage and radio for backup |
| 2 | Coordinated pursuit | Patrol cars, pursuit teams, roadblocks and civilian rerouting |
| 3 | SWAT | Shield teams, rifles, snipers, armored vans and evacuation perimeters |
| 4 | Military | Infantry, heavy weapons, checkpoints and Humvees |
| 5 | Heavy military | Attack helicopters and tanks with removable treads usable as articulated weapons |
| 6 | Artell containment | Robotics and enhanced troops supporting military cordons |
| 7 | Experimental deployment | Biological experiments, rival forms and unique bosses |

These are proposed response levels. Existing police, SWAT vehicles and roadblocks provide the starting point. Let districts vary dispatch times and available forces. Escalate on witnessed violence and destruction, decay after losing sight, and keep earlier factions active when reinforcements arrive.

## Artell families
- Robotics. Prototype the Enforcer first at about 85% of Brute height. Heavy punches, grabs and shoulder charges. Detachable arms become weapons, damaged knees impair movement and armor protects a vulnerable core. Follow with shield and ranged Sentinels and building-breaking siege units.
- Cybernetically enhanced humans. Augmented soldiers, rooftop interceptors, heavy mechanical limbs and unstable prototypes suffering implant rejection. Retain human silhouettes and recognizable equipment.
- Biological experiments. Failed transformations, unstable mutations, rival Hunters, Brute-class experiments and bespoke bosses.

## Shared encounter requirements
Telegraph attacks and expose recovery windows. Account for mass, balance, stagger, armor and individual limb health. Coordinate cover, flanking, retreats, reinforcement calls and civilian evacuation. Reuse environmental collision and damage systems. Keep host authority for shared decisions, give each player independent defense feedback, and test four clients under sustained destruction. Use bounded active squads and distance-based AI updates on Android.

## H8 defense controls

Lock onto a target on foot with empty hands. Hold a side, back or diagonal direction and tap Sprint (Shift or Xbox RT). Straight forward stays available for sprinting. Press Attack (X) during the counter window to use the equipped Hunter weapon or a powered Brute punch. An attack tapped during evasion waits until the landing. The counter requires the same visible target within 12 m for Hunter or 9 m for Brute.

The Hunter flips sideways over 450 ms. Hunter backsteps take 310 ms. The Brute’s grounded step takes 290 ms. In simulation time, a handgun shot arriving 25–145 ms after activation earns a perfect dodge. After that, evasion lasts through 235 ms. One perfect dodge opens one 660 ms counter opportunity against the locked shooter. Hunter recovery is 580 ms from initiation and Brute recovery is 640 ms. Brief time dilation applies only in solo play. Multiplayer retains normal simulation time.

Tested with staged patrol encounters in a desktop browser. Remaining checks include physical touch and gamepad input, real-world network timing, crowded shooter attribution, melee telegraphs and tuning against future heavy enemies.

Four local Chrome clients passed host Hunter and guest Brute counter scenarios using simulated Xbox inputs. Only the targeted defender earned a counter. Officer landing spread was one sample for the host attack and two for the guest attack at 30 samples per simulated second. Both forms also responded to injected close-range contacts. No live melee opponent or physical controller was available.
## Firearms and explosive weapons

Damage per registered direct hit, expressed as a percentage of maximum health. The health pool is 100. These are proposed balance values except for the tested handgun row. Fire rate, splash falloff and headshot multipliers are separate tuning decisions.

| Weapon | Hunter | Brute | Status |
| --- | ---: | ---: | --- |
| Police handgun | 1% | 0% | Shipped |
| SWAT SMG | 1.5% | 0.25% | Planned |
| Assault rifle | 2% | 0.5% | Planned |
| Sniper rifle | 10% | 2% | Planned |
| Heavy machine gun | 3% | 1% | Planned |
| RPG | 25% | 8% | Planned |
| Tank cannon | 40% | 15% | Planned |

### Handgun resolution

- Check cover and eligibility, then resolve dodging before armor. Perfect timing grants the normal counter. An absorbed shot alone never grants a counter.
- Fully formed Brute armor deflects handgun rounds without health loss, hit stagger or a regeneration delay. Partial transformations retain Hunter vulnerability. Ricochet streaks are cosmetic and cannot damage bystanders.
- The firing officer breaks off and retreats farther after repeated failed hits, subject to visibility, obstacles and roadblock duties. From the second deflection, request backup at most once every nine seconds through the existing dispatch and dialogue systems. Armor alone can raise the response to level three. Normal incident rules still apply.
- Future rifles and heavy weapons must resolve their own damage profiles before they join the patrol firing system. Preserve fractional health internally.

Controller follow-up is tracked in [INPUT-01](ROADMAP.md).
