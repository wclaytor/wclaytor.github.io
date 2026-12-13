# Snowglobe

*A little world of winter magic.*

Snowglobe is a client-side, installable Three.js keepsake. Explore eight procedurally modeled winter scenes, shake the snow, engrave the pedestal, and send a miniature world as a link or a PNG. Everything needed at runtime ships with the site. There are no accounts, API keys, analytics, or server-side components.

![Christmas Village in the desktop app](tests/e2e/globe.spec.ts-snapshots/desktop-linux.png)

## Run locally

Use Node.js 24 and npm. The project pins dependencies in `package-lock.json`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173/`. Use a browser with WebGL 2 and hardware acceleration. The WebGL fallback shows a still of the village and a retry action.

For a production build with offline support, run

```sh
npm run build
npm run preview
```

Serve the generated `dist/` over HTTPS or localhost. Browser modules and service workers require an HTTP origin. During development the service worker is disabled to keep hot reload predictable.

## Explore

| Scene | Look for |
| --- | --- |
| Christmas Village | A clock tower, lamplit bridge, wrapped gifts and golden tree lights |
| The North Pole | Moving workshop gears, a passing sleigh and reindeer |
| Silent Night | A full moon, mist, a chapel and a lantern-lined path |
| Northern Lights | Two moving aurora curtains, their lake reflection and sparks from a fire |
| Winter Wonderland | Three skaters, the moving scarf and a robin on a twig arm |
| Christmas Express | A steam engine and three coaches, tunnel, viaduct and signals |
| Gingerbread Christmas | A peppermint path, icing, gumdrops and dancing gingerbread figures |
| A Cozy Christmas | A cabin hearth, rocking chairs, stacked firewood and a family of deer |

Drag or swipe to rotate and change elevation. Scroll or pinch to zoom. Click or tap the globe, drag rapidly, or use **Shake the Globe**. Double-click or double-tap to return to the front. A short tap delay distinguishes a reset from a shake.

| Key | Action |
| --- | --- |
| Space | Shake, or activate the keyboard-focused button |
| Left / right | Previous / next scene |
| R | Reset the view |
| S | Toggle sound |
| P | Pause or resume |
| F | Enter or leave fullscreen where supported |
| H | Hide or show controls |
| Escape | Close a panel or return from immersive mode |
| Tab / Shift+Tab | Move between controls |

The controls fade after 24 seconds of inactivity. Movement, touch, or keyboard focus brings them back. Pausing holds the view. A shake resumes it. Reduced motion follows the system preference on first load, slows the animation and disables automatic camera movement and rocking.

## Make it yours

- **Scenes** opens the gallery. Mark favorites with the hearts to choose the scenes that cycle. With no favorites, automatic rotation includes every scene.
- **Customize** opens the live globe preview. Choose a finish, nameplate, lettering and ornamentation. The inscription fits up to 32 characters. Clear it to show the scene title again. The bundled typefaces support Latin and additional scripts, including Cyrillic. Coverage varies by typeface.
- **Snow** offers eight styles. Endless Winter replenishes the falling flakes. Classic Globe lets the water and flakes settle until the next shake. Intensity scales the active fraction of the particle budget.
- **Lighting** adjusts the miniature’s lamps, lighting, atmosphere and bloom. Aurora intensity appears in Northern Lights.
- **Camera** controls rotation direction and speed, zoom and viewing angle.
- **Audio** has master, ambient, music and effects levels. The first visit starts muted. Web Audio starts after a gesture and sound opt-in. The music is synthesized, and choosing None leaves the effects and soundscape available.
- **Settings** opens Experience first. It includes the countdown, automatic scene changes, power and motion preferences. An empty date counts down to Christmas at local midnight. A custom date stops at zero.
- **Ambient mode** hides the interface, slowly rotates the view, maintains snow and cycles the selection. Use Escape, H or the upper-right corner to return. The optional screen wake lock requires browser and OS support.
- **Physical shaking** is a session-only opt-in. The app asks for permission when the switch is enabled on platforms that require it. Haptics appear where vibration is available.
- Use the reset in an individual section or **Restore all defaults**. Preferences and favorite scene IDs live in local storage under `snowglobe.v1` and `snowglobe.hearts`. Favorites are separate from the visual settings.

## Share and photograph

**Share → Copy link** serializes visual settings, orientation and the inscription into a validated `#v1.` fragment. The fragment uses URL-safe Base64 of UTF-8 JSON. **Anyone with the link can read the inscription.** The encoding provides no secrecy. Avoid including sensitive information. The link does not change the recipient’s audio, permissions, countdown or quality settings.

**Share → Photo mode** renders the current 3D scene again with its glass pass, lighting, flakes, reflections and nameplate. Select square, portrait (3:4) or landscape (about 3:2), a long edge of 1080, 2048, 3072 or 4096 pixels, and optionally transparency. Export framing limits extreme zoom to keep the globe in view. The transparent export retains the glass, interior sky and contact shadow. Native file sharing depends on the device. Download PNG works independently.

## Install and use offline

1. Visit the production site over HTTPS or localhost and wait for **Ready to enjoy offline** on the initial successful installation.
2. Use the browser’s Install action, or Share → Add to Home Screen on supported iOS versions.
3. Reopen from the same origin and path. The service worker precaches the application shell, scene code, fonts, icons and eight thumbnails. Audio and geometry are generated locally.
4. When a newer worker is waiting, **Update Snowglobe** activates the update and reloads. Closing and reopening all tabs also allows a waiting worker to activate.

