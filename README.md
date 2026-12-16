# ARTELL playtest

Open the Pages site or download site/index.html and open it in Chrome. Choose Crash demo → Semi throw to see the loaded rig in action. Demo selections reset the scene.

Use WASD to move, F to punch and G to lift or throw. R resets the scene. On touch screens use the on-screen controls.

This is a single-player prototype. Asset credits and licenses are embedded in the HTML file.

## Combat controls

- Face the gold marker. Tap F, RB or Punch three times in rhythm for a finisher. Hold until the meter fills and release for a power punch.
- Sprint into a vehicle for a shoulder tackle. Jump and slam with E, B or Slam for a stronger shockwave.
- Lift with G, LB or Lift. Look to aim using the dotted guide, then press again to throw. The guide estimates the initial path before impacts.
- Tap the FPS number to toggle frame times, draw calls and debris counts. The preference saves on this device.

## Traversal and sidewalks

Use Try a move → Wall practice for a clear start near the storefront.

- Hold jump and move toward a wall to climb and vault an intact roof. Release jump to drop.
- Sprint parallel to the wall and jump to run sideways. From a climb, turn sideways and hold sprint. Tap jump again to kick away.
- Punch during a wall run to breach the building. Sprint into a wall on the ground to smash through as before.
- Try a move → Sidewalk places a pedestrian in front of you. Use the usual punch, grab and throw controls. People follow local sidewalk routes and flee nearby destruction. Comic gore is on by default. Select Pedestrians for no gore or No pedestrians to disable the crowd. Your choice is saved on this device.

## Pedestrian update

Use Try a move → Sidewalk. Face the pedestrian and press G, LB or Lift for a one-handed hold. Press again to throw. Hold and release punch for a charged hit. Comic gore adds impact spray, severed arms on heavy impacts, and temporary wall and pavement stains. Select Pedestrians to turn off gore.

The pedestrian uses [Casual Walker](https://tevy.dev/models/casual-walker) by tevy.dev (CC0), with adapted animation, geometry and comic shading.

## Release checks

The ARTELL playtest workflow gates Pages on eight gameplay suites and a visual smoke test. All gameplay assertions and simulation steps run. Checkpoint mode suppresses intermediate WebGL draws during scripted advances. The visual test uses normal rendering on desktop and mobile layouts. Timing numbers from checkpoint mode are unsuitable for performance profiling.

After a successful main release, ARTELL full render checks out that exact revision and repeats the original eight suites with full drawing. This separate result does not block publication or roll it back. Inspect failures in Actions. Both workflows can be started manually. The ci/benchmark-checkpoints branch runs the quick checks without deploying.
