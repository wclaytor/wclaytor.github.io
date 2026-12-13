# Ember & Hearth

A static fireplace PWA for a dedicated GitHub Pages subdirectory. Six rooms share a live Three.js fire, a customizable mantel and a Web Audio soundscape. All fonts, shaders, icons, room artwork and surface maps are included.

## Run locally

Use Node.js 22.12 or newer and npm. Development and the production preview run in a current browser with WebGL2. The simplified Canvas view is available when WebGL2 is unavailable.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Development uses the network for files in the local checkout. The worker is enabled in production builds served from a subdirectory over HTTPS or localhost.

## Build and check a release

```sh
npm run build
npm run preview
```

The build type-checks TypeScript, compiles the app with Vite and generates `dist/sw.js` from the finished files. The default preview at the origin root is for visual checks. To exercise installation and offline behavior, serve the release under a directory. The following commands use a fresh test directory and Python 3.

```sh
mkdir -p .preview/fireplace
cp -R dist/. .preview/fireplace/
python3 -m http.server 4175 --directory .preview
```

Open `http://localhost:4175/fireplace/`. Browser security requires HTTP on localhost or HTTPS for service workers. A file opened directly from disk cannot provide installation or offline preparation.

Run the browser tests after building.

```sh
npm test
```

The harness starts a loopback HTTP server and fresh Chromium profiles. It uses `/usr/bin/chromium` when present. Set `CHROMIUM` to your local browser executable or use `npx playwright-core install chromium` to install the matching version. The WebGL run uses software rendering for repeatability. See [TEST-RESULTS.md](TEST-RESULTS.md) for coverage, resource observations and limitations.

## Add the app to an existing GitHub Pages site

1. Open the existing site's publishing source or assembled site directory. Choose an unused directory such as `fireplace/` or `examples/apps/fireplace/`.
2. Extract the contents of the production ZIP directly there. When building from source, copy the contents of `dist/` into that directory. Preserve subfolders, file names and case.
3. Verify that the path to the entry page is `fireplace/index.html`. All of `sw.js`, `manifest.webmanifest`, `assets/`, `rooms/`, `icons/`, `thumbs/` and the remaining release files belong alongside it.
4. Use the site's existing publishing process. Keep the parent's homepage, workflow and neighboring directories intact. If a site generator processes static files, copy this release into its completed output without transforming the bytes. Precache integrity checks depend on the exact bytes.
5. Visit the directory URL with its trailing slash. For example, a repository Pages URL can end in `/my-project/fireplace/`. In browser developer tools, verify that the manifest starts in that directory and the active worker scope ends in exactly the same path.

The build sets Vite's base to `./` and resolves worker registration and preferences against the application directory. The manifest uses relative start and scope URLs and derives identity from the resolved start URL. The app declines root worker registration and checks for a different worker already registered at the same scope. Requests qualify for the worker only if they are same-origin GETs inside its own scope and match the generated inventory or the exact entry page. Range requests go directly to the network. No route rewriting, shared error page, extra server headers or deployment action is required.

## Install, save offline and update

- In Chromium, use the install affordance in the address bar or **Install app** in Settings when offered. In iOS Safari, use **Share → Add to Home Screen**. Installation features depend on the browser.
- Open **Settings → Offline access**. A successful first install caches the shell, shared textures, thumbnails, decoration code, synthesized sound engine and Mountain Lodge. **Download everything for offline use** adds all five optional full-size room maps. Check for **All rooms ready**, then reload and try another room offline. The displayed size sums asset bytes. Browser metadata and compression can change actual disk use.
- Publish an update by replacing the app directory's release files as a set. Publishing all assets before `sw.js` helps when deployment is incremental. Browser checks run on opening the app and hourly while visible. A new worker stages its own cache and validates SHA-256 hashes. **Later** defers the prompt. **Update now** activates the waiting worker and reloads this tab. Close other tabs of this installation first. Closing all pages also permits normal browser activation. Saved settings and favorites are independent of the versioned cache.
- **Remove offline assets** deletes this installation's downloaded files. Use the download command to restore them. **Reset preferences** restores default settings and the mantel. Manage saved combinations separately with the heart button. A preference reset keeps favorites.

## Using the fireplace

