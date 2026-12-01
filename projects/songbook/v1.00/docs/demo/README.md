# Songbook demo

A 55-second tour of Songbook for people who haven't used it yet. It shows how to import
a collection, find a song, switch between lyrics, chords and notes, browse artists,
reorder a setlist, play through it in perform mode, and switch to the light theme.

![Songbook demo: importing songs, viewing chords, reordering a setlist and perform mode](songbook-demo.gif)

- **Video:** [`songbook-demo.mp4`](songbook-demo.mp4) (1280 × 720, no audio, 1.6 MB)
- **Captions:** [`songbook-demo.vtt`](songbook-demo.vtt) (WebVTT, the same text as the on-screen captions)
- **Poster image:** [`songbook-demo-poster.png`](songbook-demo-poster.png)

To show the video with captions on a web page:

```html
<video src="songbook-demo.mp4" poster="songbook-demo-poster.png" controls muted playsinline>
  <track kind="captions" src="songbook-demo.vtt" srclang="en" label="English" default>
</video>
```

## What the demo shows

| Time | Caption | What happens |
| --- | --- | --- |
| 0:00 | Songbook | Title card. |
| 0:04 | Start by importing your collection | A collection file is imported from the welcome screen. |
| 0:08 | Find any song as you type | A search narrows the list to one song, which opens. |
| 0:12 | Lyrics, chords and notes for every song | The song switches between its Lyrics, Chords and Notes views. |
| 0:20 | Get to know your artists | An artist's bio and songs. |
| 0:26 | Build setlists, then drag songs into order | A setlist is unlocked, a song is dragged to a new place, and the change is saved. |
| 0:37 | Perform mode: play straight through the set | A song opens from the setlist and **Next** moves to the next song. |
| 0:45 | Light or dark, your choice | Dark mode is turned off in Settings. |
| 0:51 | Songbook | End card listing the main features. |

The full plan, including what was left out and why, is in [`storyboard.md`](storyboard.md).

## About the data

Everything in the video is invented. The 12 songs, their lyrics, chords and notes, the
four artists and their bios, and the two setlists were written for this demo. They are in
[`demo-data.json`](demo-data.json), a normal Songbook export (format 1.4). You can import
it into the app to explore the same collection.

## Re-record the demo

Re-record after a change to the app's look or to any feature the demo shows. You need
Node, Playwright with Chromium (installed by `npm ci`), and `ffmpeg`.

1. Build the app:

   ```bash
   npm run build
   ```

2. Record. This takes about a minute and replaces the files in this folder:

   ```bash
   node docs/demo/record-demo.cjs
   ```

   The script prints a report with the duration, file sizes, any page errors and any
   blocked network requests. Page errors and blocked requests should both be empty.

3. Check the result. Open the contact sheet, which shows one frame every two seconds:
   `test-results/demo-check/songbook-demo-contact-sheet.png`. Make sure each caption
   matches what is on screen and nothing important is covered.

4. If the timings changed, update the times in this README and in `storyboard.md` from
   `songbook-demo-timeline.json`.

## When the app changes

- **A button or label is renamed:** update its selector in [`record-demo.cjs`](record-demo.cjs).
  The selectors match those in `tests/playwright/pages/`.
- **A feature is added or changed:** update `storyboard.md` first, then the matching
  scene in `record-demo.cjs`. Keep the demo under 60 seconds.
- **New sample content is needed:** edit `demo-data.json`. Keep all content original.

The recording uses the [`bpc-awesome-demo`](../../.agents/skills/bpc-awesome-demo/SKILL.md)
skill's demo kit. Its options and methods are described in the
[demo kit API reference](../../.agents/skills/bpc-awesome-demo/references/demo-kit-api.md).
