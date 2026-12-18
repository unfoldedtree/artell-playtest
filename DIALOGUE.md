# Street dialogue

[Back to the playtest guide](README.md)

The host selects one eligible line at a time. Each row shows the minimum reaction delay. Add 0–70 ms of shared variation. Cooldowns apply to the situation, so alternate lines for the same event share a timer.

| ID | Who | Line | Trigger | Delivery | Delay (ms) | Cooldown (s) |
|---|---|---|---|---|---:|---:|
| hello | Civilian | Hey, how’s it going? | Calm, within 3.6 m of a player and no Brute within 15 m | Friendly | 185 | 30 |
| excuse | Civilian | Sorry, just squeezing past. | Same as hello | Casual | 120 | 30 |
| face | Civilian | That’s a face only a mother could love. | Calm, Brute within 9 m | Wry | 440 | 24 |
| sight | Civilian | Okay, way too much caffeine. I’m seeing things. | Same as face | Nervous | 340 | 24 |
| meds | Civilian | Is it the new medication, or are you seeing this too? | Same as face | Confused | 400 | 24 |
| throw | Civilian | What the hell?! He just threw a car! | Airborne vehicle within 22 m of speaker and 28 m of a player | Shout | 165 | 12 |
| blade | Civilian | Run! Get away from him! | Within 15 m of a recent blade alarm, under 3 seconds old | Terrified | 95 | 9 |
| road | Driver | Get out of the road! | Alarmed driver below speed 2 | Angry | 180 | 12 |
| green | Driver | The light only has one shade of green, people! | Dented vehicle below speed 3 | Frustrated | 325 | 12 |
| seat | Police | I don’t think this guy will fit in the back. | Brute within 12 m while officer is not braced to fire | Dry | 425 | 8 |
| cover | Police | Back up! Give him space! | Officer braced to fire (brace > 0.12) | Shout | 110 | 7 |
| backup | Police | Dispatch, we need backup! | Same as cover | Urgent | 150 | 7 |
| overtime | Crew | I hope the boss is paying overtime. | Crew member’s own job site damaged in the last 4 seconds | Sigh | 450 | 13 |
| late | Crew | I guess I should call my wife and tell her I’ll be working late. | Same as overtime | Weary | 480 | 13 |
| high | Crew | One more call from my ex-wife and I think I’m gonna jump. | Calm on deck 8+ at least 27 m up, player within 8 m, no Brute within 18 m, no active job damage or blade alarm within 20 seconds. One in four site/deck seeds qualifies. | Deadpan | 330 | 150 |

## Playback rules

- Walking civilians, police and crew must be within 21 m of a player. Drivers must be in occupied civilian traffic within 15 m. Range checks include co-op players.
- Each listener hears nearby lines at full volume through 14 m, fading to silence at 32 m. Speaking faces animate within 11 m.
- The same line is locked for 28 seconds and a speaker normally waits 15 seconds. High-priority reactions can interrupt low-priority chatter and bypass the speaker timer.
- Each line has two recorded takes. The street model or seeded driver determines the take. The host shares the actor, line, take, origin and pitch. Each device plays its own bundled recording.
