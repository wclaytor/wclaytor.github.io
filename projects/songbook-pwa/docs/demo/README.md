# Songbook demo

A tour of Songbook for people who haven't used it yet. It lasts about 2 minutes 20 seconds. It
shows how to import a collection, find a song, switch between lyrics, chords and notes,
star and flag songs, and browse artists. It then explains setlists: how to add, remove and
reorder songs, play through the set in perform mode, and duplicate a setlist. It ends by
switching to the light theme.

![Songbook demo: importing songs, viewing chords, starring and flagging a song, editing a setlist, perform mode and duplicating a setlist](songbook-demo.gif)

- **Video:** [`songbook-demo.mp4`](songbook-demo.mp4) (1280 × 720, no audio, 2.8 MB)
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
| 0:11 | Find any song as you type | A search narrows the list to one song, which opens. |
| 0:18 | Lyrics, chords and notes for every song | The song switches between its Lyrics, Chords and Notes views. |
| 0:29 | Star or flag the songs that matter to you | The song is starred, then flagged. |
| 0:38 | See your marks in every song list | The star and flag appear after the song's title. The **Starred** filter then shows only the starred songs. |
| 0:51 | Get to know your artists | An artist's bio and songs. |
| 1:00 | Setlists: your songs in playing order | The **Setlists** tab, then the songs in *Front Porch Friday*. |
| 1:06 | Unlock a setlist to add songs | The setlist is unlocked and *Lighthouse for Two* is added to the end. |
| 1:25 | Remove a song with one tap | *Thirteen Shades of Almost Blue* is taken out of the setlist. |
| 1:30 | Drag songs into the order you want | The new song is dragged up to third place, and the changes are saved. |
| 1:40 | Perform mode: play straight through the set | A song opens from the setlist and **Next** moves to the next song. |
| 1:51 | Playing again? Duplicate the setlist | *Front Porch Friday* is copied, the copy is named *Back Porch Saturday*, and both appear in the list of setlists. |
| 2:07 | Light or dark, your choice | Dark mode is turned off in Settings. |
| 2:16 | Songbook | End card listing the main features. |

The full plan, including what was left out and why, is in [`storyboard.md`](storyboard.md).

## About the data

Everything in the video is invented. The 12 songs, their lyrics, chords and notes, the
four artists and their bios, and the two setlists were written for this demo. They are in
[`demo-data.json`](demo-data.json), a normal Songbook export (format 1.5). You can import
it into the app to explore the same collection.

## Re-record the demo

Re-record after a change to the app's look or to any feature the demo shows. You need
Node, Playwright with Chromium (installed by `npm ci`), and `ffmpeg`.

1. Build the app:

   ```bash
   npm run build
   ```

2. Record. This takes about 3 minutes and replaces the files in this folder:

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
  scene in `record-demo.cjs`. Keep the demo to about 2 minutes 20 seconds; the
  script warns you if it passes 2 minutes 25 seconds. If it does, leave something out rather than speeding the scenes up.
- **New sample content is needed:** edit `demo-data.json`. Keep all content original.

The recording uses the [`bpc-awesome-demo`](../../.agents/skills/bpc-awesome-demo/SKILL.md)
skill's demo kit. Its options and methods are described in the
[demo kit API reference](../../.agents/skills/bpc-awesome-demo/references/demo-kit-api.md).
