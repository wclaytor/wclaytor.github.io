# Presentation Viewer demo

A 46-second tour of Presentation Viewer: open a Markdown file, step through the slides with buttons and the keyboard, show the shortcut help, switch between light and dark themes, and jump to the end.

![Presentation Viewer demo](presentation-viewer-demo.gif)

- Video: [presentation-viewer-demo.mp4](presentation-viewer-demo.mp4) (1280 × 720, H.264, no audio)
- Captions: [presentation-viewer-demo.vtt](presentation-viewer-demo.vtt)
- Poster: [presentation-viewer-demo-poster.png](presentation-viewer-demo-poster.png)

To embed the video with captions:

```html
<video controls poster="presentation-viewer-demo-poster.png" src="presentation-viewer-demo.mp4">
  <track kind="captions" srclang="en" label="English" src="presentation-viewer-demo.vtt" default>
</video>
```

## Scenes

| Start | Scene | Caption |
| --- | --- | --- |
| 0:00 | Title card | 📊 Presentation Viewer: Turn a Markdown file into polished slides. |
| 0:04 | Open a file | Start with a plain Markdown file |
| 0:07 | Slides appear | Every --- in your file becomes a slide |
| 0:18 | Keyboard | Present with the arrow keys |
| 0:25 | Shortcuts | Press ? to see every shortcut |
| 0:30 | Themes | Switch to light or dark to suit the room |
| 0:37 | Jump to end | Jump to the last slide with End |
| 0:42 | End card | Write in Markdown. Present anywhere. |

The full plan is in [storyboard.md](storyboard.md).

## About the data

Everything in the video is invented for this demo. The deck, [demo-deck.md](demo-deck.md), is a fictional "Rooftop Garden Kickoff" by a made-up team; the people, quote and schedule are not real.

## Re-record it

You need Node.js, Playwright with Chromium, `ffmpeg` and `ffprobe`. From the repository root:

```bash
node docs/demo/record-demo.cjs
```

The script:

1. serves the repository with the demo kit's static server and blocks every external request, so the run is offline and repeatable;
2. answers the app's two CDN scripts (Marked and Alpine.js) with pinned local copies (`marked@18.4.0`, `alpinejs@3.15.0`), fetched once with `npm pack` into the git-ignored `test-results/demo-vendor/` (the first page load's two blocked CDN requests in the report are expected);
3. opens `demo-deck.md` through the real upload button and plays the scenes;
4. writes the MP4, GIF, poster, captions and timeline here, and a contact sheet to `test-results/demo-check/` (git-ignored).

Then open `test-results/demo-check/presentation-viewer-demo-contact-sheet.png` and check that every caption matches the screen.

The recording kit is `.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs`.

## When the app changes

- **New or changed features:** update [storyboard.md](storyboard.md), then the scene blocks in [record-demo.cjs](record-demo.cjs).
- **Changed buttons or labels:** update the selectors in `record-demo.cjs` (`Next →`, the `Light theme` and `Dark theme` titles, `.upload-area`, `.slide.active`).
- **New CDN libraries:** add them to `LIBS` in `record-demo.cjs`, or they will be blocked.
- **Different slide content:** edit [demo-deck.md](demo-deck.md). Keep it invented.