The browser can evict site data. If that happens, open the app online to prepare the cache again. Private browsing may restrict persistence or installation.

## Deploy

The default Vite base is `/`. To target the repository path, use the same base for building and previewing.

```sh
BASE_PATH=/snowglobe/ npm run build
BASE_PATH=/snowglobe/ npm run preview
```

The base controls asset URLs, manifest scope, start URL, service worker and navigation fallback. Include both slashes. Set the variable in the environment when using a shell without POSIX inline assignments.

[The GitHub Pages workflow](.github/workflows/pages.yml) runs on pushes to `main` or a manual dispatch. Select **GitHub Actions** as the source in repository Settings → Pages. It installs the locked dependencies, runs lint and unit tests, type-checks, builds, uploads `dist/` and deploys via the Pages environment. It defaults to `/<repository-name>/`. Set the repository Actions variable `BASE_PATH` to `/` for a root site or custom domain.

## Verification

| Command | Coverage |
| --- | --- |
| `npm run typecheck` | Strict TypeScript including tests and config |
| `npm run lint` | ESLint on application and test code |
| `npm run test` | Vitest physics, validated storage, audio preferences, sharing, scene wrapping, countdown and device tiers |
| `npm run test:e2e` | Playwright production startup, offline switching, inputs, focus, settings, sharing, PNG pixels, reduced motion, context recovery and screenshot comparisons |
| `BASE_PATH=/snowglobe/ npm run test:e2e -- -g boots` | Pages manifest, service worker, reload and all eight scenes offline |

The browser runner uses `CHROMIUM_PATH`, a system Chromium at `/usr/bin/chromium`, or Playwright’s Chromium. If needed, run `npx playwright install chromium`. The tests use a production preview on port 4173 for root or 4174 for a custom base. Close any stale preview before running so the runner builds fresh files. The preview uses a strict port to prevent testing the wrong origin. The checked-in visual references use Linux Chromium with a paused view and a tolerance for particle timing and antialiasing.

Review [desktop](tests/e2e/globe.spec.ts-snapshots/desktop-linux.png), [phone](tests/e2e/globe.spec.ts-snapshots/phone-linux.png) and [landscape](tests/e2e/globe.spec.ts-snapshots/landscape-linux.png) before accepting intentional visual changes with `npm run test:e2e -- --update-snapshots`.

## Rendering and maintenance

- `src/core/` owns the camera, framing, canvas backdrop, photo capture and quality caps. A stationary camera can cache the static layer’s color and depth. Animated geometry and particles continue to depth-test against it.
- `src/globe/` builds the lathed base and curved plaque. A shader intersects orthographic rays with a sphere to apply rim highlights, transmission distortion, frost, reflections, tone mapping and selective highlight glow.
- `src/objects/` contains a local transform stack, instanced shape batches, animated subgroups and reusable scenery. The lighting is art-directed. Contact shadows use soft, localized geometry.
- `src/snow/` integrates bounded positions and velocities in typed arrays. A WebGL point shader draws the flakes and glitter. The simulation uses fluid drag, turbulent currents, a damped impulse and a flat settling floor.
- `src/scenes/` registers the worlds and lazily builds the selected scene. At the midpoint of a transition, the manager removes and disposes the previous graph, updates the lighting and nameplate, crossfades sound and sets the new particles in motion.
- `src/app/`, `src/audio/` and `src/ui/` coordinate input, permissions, persistence, procedural audio, accessible dialogs and the service worker.

To add a scene, write a builder that uses `Model` and optional settings. Group moving pieces with `moving` or register a per-frame callback in `ticks`. Append the title, description, builder, colors and snow rate to `src/scenes/registry.ts`. Keep existing scene indices stable for links. Update the scene range in settings, the audio palette and the tests. With the dev server on port 5173, `node scripts/gallery.mjs` regenerates the gallery and app icons from the real renderer. `node scripts/profile.mjs` samples frame times, geometry and draw calls with a forced GPU readback. `node scripts/inspect.mjs` saves desktop and phone captures in the temporary directory using a running root production preview.

| Quality | Particle budget cap | Frame target | Pixel ratio cap |
| --- | ---: | ---: | ---: |
| Ultra | 25,000 | 60 | 2 |
| High | 12,000 | 60 | 1.8 |
| Medium | 6,000 | 50 | 1.5 |
| Low | 2,000 | 30 | 1.25 |
| Battery saver | 1,000 | 25 | 1 |

Auto uses available processor, device memory and pointer information. It can lower the tier after sustained slow frames. Battery saver overrides the selection. Lower settings simplify the glass and skip the bloom kernel. Rendering pauses in hidden tabs and while the animation is paused and the view is unchanged.

## Scope and limitations

The glass, atmospheric lighting, room reflections and shadows are real-time approximations. Snow collides with the spherical boundary and an interior floor. Individual roofs and branches do not accumulate simulated flakes. The particle budget and visual targets are tunable. Software WebGL is substantially slower than a hardware GPU. A 4096-pixel export may exceed the memory budget on older phones. Use a smaller size on those devices.

Automated checks use Chromium, including touch and reduced-motion emulation. Native OS installation, physical motion, vibration, wake locks, system share sheets and sustained frame rates on representative hardware require device testing.

See [artwork, audio and licensing](ATTRIBUTION.md) for sources and license notices.
