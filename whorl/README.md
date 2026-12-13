# Whorl

Whorl is a pad instrument for phones and tablets that writes Strudel code. You play pads, build loops and arrange a song. Every move is also a line of code you can read, edit and export.

This repository was first named `strudel-mpc`.

## See it in action

[![Whorl demo: play the starter beat, make a pad from one line of Strudel, build a loop and a song, mix it, and edit the code](docs/demo/whorl-demo.gif)](docs/demo/whorl-demo.mp4)

This 55-second demo plays the starter beat, makes a new pad from one line of Strudel, adds it to a loop and the song, mixes it, and edits the song's code. [Watch the MP4](docs/demo/whorl-demo.mp4) or read [how the demo was made](docs/demo/README.md). All data in it is invented.

## What it does

- **Pads.** Four banks of 16 pads. A pad holds a sample or a Strudel snippet, with level, pan, filter, room, delay and effects.
- **Samples.** Upload WAV, MP3 or M4A files, record from the microphone, trim, chop, reverse and normalize. Add sample packs from GitHub repositories.
- **Loop.** The pads become the steps of a lane. Set velocity with the strip, record hits in real time, mute lanes.
- **Song.** Arrange loops into sections, or launch loops from the pads and capture what you play.
- **Mixer.** A fader, mute and solo for every pad; group faders; master level and shared sends.
- **Code.** The whole song as Strudel code. Edit it and the pads follow. Export a Strudel file, open the song in Strudel, or render a WAV file.
- **Library.** Songs save themselves on your device. Back up and restore the whole library.
- **App.** Installs to the home screen, works offline, and asks before it updates.

Everything you make stays on your device. Whorl sends nothing to a server.

## Run it

You need Node.js 22 or later. All runtime packages are in `vendor/`, so the app itself needs no registry.

```bash
npm ci
npm run build      # writes dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173/whorl/
```

For development with live reload, run `npm run dev`.

## Check it

Build first: the UI tests and a few unit tests read `dist/`.

| Command | What it checks |
| --- | --- |
| `npm run lint` | Strict type check and the style lint (tokens only) |
| `npx vitest run` | Unit tests: model, code generation, parser, audio, storage, build output |
| `npx playwright test --project=tablet-landscape` | UI tests at tablet size |
| `npx playwright test` | Every project: tablet, phone portrait, phone landscape, WebKit, Firefox, Lighthouse |
| `npm run rtm` | Every requirement in `docs/qa/rtm/rtm.csv` has a passing test (run the tests first, with `WHORL_RESULTS=1` for Vitest) |

The UI tests run with one worker, because each one plays real audio. `docs/qa/quality-profile.md` explains the test set-up. `docs/device-checklist.md` lists the checks that need a real device.

## How it is built

```
src/model/     The song: pads, loops, arrangement, mixer. Pure functions.
src/codegen/   Song to Strudel code, and edited code back to the song.
src/engine/    The only code that imports Strudel.
src/audio/     WAV encoder, trim, chop, reverse, normalize.
src/storage/   IndexedDB, migrations, autosave, backup.
src/state/     App state.
src/ui/        The screens.
e2e/           Playwright tests.
vendor/        Runtime packages as tarballs.
design/        Design tokens and icon sources.
```

- The song model is the source of truth. The screens and the code view both show it.
- Colours, type, spacing and radii come only from `design/system/tokens.json`. Run `npm run tokens` after changing it.
- To add or upgrade a runtime package, follow the steps at the top of `scripts/vendor/vendor.mjs`.

## Hosting

The app is built for a sub-folder, `/whorl/` by default, as GitHub Pages serves a project site. Set `WHORL_BASE` to change it. Set `WHORL_SOURCE_URL` to the public address of the source, which the About screen links to.

## Publish to GitHub Pages

Whorl is a static site, so GitHub Pages can host it. Publish only the contents of `dist/`, the folder the build writes. Nothing else in the repository is needed on the site.

