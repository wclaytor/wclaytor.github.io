# Whorl demo

This 55-second video shows Whorl in use. It plays the starter beat, makes a new pad from one line of Strudel, adds the pad to a loop and the song, mixes it, then edits the song's code.

![Whorl demo: pads, loops, song, mixer and code](whorl-demo.gif)

- [Watch the full video (MP4, 1280 × 720)](whorl-demo.mp4)
- [Captions (WebVTT)](whorl-demo.vtt)
- [Poster image](whorl-demo-poster.png)

The video has no sound. The captions are part of the picture and are also in the WebVTT file, for players and screen readers.

## Scenes

| Start | Caption |
| --- | --- |
| 0:00 | Whorl: Play pads, build a song, and get Strudel code. |
| 0:03 | Start with a beat that is ready to play |
| 0:07 | Make a new sound with one line of code |
| 0:16 | Shape it with knobs |
| 0:25 | Stack pads into a loop |
| 0:31 | Arrange loops into a song |
| 0:37 | Mix every pad |
| 0:44 | Edit the code, and the pads follow |
| 0:51 | Whorl: Your song is code you can read, edit and share. |

`storyboard.md` describes what happens in each scene and what was left out.

## Demo data

All data in the video is invented. The song is the starter song that Whorl gives every new user. The demo adds one pad, "Glimmer", whose name and code are in `demo-data.json`. No real people, recordings or lyrics appear.

## Re-record the demo

You need Node.js 22 or later, Playwright with Chromium, and `ffmpeg` and `ffprobe` on the path. Run these from the repository root:

```bash
npm ci
npm run build
node docs/demo/record-demo.cjs
```

The script serves `dist/` at `/whorl/`, opens it with empty storage, plays the scenes, and writes the outputs to this folder. External requests are blocked, so the recording needs no network. It takes about a minute and a half.

The script prints a report with the length, file sizes, blocked requests and page errors. Then check the contact sheet at `test-results/demo-check/whorl-demo-contact-sheet.png` (one frame every two seconds; git ignores this folder). Make sure each caption matches the screen under it.

If Playwright's own browser is missing, the kit falls back to `/opt/pw-browsers/chromium`. You can also set `DEMO_CHROMIUM` to a Chromium path.

## When the app changes

- **A label or layout changes:** update the selectors in `record-demo.cjs`. They find controls by role and name, as the UI tests in `e2e/` do.
- **The starter song changes:** check scenes 2, 5 and 8, which rely on its pads (Kick, Snare, Hat, Bass), on Loop 1, and on its tempo of 100.
- **A feature is added or renamed:** update `storyboard.md` first, then the script and `demo-data.json`.
- **The video runs over 60 seconds:** shorten the `after` and `pause` times in the script. If the GIF grows past about 5 MB, lower `gif.width` or `gif.fps`.

The recording uses the demo kit in `.agents/skills/bpc-awesome-demo/`.
