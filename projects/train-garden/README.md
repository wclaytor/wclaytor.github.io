# Winterlight Railway

*A Little World of Holiday Magic*

Follow a steam engine across the trestle, ride in a passenger carriage, or take over the camera and explore a miniature town. Winterlight opens directly into a moving Three.js railway. It runs in the browser and keeps settings on the device.

![An illuminated red steam engine emerges from a tunnel above the village pond at twilight](docs/village.jpg)

## Run locally

Use Node.js 24 LTS and npm. A modern WebGL 2 browser with hardware acceleration gives the best experience. The app also offers a still postcard gallery on devices without WebGL 2.

```sh
npm ci
npm run dev
```

Open `http://localhost:25173/` for live source changes. To try installation and offline play, serve the production build on the separate preview port. Both servers can run at the same time.

```sh
npm run build
npm run preview
```

Open `http://localhost:24173/` for preview. In a VS Code devcontainer, use the matching entries in the **Ports** panel. If an old `localhost:4173` URL shows another app, leave its data untouched and use the new preview URL. See the [devcontainer guide](.devcontainer/README.md#running-multiple-vite-apps) for forwarding, troubleshooting, and applying this setup to other apps.

For hosting, serve the complete contents of `dist/` together from one directory on HTTPS. The build uses relative URLs and supports a subdirectory with a trailing slash. Serve JavaScript, JSON and the web manifest with their correct MIME types. Allow revalidation of `index.html` and `sw.js`. The hashed assets can use long cache lifetimes. Keep previous hashed files available during an update so an open tab can finish its session.

## Take a ride

- **Worlds** opens a gallery. Select **Browse experiences** for 18 combinations of lighting, weather, music, train and camera settings.
- **Train** offers seven engines, eight carriage types, seven routes and up to two additional trains. Try **Multiple trains** to operate the turnout. It locks while a train occupies the switch.
- **Camera** includes ten views. Drag to orbit, scroll or pinch to zoom, and pan with the right mouse button or two fingers. Grab the scene during a camera move to take control. Save an angle under **Saved viewpoints**.
- **Weather** and **Lighting** control the snow, wind, sky, time, window lights and village activity. Choose **Camera → Model railroad table** to see the layout from outside the miniature world.
- **Sound** starts muted on every launch. Use the speaker, a sound control or a sound-making miniature to enable it. On small screens the mixer is under **Settings → Sound mixer**.
- **Photo** offers pause, focus, depth of field, composition guides and PNG export. Choose a screen, square, portrait or landscape frame and a long edge from 1,280 to 3,840 pixels. Only the framed scenery appears in the file.
- **Settings → Ambient display** can rotate worlds, change shots, show a local clock, dim overnight and stop on a sleep timer. Screen wake lock and fullscreen appear on supporting devices. Move the pointer, tap or press a key to restore the controls.

### Ride the regional railway

Pick a world, then choose **Train → Layout → Regional railway**. Leave **Stop at every station** on for a circuit of about 3 minutes and 8 seconds at the default speed and six-second dwell. The train leaves the village, passes the log pile at Pine Hollow, calls at Bellhaven beneath the belfry, climbs the viaduct to Starfall Pass and descends to Emberwick's water tower. The tunnel and trestle bring it home.

**Camera → View → Station** moves between platforms as the selected train travels. Use **Visit a station** to stay at a particular stop in free orbit, or **Aerial** to see the entire line. Reverse direction to serve the stops in the opposite order. Choosing another world loads its usual layout, and saving a ride keeps the regional setting.

[See the full tabletop and two station views](docs/verification.md#regional-views).

### Things to discover

| World | Try this |
| --- | --- |
| Christmas Eve Village | Light the tree, wave to the snowman by the pond and visit the windmill behind the oval. |
| North Pole Express | Follow the parcels on the conveyor, ring the workshop bell or feed the reindeer. |
| Alpine Winter Wonderland | Follow a cable car, visit the summit and watch the railway climb the spiral. |
| Gingerbread Kingdom | Find the candy music box among the iced buildings. |
| Festival of Lights | Spin a dreidel. Reopen Worlds to choose one of the eight Hanukkah nights. |
| New Year’s Eve City | Tap the clock tower to replay the countdown. Reopen Worlds to switch between simulated and local midnight. |

Tap the engine to sound its whistle or a carriage to follow its train. Try switching cottage lights and ringing the station bell. Five presents are tucked into each world. Their collection progress is stored separately from ride settings.

![Windmill above the sled run](docs/mill.webp)
![Snowman and robin beside the skating pond](docs/pond.webp)

### Keyboard and accessibility

Tab through controls, use Enter or Space to activate a button, and use arrow keys on focused sliders and selectors. With focus on the scene, the arrow keys pan and Space pauses or resumes. **H** hides the controls and **Escape** closes a panel. **Settings → Explore the scene** exposes the miniature interactions as labeled buttons.

The app respects the system preference for reduced motion at launch. Settings offer high contrast, slower motion, reduced flashes and a separate fireworks switch. For a stationary viewpoint, choose **Free orbit**. Use pause for a still scene.

### Save and share

The latest settings restore on launch. **Settings → Saved rides & sharing** provides named saves, duplication, deletion, JSON import and export, links and a factory reset. The reset leaves named saves and viewpoints intact. A copied link includes configuration in its URL fragment. It does not include personal labels or progress. Recipients need access to the same hosted build. An address pointing to localhost works on the originating computer.

Settings live in localStorage for the current origin. Export settings before clearing site data or moving between hosts. The app validates incoming files, saved data and shared links before applying them.

## Install and use offline

1. Visit the production app over HTTPS or localhost. Open **Settings → Offline & install** and wait for Christmas Eve Village to show **Included offline**.
2. Visit another world or use the download icon beside its name. The panel reports the cached asset size, progress and availability for each world. Wait for **Ready offline** before disconnecting.
3. Use **Install Winterlight** when the browser offers it, or choose the install option in the browser menu. On iPhone or iPad, open the site in Safari and choose **Share → Add to Home Screen**.
4. Open the app again without a connection. Automatic rotation uses available worlds. Removing a download keeps saved rides and viewpoints. Browsers can evict cached assets when storage is low.

The update notice points to **Settings → Offline & install → Update and reload**. An incoming version prepares a separate cache, including previously saved worlds, before taking over. Other open tabs reload when the new worker takes control.

## Architecture

| Area | Responsibility |
| --- | --- |
| `src/main.ts`, `src/settings`, `src/ui` | Validated settings, presets, storage, accessible panels and app lifecycle |
| `src/core` | WebGL 2 rendering, adaptive resolution, simulation clock, picking and resource cleanup |
| `src/railway` | Arc-length route samples, banked track frames, block reservations, independent axle poses, signals and rolling stock |
| `src/landscape`, `src/village`, `src/effects` | Procedural scenery, instanced figures, sky, snow, halos and animated details |
| `public/worlds`, `src/landmarks` | Per-world settings and dynamically imported landmark builders |
| `src/cameras`, `src/audio` | Shot direction, orbit controls, photo lens and capture, synthesized instruments and spatial mixing |
| `src/pwa`, `vite.config.ts` | Manifest support, wake lock, versioned service worker and optional scene downloads |

## Verification and credits

Run `npm test` for the Node tests. To run the Chromium production check, install a Playwright browser once with `npx playwright install chromium`, then run `npm run test:browser`. Set `CHROMIUM_PATH` to use an installed Chromium executable instead. The browser check builds the app, starts a loopback preview with a fresh browser profile and closes both afterward.

Run `npm run test:ride` for two sampled circuits of the regional layout in Chromium. It accepts the same `CHROMIUM_PATH` override. See the [verification results, screenshots and limitations](docs/verification.md) and [asset credits and licenses](CREDITS.md).
