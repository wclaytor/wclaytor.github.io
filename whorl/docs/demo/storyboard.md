# Whorl demo storyboard

## Brief

- **Audience:** people who make or want to make music on a phone or tablet. They may have heard of Strudel, but they have never used Whorl.
- **Message:** Whorl is a pad instrument, and everything you play is also Strudel code you can read and edit.
- **Target length:** 45-55 seconds (limits: 30-60). The final recording is 54.9 seconds.
- **Size:** 1280 × 720, tablet-landscape layout, no audio, captions burned in and in WebVTT.
- **Data:** `demo-data.json`. The song is the starter song every new user gets. The demo adds one invented pad, "Glimmer", through the app's own dialog. All names and code are written for this demo.

## Scenes

Times come from `whorl-demo-timeline.json`.

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | Whorl / Play pads, build a song, and get Strudel code. | App icon, name and promise. |
| 2 | 0:03 | Starter beat | Start with a beat that is ready to play / Every new song comes with drums and a bass line | The cursor presses Play. The audio banner closes and the cycle counter runs. |
| 3 | 0:07 | New pad | Make a new sound with one line of code / Pad A10: Glimmer | The cursor taps empty pad 10, picks "Strudel snippet", types the name and the code, and saves. Pad 10 lights up as Glimmer. |
| 4 | 0:16 | Knobs | Shape it with knobs / Level, filter, room and delay on every pad | The cursor drags the Room knob to .45 and the Delay knob to .35. |
| 5 | 0:25 | Loop | Stack pads into a loop | Loop mode. "Add a pad to this loop", then Glimmer. A Glimmer lane appears under Kick, Snare, Hat and Bass. |
| 6 | 0:31 | Song | Arrange loops into a song | Song mode. "Add section", then Loop 1. The arrangement grows from 4 to 8 cycles. |
| 7 | 0:37 | Mixer | Mix every pad / Faders, mute and solo | Mixer mode. The Hat fader is dragged down, then Bass is muted. |
| 8 | 0:44 | Code | Edit the code, and the pads follow / Change the tempo from 100 to 124 | Code mode shows the whole song, including Glimmer's room and delay. The cursor changes `setcpm(100/4)` to `setcpm(124/4)`, and the tempo button changes to 124 bpm. |
| 9 | 0:51 | End card | Whorl / Your song is code you can read, edit and share. | Feature chips: 16 pads × 4 banks, Loops, Song, Mixer, Strudel code, Works offline. |

## Poster frame

Scene 4 at 0:23, just after the Delay knob turns. It shows the new Glimmer pad lit in the grid, its one-line snippet, and the knobs that shape it: the pads and the code side by side.

## Left out

- **Samples** (upload, microphone recording, trim and chop): uploading needs a file chooser and recording needs a microphone. Neither shows well in a scripted recording.
- **Sample packs from GitHub:** these need the network, and the recording blocks external requests so that it is repeatable.
- **Export** (Strudel file, Open in Strudel, audio file): these open a download or a new site, which the video cannot show.
- **Step editing and live recording in Loop mode:** the starter song's lanes are Strudel snippets, and only sample lanes have steps.
- **Library, backup and settings:** useful, but not what a new user needs to see first.
- **Sound:** the video is silent, so it shows what the app does rather than how it sounds.
