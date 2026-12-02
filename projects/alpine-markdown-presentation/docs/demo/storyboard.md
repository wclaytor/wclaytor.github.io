# Presentation Viewer demo storyboard

## Brief

- **Audience:** People who give talks, trainings or team updates and would rather write slides in Markdown than wrestle with a slide editor. They have not seen the app before.
- **Message:** Drop in a Markdown file and you are presenting in seconds, with keyboard control and light or dark themes.
- **Target length:** 45-55 seconds (limits: 30-60). Final recording: 46.3 s.
- **Size:** 1280 × 720, no audio, captions burned in and in WebVTT
- **Data:** `demo-deck.md`, a seven-slide deck called "Rooftop Garden Kickoff". All names and text are invented.

## Scenes

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | 📊 Presentation Viewer / Turn a Markdown file into polished slides. | App name and promise on an indigo card. |
| 2 | 0:04 | Open a file | Start with a plain Markdown file / Click to upload, or drag and drop it here | Upload screen; the cursor clicks the upload area and `demo-deck.md` is chosen. |
| 3 | 0:07 | Slides appear | Every --- in your file becomes a slide / Headings, lists and emoji just work | Title slide, then **Next →** twice: the bullet list and the numbered plan. |
| 4 | 0:18 | Keyboard | Present with the arrow keys / Code blocks and quotes are styled for you | Right arrow twice: the YAML code slide, then the quote slide. |
| 5 | 0:25 | Shortcuts | Press ? to see every shortcut | `?` opens the shortcut panel (top right), then closes it. |
| 6 | 0:30 | Themes | Switch to light or dark to suit the room | The cursor clicks ☀️ (light), then 🌙 (dark). |
| 7 | 0:37 | Jump to end | Jump to the last slide with End / The progress bar shows how far along you are | `End` jumps to "Thank you!" and the progress bar fills. |
| 8 | 0:42 | End card | 📊 Presentation Viewer / Write in Markdown. Present anywhere. | Chips: Markdown in, slides out · Keyboard friendly · Light & dark themes · Runs in your browser · Export to PowerPoint. |

Times come from `presentation-viewer-demo-timeline.json`.

## Poster frame

At 0:14.5, the "Why a roof garden?" slide: a real slide with a heading, emoji bullets, the control bar and the progress bar, so a thumbnail shows both content and app.

## Left out

- **PowerPoint export:** it downloads a file, which shows nothing on screen, and it loads PptxGenJS from a CDN. It is named on the end card only.
- **Drag and drop:** the drop zone is mentioned in the caption, but the file is opened with the click-to-upload chooser, which the script can drive the way a user would.
- **Load Sample Presentation, Esc to reset and swipe gestures:** the sample is the app's own content, reset opens a browser `confirm()` dialog, and swipes need a touch device.
- **Offline install:** service workers are blocked during recording so every run starts fresh.
