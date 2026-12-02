# Exam Prep demo

This 54-second video shows Exam Prep in action. You import an exam, build a short custom test, take it, review your mistakes and save the result.

![Exam Prep demo: import an exam, take a custom test, review answers and save the result](exam-prep-demo.gif)

- Full-quality video: [exam-prep-demo.mp4](exam-prep-demo.mp4) (1280 × 720, no sound)
- Captions: [exam-prep-demo.vtt](exam-prep-demo.vtt)
- Still image: [exam-prep-demo-poster.png](exam-prep-demo-poster.png)

To play the video with captions on a web page:

```html
<video controls poster="exam-prep-demo-poster.png" src="exam-prep-demo.mp4">
  <track kind="captions" srclang="en" label="English" src="exam-prep-demo.vtt" default>
</video>
```

## What the video shows

| Start | Scene | Caption |
| --- | --- | --- |
| 0:00 | Title card | Exam Prep: Practise for any exam, right in your browser. |
| 0:03 | Import an exam | Bring any exam as a JSON file. Your library keeps every exam and result. |
| 0:08 | Exam overview | See the format and blueprint at a glance |
| 0:12 | Custom test | Build a custom test in seconds. Pick the length, timer and categories. |
| 0:20 | Take the test | Answer, flag and move on. The navigator shows where you are. |
| 0:36 | Results | See your score by category, against the pass mark. |
| 0:40 | Answer review | Learn from every mistake. Each question explains the right answer. |
| 0:46 | Save result | Save results and track your progress |
| 0:50 | End card | Works offline, and your data stays on your device. |

The times come from [exam-prep-demo-timeline.json](exam-prep-demo-timeline.json). The full plan is in [storyboard.md](storyboard.md).

## The data is invented

All exams, questions and results in the video were written for this demo. No real people or real exams appear in it.

- [demo-exam-beekeeping.json](demo-exam-beekeeping.json): "Urban Beekeeping Foundations", the exam imported on camera.
- [demo-library.json](demo-library.json): a library export with two more exams ("Home Espresso Fundamentals" and "Night Sky Navigation") and three saved results. It is imported before the recording starts, so the library looks lived-in.

## Re-record the demo

You need Node.js, the project's npm packages, Playwright's Chromium, and `ffmpeg` and `ffprobe` on your path.

1. Build the app:

   ```bash
   npm run build
   ```

2. From the repository root, run the recording script:

   ```bash
   node docs/demo/record-demo.cjs
   ```

   It serves `dist/`, records the demo and overwrites the files in this folder. When it finishes, it prints the length, the file sizes, any blocked network requests and any page errors.
3. Check the contact sheet, `test-results/demo-check/exam-prep-demo-contact-sheet.png`. It shows one frame every two seconds. Make sure each caption matches what is on screen. The `test-results/` folder is ignored by git.

The script fixes the random question draw, so every recording shows the same five questions.

The report always lists two page errors ("Cannot read properties of undefined (reading 'waiting')"). They happen because the recording blocks service workers so that every run starts with empty storage. They don't appear in the video, and they don't happen in normal use.

## When the app changes

- **Wording, buttons or labels change:** update the selectors in `record-demo.cjs`. It finds elements by their role, label or visible text.
- **A feature changes or is added:** update `storyboard.md` first, then the matching scene block in `record-demo.cjs`. Keep the video between 30 and 60 seconds.
- **The exam file format changes:** update `demo-exam-beekeeping.json` and `demo-library.json`.
- **Colours or fonts change:** update the `theme` in `record-demo.cjs` so the captions and title cards still match.

The recording uses the demo kit in `.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs`.
