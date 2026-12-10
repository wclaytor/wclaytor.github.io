# 🎵 Songbook PWA

Songbook is an offline-first Progressive Web App for keeping your songs, chords, lyrics, and artist notes in one place — and for playing them live from a setlist. Install it on your phone, tablet, or laptop. It runs entirely in your browser, with no account and no server.

The app is built with [Alpine.js](https://alpinejs.dev/) and [marked](https://marked.js.org/). [`index.html`](./index.html) holds the page and its styles. The app code is written in TypeScript in [`src/`](./src/) and built into one script, `dist/app.js`. A small service worker ([`sw.js`](./sw.js)) handles offline caching, and [`manifest.webmanifest`](./manifest.webmanifest) with the icons in [`icons/`](./icons/) makes it installable.

## 🎬 Demo

Watch a tour of the app (about 2 minutes 20 seconds): [`docs/demo/songbook-demo.mp4`](docs/demo/songbook-demo.mp4).

[![Songbook demo](docs/demo/songbook-demo-poster.png)](docs/demo/README.md)

## ✨ Features

- **Songs**: browse, view, create, edit, and delete songs (title, artist, genre, lyrics, chords, notes, and a YouTube link).
- **Notes**: add notes to a song in Markdown, such as the key, capo, structure, or a practice checklist. The song view shows them formatted like a GitHub page.
- **YouTube video**: paste a YouTube link into a song, and a **YouTube** button appears in the song view. It plays the video inside the app, using YouTube's privacy-enhanced player. Videos need an internet connection, and the app must be opened from a web address such as `http://localhost:8080`, not as a file. Otherwise the view explains why and offers a link to watch on YouTube instead. The app can't block YouTube ads: see [About YouTube ads](#-about-youtube-ads).
- **Stars and flags**: select **Star** or **Flag** in the song view to mark a song. The mark saves straight away, and starred and flagged songs show a small star or flag after their title in every song list. The app attaches no meaning to the marks: you might star your favourites and flag songs that need attention. Use the **Starred** and **Flagged** filters to list only marked songs.
- **Artists**: browse artists, read their bios, and see every song in your collection by that artist.
- **Setlists**: build ordered setlists, add songs, reorder them, and remove them. A setlist opens locked, so a stray touch during a set can't change it. Select **Unlock** to edit: drag songs by their handle with a mouse or a finger, move them with the keyboard (Space to pick up, the arrow keys to move, Space to drop), or use the Move up, Move down and Remove buttons (a ⋮ menu on phones). **Sort** puts the songs in order by title (A to Z or Z to A) or by artist (A to Z), and **Undo sort** puts back the order you had just before. Changes, including a sort and the name and description, stay a draft until you select **Save**; **Cancel** discards them, and leaving with unsaved changes asks first. If the app closes mid-edit, the draft is kept on the device and offered again the next time you open the setlist. **Duplicate**, on a locked setlist, makes a copy with the same songs in the same order. You choose its name (the app suggests "… (copy)") and description, and the copy opens. From then on the two setlists are separate: changing or deleting one doesn't change the other. Songs aren't copied; both setlists use the same songs.
- **Perform mode**: open a song from a setlist and use previous/next to move through the set.
- **Search**: filter songs and artists as you type.
- **Search the web**: in the New Song and Edit Song dialogs, **Search lyrics** and **Search chords** open a Google search in a new tab for the song's lyrics, or for its chords on Ultimate Guitar. They use the title and artist you have typed, and need a title.
- **Filters**: show only songs that have lyrics, have chords, or are empty (neither), and only songs that are starred or flagged. Ticked filters combine: **Starred** and **Chords** together show starred songs that have chords, and **Starred** and **Flagged** together show songs with both marks. The filters appear above every song list, including a locked setlist and the Add Songs dialog, and reset when you reload.
- **Import**: drag and drop (or select) Markdown song and artist files, or restore a JSON collection.
- **Export**: download your whole collection (songs, artists, setlists) as one JSON file for backup or transfer.
- **Dark mode**: switch between light and dark themes in Settings.
- **Offline and installable**: data is kept in the browser's IndexedDB, and the service worker caches the app so it works without a connection.

## 🚀 Getting Started

### Use the app

First build the app code. This writes `dist/app.js`, which `index.html` loads:

```bash
npm ci
npm run build
```

Service workers (offline support and installation) only run over `http://localhost` or `https://`, so serve the repository folder with any static file server:

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node.js
npx serve .
```

Then open <http://localhost:8080> (or the URL that `serve` prints).

> Opening `index.html` straight from disk (`file://`) works for browsing and editing, but offline caching, installation and YouTube videos won't be available.

To **install** it, use your browser's "Install app" / "Add to Home Screen" option.

### Load songs

The first time you open the app, the collection is empty. You can:

1. **Import a collection file**: choose **Import Collection File** and pick a JSON export, such as one from [`songbook/export/`](./songbook/export/).
2. **Import Markdown files**: drop `.md` files onto the drop zone, or click it to pick files. Song files live in [`songbook/songs/`](./songbook/songs/) and artist files in [`songbook/artists/`](./songbook/artists/).
3. **Create songs by hand**: use **New Song** on the welcome screen. After you save the first song, the tabs and list appear.

Later imports are done from the **Import** button in the header.

### Back up your data

Everything is stored in your browser. Use **Export** (header) or **Settings → Export Collection** to download a `songbook-export-YYYY-MM-DD.json` backup. Exports are format version 1.5: every song has `lyrics`, `chords`, `notes`, `youtube`, `starred`, and `flagged`, and no `content`. Older exports (1.0 to 1.4) still import; their songs gain any missing text field as an empty one and load as not starred or flagged, and songs that only have `content` take their Lyrics and Chords from its `## Lyrics` and `## Chords` sections. Songs already saved in the browser are updated the same way when the app starts. **Settings → Clear All Data** deletes everything stored locally, including unsaved setlist drafts (`localStorage` entries named `songbook-setlist-draft:<setlist id>`).

**Stars and flags between devices:** Changing a star or flag counts as a change to the song, so when you export on one device and import on another, the marks carry over. Import keeps the newest copy of each song as a whole: a song you marked on one device replaces an older copy on the other, including its lyrics and chords. For this to work, both devices' clocks need to be roughly right. When an import updates a song but the file has no marks for it (a Markdown file or an export older than 1.5), the song keeps its marks.

## 🎬 About YouTube ads

The YouTube view uses YouTube's own embedded player, in privacy-enhanced mode (`youtube-nocookie.com`). In that mode, YouTube doesn't set tracking cookies until you play the video. Ads still play when YouTube serves them.

The app can't block those ads. Ad-blocking extensions work because the browser lets them filter the requests and content of every site. A web page has no such access: the player is a separate YouTube page inside a frame, and the browser keeps it out of the app's reach. If you want videos without ads, use an ad-blocking extension in your browser or YouTube Premium.

The player also needs the app to be served over `http://localhost` or `https://` (see [Use the app](#use-the-app)). YouTube's player needs to know which site it is on, and a page opened from disk (`file://`) can't tell it, so YouTube shows "Error 153". In that case the app shows a message instead of the player.

## 📝 Markdown File Formats

When you import, the app decides whether each file is a song or an artist. Files with a `## Lyrics` or `## Chords` section, or a `**Genre**:` field are treated as songs. Files with a `## About` or `## Songs` section are treated as artists.

### Song

````markdown
# Blackbird

**Artist**: [The Beatles](http://example.com/artists/29)
**Genre**: Classic Rock

## Lyrics

```
Blackbird singing in the dead of night
Take these broken wings and learn to fly
```

## Chords

```
    G      C
Blackbird singing in the dead of night
```

## Notes

### Performance

- Capo 0, fingerpicked
- [ ] Learn the bridge
````

- Title comes from the first `#` heading; if there isn't one, the filename is used.
- `**Artist**:` can be plain text or a Markdown link.
- Lyrics and optional chords are read independently from `## Lyrics` and `## Chords`. Each section uses its fenced code block, or unfenced section text when no code block is present. Chord spacing and line breaks are preserved.
- Optional notes come from `## Notes`. The section is Markdown and is kept exactly as written, code blocks included. It ends at the next `##` heading, so use `###` for headings inside notes.
- Every song has a Lyrics, a Chords, a Notes, and a YouTube field; any of them may be empty. A field that holds only spaces or line breaks counts as empty. The detail view shows whichever fields have text. When two or more do, it offers a Lyrics / Chords / Notes / YouTube toggle with a button for each, and opens on the first. A song with none shows “No lyrics, chords or notes yet.” Placeholder text such as “TBD” counts as text.
- Optional `**YouTube**:` gives the song's video, for example `**YouTube**: https://youtu.be/<video-id>`. It can be a plain link or a Markdown link. Links to a YouTube video (`watch?v=`, `youtu.be`, Shorts, Live or embed links) get a YouTube view; a `t=` start time is kept.
- Notes are shown as GitHub-flavored Markdown. For safety, scripts and other active HTML are removed, and images are shown as links, so notes never load anything from the web by themselves.

### Artist

```markdown
# Glen Campbell

## About

Glen Travis Campbell was an American guitarist, singer, songwriter...

## Songs (2)

- [Gentle On My Mind](http://example.com/songs/2609)
- [Wichita Lineman](http://example.com/songs/2889)
```

- Name comes from the first `#` heading.
- The bio is taken from the `## About` section and rendered as Markdown.
- The `## Songs` list is not stored. The app counts an artist's songs live from the songs in your collection whose artist matches the name.

## 📁 Project Structure

```
.
├── index.html            # The page: HTML, CSS and Alpine.js markup; loads dist/app.js
├── src/                  # App code in TypeScript (the Alpine component and its helpers)
├── dist/                 # Built app code (npm run build); not committed
├── tsconfig.json         # TypeScript settings for src/ (the tests use tests/tsconfig.json)
├── sw.js                 # Service worker for offline caching; holds the app VERSION
├── manifest.webmanifest  # Web app manifest (name, colours, icons) used when installing
├── icons/                # App icons: SVG sources and the PNGs made from them (npm run icons)
├── vendor/               # Versioned Alpine.js/Marked builds, licenses and manifests
├── scripts/vendor/vendor-dependencies/ # UV dependency updater and offline check
├── songbook/
│   ├── songs/            # Song Markdown files (one folder per song)
│   ├── artists/          # Artist Markdown files (one folder per artist)
│   ├── data/             # Source song/artist data (JSON)
│   └── export/           # Sample JSON collection exports
├── tests/playwright/     # Playwright smoke tests
├── playwright.config.ts  # Playwright configuration
├── docs/                 # Roles, features (PRDs), guides, and notes
└── scripts/github/       # Python helpers for syncing GitHub issues/PRs
```

## 🧪 Development & Testing

The app code is in `src/`, written in TypeScript. [esbuild](https://esbuild.github.io/) bundles it into one classic script, `dist/app.js`, which works from `file://` as well as over HTTP. `dist/` is not committed, so build it after cloning and after each change:

```bash
npm run build         # build dist/app.js (and its source map) once
npm run build:watch   # rebuild on every change while you work; reload the page to see it
npm run typecheck     # type-check src/ and the tests
```

Edit `index.html` for the page's markup and styles, and `src/` for its behaviour. Only `songbookApp()` (in `src/app.ts`) is visible to the markup; `src/main.ts` makes it a global.

The smoke tests use [Playwright](https://playwright.dev/) and load `index.html` directly. `npm test` builds the app first:

```bash
npm ci
npx playwright install --with-deps chromium
npm test
npx playwright show-report playwright-report/light   # view an HTML report
```

See [`tests/playwright/README.md`](./tests/playwright/README.md) for the test groups and other commands.

The tests also run in GitHub Actions on every push and pull request to `main` (see [`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml)).

### App version and updates

Installed copies only offer an update when `sw.js` changes. So every release needs a new version:

1. Change `VERSION` in `sw.js`, for example from `'0.98'` to `'0.99'`.
2. Change the version shown in the header of `index.html` (`data-testid="app-version"`) to match, for example `v0.99`.

`VERSION` also names the worker's cache. Run `npm run check:version` to check that the two versions match. The pre-commit hook (`npm run hooks:install`) also fails if `index.html`, `sw.js`, the manifest, `icons/`, `vendor/` or `src/` changed since `main` and the version did not.

An open app checks for a new version when it starts, when it comes back to the foreground, and every hour. It then shows **Reload to update**.

Other apps on the same site share the browser's cache storage. Each cache name includes the app's folder (for example `songbook:/projects/songbook/:0.98`), and the worker only deletes its own old caches. Caches named `songbook-vN`, used before 0.98, lose this app's files on the first update; entries from other Songbook copies are kept.

To change the icon, edit `icons/icon.svg` and `icons/icon-maskable.svg` (keep the note inside the central 80% of the maskable one), then run `npm run icons` to make the PNGs.

### Deploy to GitHub Pages

The app is hosted in the `projects/songbook/` folder of the portfolio site repository (`wclaytor.github.io`).

1. Set a new version (see [App version and updates](#app-version-and-updates)) and run `npm run check:version`.
2. Run `npm run build`, so `dist/app.js` holds the current code.
3. In the portfolio repository, replace the files in `projects/songbook/` with these files from this repository, keeping the folder structure:
   - `index.html`
   - `sw.js`
   - `manifest.webmanifest`
   - `icons/`
   - `vendor/`
   - `dist/`
4. Commit and push the portfolio repository.
5. Check that GitHub Pages ran a build for the push: the repository's **Actions** tab shows a "pages build and deployment" run for the new commit. If there is none, push an empty commit or run `gh api -X POST repos/wclaytor/wclaytor.github.io/pages/builds`.
6. Check that the live site serves the new version (allow up to 10 minutes for GitHub Pages' cache):

   ```bash
   curl -s https://wclaytor.github.io/projects/songbook/sw.js | grep "const VERSION"
   ```

7. Open the installed app. It should show **Reload to update**.

The worker stays at `sw.js` so existing installations can discover updates.

## Updating vendored dependencies

Alpine.js and Marked are loaded locally from `vendor/`; no CDN is required to run
the app. Use the UV tool to select an exact supported version:

```bash
uv run --locked --directory scripts/vendor/vendor-dependencies vendor-dependencies marked@15.0.12
uv run --locked --directory scripts/vendor/vendor-dependencies vendor-dependencies --check
```

Replace the version with the release you want. The updater verifies downloads,
keeps licenses and every old version, updates HTML and precache paths together,
and bumps the app version once when selection changes. Roll back by selecting a
retained version with the same command. No arguments or a bare library reuse the
currently selected version; they never select `latest`. Corrupt existing versions
fail without being overwritten.

See the [tool README](scripts/vendor/vendor-dependencies/README.md) for supported
layouts, preview/vendor-only options and failure recovery. CI runs its Python
tests and offline integrity check. File-based browser tests block HTTP(S);
service worker upgrades require a separate HTTP check.

## 🎭 Development Methodology

This project uses a seven-role development methodology: Director, Product-Owner, Architect, Developer, Designer, QA-Engineer, and Domain-Expert. Start here:

- [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md): guides for AI assistants
- [`docs/roles/`](./docs/roles/): role definitions and collaboration patterns
- [`docs/features/`](./docs/features/): product requirement documents
- [`docs/notes/`](./docs/notes/): daily work notes
- [`.claude/skills/`](./.claude/skills/): reusable skills

## 📄 License

[MIT](./LICENSE.md) © William Claytor
