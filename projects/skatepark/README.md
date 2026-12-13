# SKATEPARK

![The live opening shot of Sunset Beach](docs/title.jpg)

A single-player Three.js skateboarding game for WebGL 2 browsers. Start in the plaza at golden hour, ride the rail down to the beach, or head for the vert deck and practice a transfer. There are six modes, three camera views and three original instrumental tracks.

## Play from source

Use Node.js 22.12+ or 24 with npm. The project has been tested on Node 24.

```sh
npm ci
npm run dev
```

Open the address Vite prints. Press **Enter twice** to start Free Skate. On a standard controller, press **Menu**, then **A / Cross**. Some browsers need a click or keypress before they'll play music and sound effects.

**First line** — Hold W down the center of the plaza. The short kicker lines you up with the First Light rail. A closely aligned landing catches it automatically. Hold L for a more forgiving approach, release to drop off or pop an ollie to get out early. Use short taps of A or D to center the balance marker. Hold Shift as you land to keep a combo going with a manual. Roll away for a second to bank your points.

![A 50-50 grind on the First Light rail during Free Skate](docs/grind.jpg)

## Build, install and play offline

```sh
npm run build
npm run preview
```

Open the preview at the localhost address printed by Vite. For deployment, serve the entire `dist/` folder from a single HTTPS origin. Relative asset paths work at a subdirectory such as `/games/skatepark/`. The service worker needs HTTPS or localhost. Development mode does not register it.

1. Visit the production build online once. Let the title load and the service worker finish caching the build.
2. In desktop Chrome or Edge, select the install icon in the address bar or the install option in the browser menu. On Android use **Install app**. In iOS Safari use **Share → Add to Home Screen** where supported.
3. Launch from the installed icon or reopen the same URL. To check offline play, disconnect after the initial cache completes and reload. The included PWA test checks the full cache, a fresh offline launch and a scored trick.

The game requests standalone landscape presentation. Mobile browsers can override orientation. Rotate your device to landscape and enable **Settings → Touch controls** if needed. Use the left pad to push, brake and steer, the right buttons for tricks, and swipe the open area for the camera. Fullscreen is available on browsers that expose the Fullscreen API.

Scores, unlocks, achievements, settings and remaps live in localStorage on the current origin. Clearing site data removes them. If persistent storage is blocked, the session can still run in memory. Close all old tabs and reopen to use a newly cached build.

## Controls

| Action | Keyboard | Controller |
| --- | --- | --- |
| Steer, balance, spin in air | A / D | Left stick |
| Push / brake | W / S | RT / LT |
| Crouch, then release to ollie | Space | A / Cross |
| Kickflip / heelflip | J / K | X / Square, B / Circle |
| Pop shove-it | I | RB / R1 |
| Grind, slide or wallride | Hold L | Hold Y / Triangle |
| Manual | Hold left Shift | Hold LB / L1 |
| Indy / melon in air | U / O | LT / RT |
| Orbit the camera | Arrows | Right stick |
| Cycle chase, street and wide cameras | C | Right stick click |
| Respawn at the selected drop-in | R | View / Select |
| Pause | Esc | Menu / Start |
| Navigate menus | Arrows | D-pad or left stick |
| Confirm / back | Enter / Esc | A / B or Cross / Circle |

Use **Settings → Remap Controls** to change any binding. Select a device and action, then press a key, button or stick direction. Hold Esc or B to cancel. The guide follows your active device. Dead zone and sensitivity affect the analog sticks. Controller vibration requires browser and hardware support.

### Trick lines

- Tap a flip on the ground to pop automatically, or start it while airborne. Tap J twice quickly for a double kickflip. Combine J and I within 180 ms for a varial. Add steering for a 360 flip.
- Hold back while popping for a nollie, or while starting a manual for a nose manual. On the keyboard use S for back. Steer as a grab begins for a nose or tail grab.
- Approach a rail with L for a 50-50. Add manual for a 5-0, steer left or right for a boardslide or lipslide, or hold forward or back for a noseslide or tailslide. Ride parallel to a tall wall and hold L to wallride.
- On vert, build speed and let the transition turn you back into the pipe. To transfer, release a charged ollie just before the lip. Release steering before landing to let the board straighten. Odd half-turns land switch.
- Fill Special by banking combos. Press J + K for a Pacific Flip or K + I for a Tidal Spin. The controller equivalents are the corresponding face buttons and right bumper. **Trick Guide** has five pages of moves and combinations.

