# ARTELL playtest

**[Play ARTELL in your browser](https://unfoldedtree.github.io/artell-playtest/)** · [Release checks](https://github.com/unfoldedtree/artell-playtest/actions) · [Report a bug](https://github.com/unfoldedtree/artell-playtest/issues)

ARTELL is a comic-style superhero sandbox. Switch between the Hunter and the Brute, explore Drascopolis, a seeded city with five districts, punch through buildings, and turn vehicles and street furniture into weapons. Play solo or invite up to three friends. This repository contains the playable web build and its browser tests.

[Premise](LORE.md) · [Design principles](DESIGN.md) · [Roadmap and assignments](ROADMAP.md) · [Decisions](DECISIONS.md) · [Testing](TESTING.md) · [Four-player acceptance](COOP.md) · [Enemy and damage plan](ENEMY-ROADMAP.md)

## Gangs and Consequences

Open **Crime Radar** on the in-game phone to see which gang holds each district. Select a gang and open **Hierarchy** to trace who reports to whom. Try visiting its stronghold, transforming in sight of a member, and returning later. Witnesses can recognize both forms. A survivor may remember the encounter, while a death can leave an opening for promotion.

The five gangs use different equipment, from chains and crowbars to rifles and launchers. Rank changes affect outfits and weapons. Their clothing is also available in Hunter customization. Strongholds can be damaged and repaired. Reconstruction waits while a player remains nearby.

Character histories are stored in the browser for that city. In co-op the host supplies the shared history. Joining a friend preserves your solo history. Clearing site data removes local saves.

| Hunter · Tendril traversal | Brute · Ground slam |
| --- | --- |
| [![Hunter swinging between glass towers](docs/images/hunter-swing.jpg)](docs/images/hunter-swing.jpg) | [![Brute breaking a storefront with a radial slam](docs/images/brute-slam.jpg)](docs/images/brute-slam.jpg) |

Captured in-engine with the HUD hidden. Open either frame for the full image.

**Content warning** — The game includes violence against people and police, blood, and dismemberment. Comic gore is on by default. In **City → Pedestrians**, select **Gore off** to keep the crowd or **No pedestrians** to remove it.

[Street dialogue guide](DIALOGUE.md) — all 15 lines, speakers, triggers, delivery and cooldowns.

## New York City

New games open in Manhattan. Use the city selector to switch to **Island city** or change the seed. The NYC layout uses approximate coastlines and bridge locations with generated streets and buildings. An invite carries the map and seed. Join with the same version of the game.

Open the NYC atlas with **View**, **M** or a tap on the minimap. Pan with the left stick or D-pad, zoom with LT and RT, cycle boroughs with LB and RB, and inspect a lot with A. X fits the city, Y centers on your player and B closes the atlas.

## Hunter editor

Open **Pause → Game → Hunter editor → Customize**. Drag the preview to turn, switch between face and full body, or choose **Randomize**. Save to equip the look. **Starting form** controls which form you enter on the next launch.

- **Body and Face** include gender, proportions, skin, jaw, eyes, facial hair and voice samples. The voice choice is saved for future player dialogue.
- **Hair** includes six cuts, a shaved option, dye, a cap and shades. The cap hides hair while equipped.
- **Gear** includes a field jacket, crew tee, track jacket, hoodie, varsity jacket, denim jacket and sport tee, plus fabric colors, pants, footwear and collar choices. **Bio** controls trim and mutation effects on compatible clothing.
- Appearance is stored in this browser on this device. Updating the build leaves the saved profile in place. Clearing site data removes it. Co-op shares appearance choices with other players. Everyone should reload the current build before joining.

## Hunter traversal

You start as the Brute. Tap **HUNTER** at the top center, press **N**, or use **D-pad left**. The button names the form you will become. Switch back with **BRUTE**. Release held objects before switching.

- Tap **LINE** to zip toward an anchor. Hold to swing and release to launch. On desktop use the right mouse button.
- Sprint toward a wall to run up it. Jump to kick away. Sprint through traffic to vault vehicles.
- Try transforming during a jump or after releasing a swing. You keep your momentum. Other players can see the change.
- While swinging between towers, press Jump with another anchor available on the opposite side to load a two-tendril launch. Keep holding the line through the launch.
- Use the Hunter's melee attack in sequence for chained blade strikes. Switch back to the Brute for heavy attacks and vehicle grabs.

## Vertical city

Try island seed **847291** and head to the finance district. Look for the 50-story tower and skybridges. Try swinging between the towers as the Hunter or ground-pounding from above as the Brute. Other seeds generate their own landmark placement. Tall offices draw from twelve seeded layouts, including trading floors, research labs, legal suites, cafeterias and sky clubs.

The game uses travel direction and speed to prepare nearby floors. Distant glass obscures interiors until you get closer. Leaving a district can unload furnishings. The game tracks damaged sections and broken furniture until crews repair them. Returning to the same seed after a restart creates an intact city. Loose rubble, particles and individual debris paths are temporary.

## Reconstruction

Damage a building, then take everyone at least 65 meters beyond its footprint. After one uninterrupted minute away, repairs start at the lowest damaged level. To watch, find a rooftop across the district with a clear view. Returning pauses the job and restarts the one-minute wait. Completed work stays in place and can be damaged again.

| Fully destroyed site | Approximate time away, including the initial wait |
| --- | --- |
| Townhouse | 5 minutes |
| Church | 7 minutes |
| 50-story finance tower | 10 minutes |

Partial repairs are quicker. Debris still moving, a vehicle blocking a repair, or damage at the other end of a bridge can delay work. The clock runs during active gameplay. In co-op the host schedules repairs and sends changes to guests. A host change can restart the wait, while completed stages remain.

Single missing exterior walls get a local scaffold, framing and temporary plywood. Scattered wall repairs move between affected bays from the bottom up. Major rebuilds progress through structure, framing, electrical work and finishing.

Office towers also have seeded restrooms every four floors, with breakable stalls and vanities. A nearby mirror reflects the local character and building interior at up to 20 updates per second.

Look for scaffold bracing, work lights, saws, lumber and toolboxes on active floors. Return midway to explore and break the equipment. Hard-hat workers use pedestrian movement. Construction advances by building section independently of their walking routes.

## First five minutes

1. Open the [public playtest](https://unfoldedtree.github.io/artell-playtest/). Use the base URL for sharing the latest release. Rotate phones to landscape for more room around the touch controls.
2. Face a parked car. Lock on, circle it with the movement stick, then hold Punch and release. Try switching to a second vehicle before the next hit.
3. Get close to another car, lift it, then select a target down the street. Use the curved guide to aim and press Throw. A wall, obstacle, or moving target can change where the car lands.
4. Hold Jump for height, then use Pound in the air. Try charging another jump before touchdown to keep your momentum.
5. Open the minimap to inspect the city and locate teammates. The world keeps moving while the full map is open.

On a phone, tap **Pause** in the upper left. On desktop, press **Esc**. The **Game** menu includes **Respawn nearby** to recover health and clear pursuit while keeping city damage. **Restart run** rebuilds the city. Practice scenes also restart the run.

## Controls

The game uses Xbox-style labels for standard browser gamepads. Touch buttons change with the Brute's current action and what is within reach. If the touch controls disappear, check for a connected gamepad. Disconnect it and tap the screen to return to touch input.

| Action | Touch | Keyboard and mouse | Xbox-style controller |
| --- | --- | --- | --- |
| Move | Left stick | WASD, hold Z to walk | Left stick |
| Look | Drag open screen space | Drag with left mouse button | Right stick |
| Lock or release | Tap Lock | B | Hold LT |
| Switch target | Swipe Lock or tap a target | Left or right bracket | Flick right stick, then recenter |
| Sprint / air dash | Sprint / Dash | Shift | RT |
| Jump / charge jump | Tap or hold Jump | Space | A |
| Melee / charge melee | Tap or hold attack | F | X |
| Grab or drop / Hunter reel | Context button | G | Y |
| Throw held cargo | Throw | G | Tap or hold RB |
| Brute slam / Hunter launch or dive | Context button | E | B |
| Tendril / traversal line | Lash or Line | Right mouse button | RB |
| Held vehicle ability | Context button | X | X |
| Transform | Form button | N | D-pad left |
| Full city map | Tap minimap | M | View / Back |
| Pause | Pause | Esc | Menu / Start |

These are default bindings. Check the pause menu for your current mappings. While locked on in the air, tap melee to pursue a target or hold and release to charge. The downward attack stays separate. The Hunter can jump again in midair and refresh the extra jump with a successful zip or swing.

### Targeting and traversal

- **Hard lock** tracks a person or vehicle while you move. Tap a specific target on the screen to select it directly. A charged punch still needs reach. The reticle warns when cover blocks the attack. A throw can lead a moving target, but it still follows a physical trajectory.
- **Melee** uses three timed punches for a finisher. Hold and release for a power punch. Hold Slam on the ground to charge it.
- **Wall movement** starts by moving toward a wall while holding Jump. Climb to vault onto the roof. Sprint parallel to a wall and jump to run along it. Jump again to kick away or punch to breach it. Sprint straight through a ground-floor wall to enter by force.
- **Tendrils** sweep on a quick tap. Hold to charge, aim, and release to pull a person or vehicle or tear into a surface.

### Objects and destruction

| Find | Try |
| --- | --- |
| Cars, pickups, vans, and trucks | Punch the side, land on the roof, or throw one into another vehicle. Repeated impacts deform the body and frame. |
| A held car | Split it into gauntlets. Punch with them or use Shed to launch them. |
| A loaded semi or trailer | Use Surf, steer and boost down the street, then jump off to send the deck forward. Exit dismounts normally. |
| A construction site | Approach the chain, grab it with both hands, and chain attacks into a reverse swing and overhead slam. Use Drop to release it. |
| Trees and lamp posts | Uproot one, swing it, then throw it forward. |
| A held pedestrian | Throw, or use BioBomb with comic gore enabled. |
| Buildings and fuel stations | Compare a glancing hit with a direct one. Break furniture, damage supports, or hit pumps to trigger a chain reaction. |

For a repeatable solo setup, open **Game → Practice a move**. Try **Semi throw**, **Wall practice**, **Sidewalk**, **Chain practice**, **Construction site**, **Collapse**, **Pileup**, or **Police roadblock**. Police can pursue, call reinforcements, and set up roadblocks.

## Invite friends

1. Everyone should load the same current build. The host can use a phone or computer. Open **Co-op → Host world**.
2. Choose **Share invite** or **Copy invite**. Send the complete link privately, including everything after the # sign.
3. Friends open that link and choose **Join world**. A room has four seats including the host. The ordinary public URL opens the game without joining a room.
4. Use the minimap or full map to regroup. Yellow marks your position. Teammates appear in turquoise on the NYC atlas.

Keep the host tab active. The game can migrate hosting to a remaining player when the host leaves. After a handoff, ask the new host for a fresh invitation. If a phone suspends the browser or the network blocks a connection, you may need to reconnect. The world is temporary and ends when the last player leaves.

Co-op is an experimental shared simulation. Players can see one another, shared structural damage, vehicles, police, and carried objects. The host shares the active pedestrian roster, including officers. Each device draws nearby people at a level of detail suited to its viewpoint. Carry poses and injuries travel over the connection, so fast impacts can appear a few frames apart. Small debris and visual effects can differ between devices. If something diverges, capture both views and tell us which player was hosting.

Use trusted friends only. Online play uses PeerJS signaling and WebRTC. Direct connections can expose network addresses to peers. Treat the invitation as private. Remove the entire invite fragment from screenshots, logs, and bug reports. There is no public matchmaking.

## City, display, and performance

- **City → City size and seed** lets you enter a seed. Share the seed to reproduce a layout on the same build. A seed does not restore prior damage. Changing city size, seed, or traffic restarts the scene.
- **City → Traffic density** offers Parked only, Light, Normal, or Busy. Try Light when comparing devices in the same location.
- **Controls** includes touch opacity and vibration. Rumble depends on browser and device support.
- **Display → Resolution** defaults to Auto. On desktop, Auto adjusts render resolution during sustained slowdowns. Native and Sharp increase the workload on high-density displays. The 1× CSS option uses one render pixel per CSS pixel within device limits.
- **Display → Frame limit** toggles the 60 FPS cap. The on-screen FPS badge shows the current rate during play. Tap the FPS badge or press **F3** for live diagnostics. The overlay remembers your choice. GPU timing depends on browser support. For screenshots, include the resolution, frame and main-thread p95, and GPU sample. Use **Display → Frame statistics** for frame timing, draw calls, and debris counts.

### What to test in this build

| Area | Reproduction step | Watch for |
| --- | --- | --- |
| MacBook or high-density desktop | Start with Auto and the 60 FPS cap. Sprint into traffic, then air-dash through a building. | Report normal FPS, lowest FPS, and how long recovery takes. |
| Pedestrians | Trigger panic, then watch nearby and distant runners. | Feet sliding, frozen legs, or sudden position jumps. |
| Vehicle frame | Hit the side of a semi, then repeat with a smaller vehicle. | A straight deck or underside sticking through a dent. |
| Central storefront | Inspect the columns before impact, then destroy one support. | Missing strips before damage, or gaps on upper floors that still have support. |
| Rooftop equipment | Punch a dish, then try a charged tendril on another. | A visible dish with no hit response or an invisible obstacle after destruction. |

If an update appears missing, reload the public URL in a fresh tab. A downloaded HTML copy stays at the version you downloaded. For a useful report include the device, OS, browser, seed, district, input method, display settings, solo or co-op role, and the shortest steps that reproduce it. A short clip showing the FPS badge helps.

## Running the packaged build and tests

The game is packaged in [site/index.html](site/index.html). Recorded speech loads on demand from [site/audio](site/audio). Keep these together and serve the site over HTTP or HTTPS for voice playback. Previously played lines can be reused across updates while cached. To run locally, serve from the repository root with Python 3.

~~~sh
python -m http.server 8080 --bind 127.0.0.1 --directory site
~~~

Open [localhost:8080](http://localhost:8080/). Use the public HTTPS site for phone invites. The repository contains the bundled game. Editing the release file directly can be overwritten by the next build.

The browser suites use Node.js 24, Playwright, and Google Chrome. Run from the repository root with Chrome installed.

~~~sh
npm install --no-save --no-audit --no-fund playwright@1.62.1
node mechanics.cjs
node drivemobile.cjs
node visual.cjs
~~~

The other suites are trafficCheck, chaos, freight, combat, traversal, and people. Each is a standalone .cjs file. Test runs can write screenshots into the current directory.

### How a release reaches Pages

1. [ARTELL playtest](.github/workflows/play.yml) runs eight gameplay suites plus a desktop and mobile visual smoke test. Checkpoint mode skips intermediate GPU draws while retaining simulation steps and assertions. Its timings are unsuitable for FPS comparisons.
2. Passing main builds package the site directory and deploy it to GitHub Pages. The benchmark branch runs checks without publishing.
3. [ARTELL full render](.github/workflows/full.yml) repeats the eight gameplay suites against the released revision with all draws enabled. This follow-up runs separately and does not automatically roll back a release. Check [Actions](https://github.com/unfoldedtree/artell-playtest/actions) for both results.

## Credits

Street characters use [MakeHuman](https://www.makehumancommunity.org/) assets adapted in Blender with MPFB. The game uses a shared animation rig, packed textures and three levels of mesh detail for pedestrians and officers.

The build includes adapted [Casual Walker](https://tevy.dev/models/casual-walker) by tevy.dev, Quaternius Downtown City MegaKit Standard and Universal Animation Library Standard assets under CC0, and an adapted Berserker by Fliqpy717 under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the end of [the packaged HTML](site/index.html) for asset modifications, credits, and bundled software notices, including Three.js, Rapier, and PeerJS.