### 1. Set the base path

GitHub Pages serves a project site at `https://<owner>.github.io/<repo>/`. `WHORL_BASE` must match that `/<repo>/` part, with a slash at each end, or the app will not find its scripts, icons or service worker.

| Where you publish | `WHORL_BASE` |
| --- | --- |
| A repository named `whorl` | `/whorl/` (the default) |
| A repository named `strudel-mpc` | `/strudel-mpc/` |
| A user or organisation site (`<owner>.github.io`) or a custom domain | `/` |

### 2. Choose how to publish

**Option A: let CI publish it (recommended).** `.github/workflows/ci.yml` already builds, tests and publishes `dist/` on every push to `main`.

1. In the repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. If the repository is not named `whorl`, change `WHORL_BASE` in the `env:` block of `ci.yml` to match.
4. Push to `main`. When the `deploy` job finishes, the site address appears in the job summary and under **Settings → Pages**.

The workflow only publishes if every test passes.

**Option B: publish by hand from a branch.** Use this if you do not want to use the workflow.

1. Build with the right base path and source address, for example:

   ```bash
   npm ci
   WHORL_BASE=/strudel-mpc/ WHORL_SOURCE_URL=https://github.com/wclaytor/strudel-mpc npm run build
   ```

2. Create or check out a publishing branch, such as `gh-pages`, kept separate from the source code.
3. Delete everything already on that branch except `.git`. File names in `assets/` change with every build, so old files would otherwise build up.
4. Copy the **contents** of `dist/` to the root of the branch (not the `dist` folder itself). See the file list below.
5. Add an empty file named `.nojekyll` at the root. It tells GitHub Pages to serve the files as they are, without processing them with Jekyll.
6. Commit and push the branch.
7. In **Settings → Pages**, set **Source** to **Deploy from a branch**, then choose that branch and the `/ (root)` folder.

Do not publish from the `/docs` folder on `main`: that folder holds the project documentation, not the built app.

### 3. Files to copy

Copy every file and folder inside `dist/`, keeping the same layout. A build produces these:

```
index.html                 The app page
manifest.webmanifest       Install details for the home screen
sw.js                      Service worker, for offline use and updates
workbox-<hash>.js          Library the service worker loads
LICENSE.txt                Whorl's licence
THIRD_PARTY_LICENSES.txt   Licences of included packages
assets/index-<hash>.js     App code
assets/index-<hash>.css    Styles
assets/editor-<hash>.js    Code editor
assets/strudel-<hash>.js   Strudel audio engine
assets/*.woff, *.woff2     Fonts (JetBrains Mono and Space Grotesk)
icons/apple-touch-icon.png
icons/icon-192.png
icons/icon-512.png
icons/icon-maskable-512.png
icons/icon.svg
```

`<hash>` is a code that changes when the file's content changes, for example `index-C6JAUww-.js`. Copy the files exactly as the build names them; do not rename them. Add `.nojekyll` only when publishing from a branch (Option B).

Do not copy `src/`, `public/`, `vendor/`, `node_modules/` or any other source folder. The build already includes what the site needs from them.

### 4. Check the site

1. Open the site address. The pads should load and play.
2. Open **About** and check the version and the source link.
3. Reload once with the network turned off. The app should still open, which shows the service worker is working.

If the page is blank, `WHORL_BASE` is probably wrong: rebuild with the correct value and publish again. To test a build before publishing, run `npm run preview` with the same `WHORL_BASE`. It serves `dist/` at `http://127.0.0.1:4173` followed by that base path, for example `http://127.0.0.1:4173/strudel-mpc/`.

## Licence

Whorl is free software under the GNU Affero General Public License, version 3 or later. See `LICENSE`. It is built on [Strudel](https://strudel.cc), which uses the same licence. `THIRD_PARTY_LICENSES.txt` lists every package Whorl includes.