Move the pointer or tap the scene to reveal the toolbar. The controls fade after about four seconds when idle. Choose **Styles** for the room, snowfall on the lodge and retreat, and the modern room's fuel. **Fire** controls intensity, brightness and smoke. **Sound → Enable sound** starts audio after an explicit gesture. Set the master, fire, crackle, ambience, individual background layers and music. Audio begins silent on each visit.

**Decor → Themes** applies an arrangement. Under **Add**, select a collection, tap or drag a miniature, and choose a plus marker. The text placement button chooses a free point. **Arrange** edits individual items, names, fabric, lighting, rotation, spacing, size and order where applicable. Use the heart menu to save a named combination. To edit one, load it, make changes, then use **Replace with current** for its entry.

**Camera** offers five views, zoom, lock, reset and a scene-only PNG. Drag the scene for limited orbit, pinch or use the wheel to zoom. **Timer** includes custom sleep durations, screen wake lock where supported, local or selected-zone New Year's countdown and a ten-second celebration preview. Chimes follow sound enablement. An expired black-screen timer wakes on a tap or key press. **Settings** includes quality, frame cap, energy saver and reduced stimulation controls.

| Key | Action |
| --- | --- |
| Space | Pause or resume |
| F / M / H | Fullscreen, sound, controls |
| D / C | Decorations, cycle camera |
| Left / right | Previous or next room |
| Up / down | Adjust fire intensity |
| Escape | Cancel placement or close a panel |

## Architecture and extension points

- `src/world.ts` owns the renderer, camera, performance sampling, lights, resource changes and context recovery. `src/core.ts` owns shared shader inputs, map loading and disposal. Room architecture uses calibrated artwork projected onto modeled surfaces. The firebox, grate, ash bed, logs, curved flame sheets, particles and editable decorations render in 3D. Ambient detail such as some tools, paintings, masonry and window views is baked into the room artwork. The limited camera range is intentional.
- To add a room, append a name in `src/state.ts`, add a local `public/rooms/N.webp` and `public/thumbs/roomN.webp`, and add a profile to `src/rooms/index.ts`. The 1672 × 941 source projection expects an empty rectangular opening. Profile entries measure its left, top, right and bottom edges, mantel top and underside, hearth lip and base in pixels, then shelf half-width and projection depth in world units. Adapt geometry and materials in `architecture`. The precache script treats numbered room maps above zero as optional. Extend the six-room test matrix.
- `src/fire` contains fuel geometry, GLSL combustion, convection particles and the Ultra optics pass. `src/audio.ts` builds the mixer once and schedules finite transients. `src/time.ts` handles absolute deadlines and calendar conversions.
- To add a decoration, register a stable name in `src/decor/catalog.ts`, choose a surface, implement the object in `src/decor/models.ts` and include its indexed thumbnail in `public/thumbs`. The local origin is the support or hanging point. Shared maps survive scene changes. Tag one-off canvas textures as transient. Keep shelf objects within their slot and check a narrow retreat shelf. The theme record maps each name to an item list and optional stocking count, fabric and bulb indices. Add a theme thumbnail in matching order. Regenerate affected previews when reordering items.
- `src/state.ts` namespaces storage by the encoded deployment pathname. In a `/fireplace/` installation the keys are `ember-hearth:%2Ffireplace%2F:settings:v1` and `ember-hearth:%2Ffireplace%2F:favorites:v1`. The worker uses this same installation prefix for versioned cache names. `src/offline.ts` handles updates and downloads. No shared database is required.

## Troubleshooting

If installation is unavailable, check HTTPS or localhost, the exact directory URL, private browsing restrictions, manifest icon requests and worker console errors. A parent worker that serves its own cached HTML for every navigation can intercept the initial visit before the fireplace registers. Inspect the returned HTML and controlling worker in the browser. The fireplace never unregisters a parent worker. The test root worker passed through requests.

When a download stops, check connection and quota, then repeat the download. Already verified files in the current cache are reused. A missing file, redirected asset or modified byte sequence can prevent a new worker from installing. Rebuild and republish the complete release, including hashed assets. The prior installed version stays available after a failed update.

For slow devices choose **Low**, enable **Energy saver** or reduce the frame cap. The Canvas fallback provides a simplified moving fire, room selection, sound, timer and screenshots. 3D placement and orbit require WebGL2. See [ASSET-CREDITS.md](ASSET-CREDITS.md) for asset sources and licenses.
