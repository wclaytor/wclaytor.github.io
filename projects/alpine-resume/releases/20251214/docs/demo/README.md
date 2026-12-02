# Alpine Resume demo

A 47-second tour of Alpine Resume. A Markdown resume is uploaded and becomes a styled web page. The tour then shows search, the section menu, dark mode and export.

![Alpine Resume demo](alpine-resume-demo.gif)

- Video: [alpine-resume-demo.mp4](alpine-resume-demo.mp4) (1280 × 720, H.264, no audio)
- Captions: [alpine-resume-demo.vtt](alpine-resume-demo.vtt)
- Poster: [alpine-resume-demo-poster.png](alpine-resume-demo-poster.png)

To show the video with captions on a web page:

```html
<video controls poster="alpine-resume-demo-poster.png" src="alpine-resume-demo.mp4">
  <track kind="captions" srclang="en" label="English" src="alpine-resume-demo.vtt" default>
</video>
```

## Scenes

| Start | Scene | Caption |
| --- | --- | --- |
| 0:00 | Title card | Alpine Resume: Turn a Markdown resume into a polished web app. |
| 0:04 | Upload | Start with a plain Markdown file |
| 0:09 | Rendered resume | It becomes a clean, readable resume |
| 0:17 | Search | Find any skill or role as you type |
| 0:25 | Section menu | Jump straight to any section |
| 0:32 | Dark mode | Light or dark: your choice |
| 0:36 | Export | Share it as a PDF or a single web page |
| 0:42 | End card | Your resume, online and installable. Works offline too. |

The full plan is in [storyboard.md](storyboard.md).

## About the data

Everything in the video is invented for this demo. Juniper Vale, the companies, places, dates and links do not exist. Links use the reserved `example.com` domain. The resume is in [demo-resume.md](demo-resume.md).

## Re-recording

You need Node, Playwright with Chromium, `ffmpeg`, `ffprobe` and access to the npm registry.

1. From the repository root, run:

   ```bash
   node docs/demo/record-demo.cjs
   ```

   The script serves the repository, opens `index.html` in Chromium, plays the scenes and writes every file in this folder. It takes about a minute.

2. Read the report it prints. `pageErrors` and `blockedRequests` should be empty and `withinTarget` should be `true`.
3. Check the contact sheet at `test-results/demo-check/alpine-resume-demo-contact-sheet.png` (git-ignored). Make sure each caption matches what is on screen.

### How the CDN libraries are handled

`index.html` loads Tailwind, Alpine.js, marked, DOMPurify and Bootstrap Icons from CDNs. To keep the recording repeatable and offline, the script downloads the same packages from npm once with `npm pack`, into `test-results/demo-vendor/` (git-ignored). It then answers the CDN requests from those files. Tailwind comes from `tailwindcss-cdn`, an npm mirror of the official v3 Play CDN script. `marked` is unversioned in `index.html`, so the script uses the latest release, as the CDN does. All other external requests are blocked.

## When the app changes

- **Labels or layout changed:** update the selectors in `record-demo.cjs`. They use accessible names, such as `Search resume content` and `Switch to dark mode`.
- **New feature to show:** add a scene to `storyboard.md` and `record-demo.cjs`, and keep the total under 60 seconds.
- **Resume format changed:** update `demo-resume.md`.
- **New CDN library:** add it to `PACKAGES` and `cdnFile()` in `record-demo.cjs`.
- **Size:** if the GIF grows past about 5 MB, lower `gif.width` or `gif.fps` in `record-demo.cjs`.

The recording uses the demo kit in `.agents/skills/bpc-awesome-demo/`.
