# ARTELL design principles

**Four-player co-op is a core design pillar.** Judge every feature by the slowest player’s experience and all four players’ agreement about the action. See [four-player acceptance](COOP.md).

**The city is a playground that remembers.** A player should be able to spot a rooftop, reach it, turn the trip into a fight, and see the consequences from the street. Review the entire sequence, including the camera and recovery.

## Locomotion comes first

The Hunter is an experienced gymnast. Read direction through the eyes, shoulders and hips. Tuck into a spin, open before contact and vary the landing with height. Early swing release carries speed down the street. Late release converts speed into height. Backpedaling should never trigger an involuntary trick.

The Brute drives from the rear foot through the hips and chest. Let weight travel past contact. A heavy object needs slack, inertia and recovery. Check palms, wrists, toes and the lower back in profile. A crushed car, fallen sign or missing wall must change how traversal works immediately.

For either form, interrupt a move at takeoff, peak and recovery. Preserve velocity across transformations. Keep the target visible and camera movement continuous. Review at real speed for feel, then half speed for sliding, clipping or a one-frame snap.

## Destruction follows the impact

Use the actual contact, direction, material and remaining support. A glancing blow can take bricks out of one panel while leaving its neighbor standing. Removing lower supports can take the tower with them. A powerful Brute hit should still feel overwhelming.

A cut or crushed vehicle must stay interactive. Bend the undercarriage with the body, react at the wheels and leave real space between separated halves. Recheck collision after a second hit. Preserve damage across streaming. Rebuild from supported sections upward only while every player is away.

## Art direction

Aim for a readable, inked comic silhouette at phone size. Use deliberate bands of shadow, dark contact areas, textured highlights and a consistent material language. Bio weapons grow out of the forearm. Keep natural joint positions and make the tissue deform through a bend.

Inspect intact and broken surfaces together. Brick, exposed framing, glass and rubble each need distinct edges. Inspect vehicle roofs, beds, lamps, interiors and undersides. Check close human faces, collars, hairlines and grips. Clothing should follow the body in a crouch. From a distance, window silhouettes, blinds and lighting should keep towers occupied without furnishing every floor.

## Mobile is a design constraint

Aim for 60 FPS where supported, about 16.7 ms per frame. Preserve responsive input under sustained destruction. Test on Android Chrome and the installed PWA with two thumbs and with a controller. Keep the movement stick usable during sprint, reserve the right thumb for contextual actions and put detailed telemetry behind a tap.

Spend detail where the player can see it. Stream ahead of travel, bound debris and reuse resources. A visual shortcut must preserve collision, damage, target ownership and other players’ actions. Compare matched captures before accepting a performance change.

## Shared city, reusable systems

Separate simulation, rendering, input and transport. Let authority resolve contested objects once. One seed and the same event history must produce the same gameplay state. Keep shared physics, procedural generation and dialogue usable without a particular character rig or HUD.

See [tests](TESTING.md), [decisions](DECISIONS.md) and [work queue](ROADMAP.md).
