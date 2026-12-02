# Exam Prep PWA

A progressive web app (PWA) for taking practice exams. Import an exam as a JSON file, take timed or untimed tests, and review your results. Everything runs in your browser, and your data stays on your device.

Live site: <https://wclaytor.github.io/projects/exam-prep-pwa/index.html>

## See it in action

This 54-second demo shows you how to import an exam, build a short custom test, take it, review your mistakes and save the result.

![Exam Prep demo: import an exam, take a custom test, review answers and save the result](docs/demo/exam-prep-demo.gif)

- Watch the full-quality video: [docs/demo/exam-prep-demo.mp4](docs/demo/exam-prep-demo.mp4) (no sound; captions are on screen and in [exam-prep-demo.vtt](docs/demo/exam-prep-demo.vtt)).
- All the exams and results in the demo are invented.
- To see what each scene shows, or to re-record the demo after the app changes, read [docs/demo/README.md](docs/demo/README.md).

> **Status:** in development (issue #1), version 0.1.0. The commands and the file list below were checked against a real build on 2026-11-15. The plan is in `.github/issues/issue-0001/exam-prep-pwa-ticket/implementation-plan-v2.md`.

## Your data

- Your exams and results are saved only in your browser on your device. Nothing is uploaded or synced, and nothing is stored on GitHub.
- Each browser and device has its own separate library.
- To move your data to another device, use **Export library** to download a JSON file, then import that file on the other device. The export file is also your backup.

## Build and test locally

The project is set up for a VS Code Dev Container, which has Node.js, npm and the Playwright browsers. Run these commands in the container's terminal:

```bash
npm install
npm run build:watch    # builds the app into dist/ and rebuilds it every time you save
```

In a second terminal:

```bash
npm run preview        # serves dist/ at http://localhost:4173
```

Open <http://localhost:4173> in the browser on your computer. VS Code forwards port 4173 from the container, so the address works on the host. Every feature works there, including installing, offline use and updates.

After each rebuild, the open page offers an update when you switch back to its tab (or within an hour). Select **Reload** to load the new build.

You can also open `dist/index.html` straight from disk, using the repo folder's path on your computer. Installing, offline use and updates are switched off that way, because browsers only allow them on HTTPS or `localhost`. If your saved data doesn't stay after a reload when opened from disk, use the local server instead.

Do not open the `index.html` in the repo root. It loads the TypeScript source, which only works through the build.

## Deploy to GitHub Pages

The app is hosted in the `projects/exam-prep-pwa/` folder of the portfolio site repo. There is no build step on the portfolio side: you build here and copy the files across.

1. Set the new version. Every deploy needs a new version, which appears next to the app name.

   ```bash
   npm version patch --no-git-tag-version   # or minor or major
   ```

   This changes only `package.json`; commit it yourself. Versions are `0.x.y` while the app is in development, and the first public release is `1.0.0`.
2. Build and check the output:

   ```bash
   npm run build
   npm run check:build
   ```

3. In the portfolio repo, delete everything in `projects/exam-prep-pwa/`. This stops old files from building up, because the asset file names change with every build.
4. Copy **everything inside `dist/`** into `projects/exam-prep-pwa/`, keeping the folder structure.
5. Commit and push the portfolio repo. Installed copies of the app offer the update the next time they are opened or brought back to the foreground.

### Files to copy

All of these come from `dist/` (16 files). `<hash>` is a code that changes with each build.

| File or folder | What it is |
|---|---|
| `index.html` | The app page |
| `assets/index-<hash>.js` | All the app's code, in one file |
| `assets/style-<hash>.css` | All the app's styles |
| `sw.js` | The service worker, which handles offline use and updates. It must sit in the app folder, next to `index.html` |
| `manifest.webmanifest` | The app's name, colours and icons, used when it is installed |
| `icons/` | App icons: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` and `icon.svg` |
| `fonts/` | IBM Plex Sans and IBM Plex Mono font files (five `.woff2` files) and their licence, `OFL.txt` |

Copy nothing else. In particular, don't copy `node_modules/`, `src/` or the repo-root `index.html`.

## Development

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run preview` | Serves the built app in `dist/` at <http://localhost:4173> for testing |
| `npm run typecheck` | Checks the TypeScript types |
| `npm test` | Runs the unit tests (Vitest) |
| `npm run test:coverage` | Runs the unit tests and checks coverage |
| `npm run e2e` | Runs the end-to-end tests (Playwright). In the dev container, run one project at a time with one worker, for example `npm run e2e -- --project=tablet-landscape --workers=1`, or the container can run out of memory |
| `npm run e2e:a11y` | Runs the accessibility tests (Axe) |
| `npm run e2e:lighthouse` | Runs the Lighthouse performance checks |
| `npm run check:deps` | Fails if the app has runtime dependencies |
| `npm run check:build` | Fails if the built files would not work on GitHub Pages or from disk |
| `node scripts/build/render-icons.mjs` | Renders the app icon PNGs in `public/icons/` from the SVGs in `design/icon/` |

## Quality

The requirements traceability matrix is in `docs/qa/rtm/rtm.csv`. To regenerate its HTML and Markdown reports:

```bash
uv run --directory ./scripts/qa/rtm-generate-report \
  rtm-generate-report "$PWD/docs/qa/rtm/rtm.csv"
```