## Modes and progression

| Mode | Objective |
| --- | --- |
| Free Skate | Explore without a timer. Find collectibles, clear gaps and build career points. |
| Score Attack | Bank the highest total in two minutes. A final aerial trick can finish after the clock expires. |
| Combo Rush | Land the most valuable single chain in 90 seconds. |
| Trick Challenge | Bank five increasingly difficult sets in order. A bail resets the current set. |
| Gap Hunter | Clear the eight marked jumps and ride away clean. |
| Collectible Hunt | Find the nine SKATEPARK letters, three hidden decks and three golden wheels. |

Use **Game Modes → Drop in** before starting, or **Pause → Drop in** mid-session. Main Plaza, Pacific Vert, Twin Coves, Mega Ramp, Rooftops and Boardwalk all have starting positions. Changing spots clears the current unbanked combo. **Pause → Instant Replay** plays up to 12 seconds of the current line from an orbiting camera after at least a second of riding.

Speed, airtime, new obstacles, gaps and clean landings add value. Repeating the same move pays less. Check **Challenges** for nine achievements and career progress. Each of 1,500, 6,000 and 20,000 career points unlocks another outfit, deck print and wheel color. Selecting unlocked gear equips and saves it. Locked items can be previewed.

![Inspecting the Tidal deck before unlocking it](docs/board.jpg)

## Testing

```sh
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

If Chromium is already installed, you can skip the browser download and set `CHROME_BIN` to its executable path. The browser tests start and stop their own local servers. The game test uses actual WebGL rendering, so software renderers can take several minutes.

- The simulation tests cover slope contacts, half-pipe re-entry, spin landings through 900°, rails, bails, IK, camera obstruction, all eight gaps, all 15 items, timers, progression and replay.
- Playwright checks keyboard events, remapping, synthetic standard gamepad events, emulated multi-touch, menu navigation, live scoring, save restoration and offline operation. The PWA check uses an isolated persistent Chromium profile.
- Physical controller vibration, mobile installation, device orientation, speaker output and sustained frame rates on desktop or mobile GPUs still need hardware verification. Adaptive graphics adjust the internal resolution. Performance mode disables the post-processing pass and shadow maps. High enables multisampling.

## Source guide

| Files under `src/` | Responsibility |
| --- | --- |
| `main.ts`, `types.ts`, `replay.ts` | Startup, 120 Hz fixed ticks, interpolated display and replay buffer |
| `terrain.ts`, `physics.ts`, `rails.ts` | Custom kinematic solver using the same sampled ramp profiles, bowl contours and rail polylines as the park |
| `park.ts`, `parkArt.ts`, `coast/`, `coast.ts` | Batches, artwork, ocean and sky shaders, beach, city and lighting |
| `rider*.ts`, `board.ts`, `crowd.ts`, `inspection.ts` | Procedural rig, limb IK, board rotation, spectators and close-up gear previews |
| `camera.ts`, `render.ts`, `effects.ts` | Spring camera, sight-line checks, resolution scaling, depth shading, bloom and particles |
| `session.ts`, `progress.ts`, `pickups.ts` | Scoring, modes, achievements, local persistence and collectible rendering |
| `input.ts`, `bindings.ts`, `touch.ts` | Keyboard, Gamepad API, remapping and pointer controls |
| `menu.ts`, `hud.ts`, `brand.ts`, `title.ts` | Screen navigation, score feedback and original lettering |
| `audio.ts`, `music.ts`, `synth*.ts` | Web Audio mixer, original sequences and worker-generated samples |

Vite hashes the build and writes the service worker from `scripts/sw.js`. All runtime assets ship locally. The WebP materials are checked in. To rebuild them with Chromium after changing the art, run `npm run bake:art`. Set `CHROMIUM_PATH` if needed. Regenerate icons from `scripts/icon.svg` with `sh scripts/icons.sh` and Inkscape 1.4+. Licenses for Three.js and the locally bundled Anton and Barlow Condensed fonts are in [third-party.txt](public/third-party.txt).
