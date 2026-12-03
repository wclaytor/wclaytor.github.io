# Interview Prep PWA

An offline-first interview preparation app. It supports several jobs and interviews, with timed practice, confidence tracking, people, scenarios, questions to ask, checklists and research notes.

**The hosted app contains no data.** Everything you load lives only in your browser's IndexedDB. You load content by importing a JSON collection file and back it up by exporting one.

## Features

- **Multiple jobs.** Each job has its own interviews, people, questions and progress.
- **Overview.** Shows the next interview with a countdown and an editable date, the likely agendas, interviewer cards, positioning messages and a readiness score.
- **Questions.** Search and filter by section or confidence (not practiced / needs work / solid). Each question has a suggested answer, tips, your own notes and a Shaky / Okay / Solid rating.
- **Practice mode.** Flashcards with an answer timer measured against a target length (about 90 s for behavioral questions, 2 min for technical ones). You reveal the answer after speaking, then rate yourself. Shuffle, keyboard shortcuts (`Space`, `R`, `1`–`3`, `←`/`→`), and an end-of-session summary that links to "practice the ones that need work".
- **Scenarios.** Technical whiteboard scenarios with a countdown timer and a "what to cover" reveal, plus before/after code exercises.
- **Ask them.** Questions to ask, with a star shortlist.
- **Plan.** A preparation checklist, stories to have ready, and interview-day tips.
- **Research.** Markdown notes with a table of contents.
- **Import / export.** Export one job or all of them, with or without your progress. Import by file picker or drag-and-drop. When an imported job already exists, you choose to replace it, keep both, or skip it. Replacing content keeps your progress.
- **Edit JSON.** A per-job editor with validation for changes beyond what the UI offers.
- Installable PWA. Works offline, has light and dark themes, and fits phone screens.

## Development

```bash
npm install
npm run dev        # local dev server (service worker disabled)
npm test           # unit tests (schema, markdown, IndexedDB import) + data-file validation
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

Stack: TypeScript, Vite, Vitest and Playwright. There are no runtime dependencies.

### End-to-end tests

```bash
npm run e2e        # builds, serves dist/ at /apps/interview-prep/, runs Playwright (desktop + mobile)
```

The e2e server (`scripts/serve-subfolder.mjs`) mounts the build in a sub-folder next to a placeholder sibling app. This exercises the relative paths, the service-worker scope and offline mode the way they run on GitHub Pages.

### Dev container

`.devcontainer/` is built on the official Playwright image, `mcr.microsoft.com/playwright:v1.65.1-noble`, which provides the browsers and their system dependencies.

- **User:** it runs as `ubuntu` (UID 1000), not the image's `pwuser` (UID 1001). Dev Containers can remap `ubuntu` to your host UID, so you can write to the workspace mount. `pwuser` can't be remapped and gets `EACCES`.
- **Node:** the `node` feature installs Node from `.nvmrc` (24.22.2, with npm 11.19.1), which CI also reads. That keeps `package-lock.json` the same everywhere.
- **Setup:** `.devcontainer/setup.sh` runs `npm ci` and loads the aliases in `.devcontainer/alias.sh`. `pw-report` serves the last Playwright report on port 9323.
- **Ports:** 5173 (dev), 4173 (preview) and 9323 (report) are forwarded. The e2e tests use 4174. The container sets `DEVCONTAINER=true`, which makes Vite listen on all IPv4 and IPv6 addresses so the forwarded ports reach it. Outside the container Vite stays on localhost.
- **Resources:** capped at 2.5 GB of RAM and 2 CPUs. The container stops when its VS Code window closes.
- **Git config:** your host `~/.gitconfig` is mounted into the container, so that file must exist.

The image tag, `@playwright/test` (pinned exactly), the lockfile and the CI e2e job must use the same Playwright version. `.nvmrc` must match the devcontainer's node feature. Unit tests fail if either pair drifts.

Outside the container, run `npx playwright install chromium` once, or set `PW_CHROMIUM_PATH` to an existing Chromium binary.

## Deploying into a sub-folder of a GitHub Pages site

The build uses only relative URLs (`base: './'`), so `dist/` can be copied into any folder:

```bash
npm run build
cp -r dist/ ../my-pages-site/apps/interview-prep/
```

It is designed to run alongside other PWAs on the same origin (e.g. `user.github.io`):

- The service worker is registered as `./sw.js` with scope `./`. It controls only its own folder and answers only requests under that scope.
- Cache names are prefixed with the app name and folder path, and the worker deletes only its own old caches.
- The IndexedDB database (`wclaytor.interview-prep-pwa`) and the localStorage keys are namespaced, because every app on one origin shares the same storage.
- Navigation uses hash routes (`#/job/…`), so no server rewrites are needed.

When a new build is deployed, the app shows an **Update** prompt.

## Data files

`data/` holds collection files to import. It is **not** part of the build. The tests check that every file in `data/` is a valid collection.

- `data/vidoori-sdet.json` — Vidoori Inc. Mid Level SDET in-person interview prep.

### Collection format

```jsonc
{
  "format": "interview-prep-collection",
  "version": 1,
  "name": "optional label",
  "jobs": [
    {
      "id": "job-acme-sdet",            // stable id; used to match on re-import
      "company": "Acme", "title": "SDET",
      "status": "Interview", "location": "…", "postingUrl": "…", "compensation": "…",
      "tags": ["Playwright"],
      "summary": "Markdown…",
      "interviews": [{ "id", "title", "round", "status": "upcoming|completed|cancelled",
                       "date": "2026-12-08T10:00", "durationMinutes", "format", "location", "attire",
                       "with": ["person-id"], "notes", "agendas": [{ "id", "name", "likelihood", "duration", "description",
                       "slots": [{ "time", "topic" }] }] }],
      "people": [{ "id", "name", "role", "company", "importance": "primary|optional|unknown", "profileUrl", "focus", "notes" }],
      "positioning": { "keyMessages": [], "avoid": [], "notes": "" },
      "questionSections": [{ "id", "title", "priority": "very-high|high|medium|low", "context",
                             "questions": [{ "id", "prompt", "answer", "kind": "motivation|behavioral|technical|situational",
                                             "targetSeconds", "tips" }] }],
      "scenarios": [{ "id", "title", "duration", "minutes", "prompt", "coverage" }],
      "codeExercises": [{ "id", "title", "language", "description", "before", "after", "explanation", "followUp" }],
      "questionsToAsk": [{ "id", "question", "why", "audience", "highlight": true }],
      "stories": [{ "id", "title", "useFor", "body" }],
      "tips": [{ "id", "title", "body" }],
      "checklist": [{ "id", "text", "group" }],
      "research": [{ "id", "title", "body" }],
      "progress": { … }                 // present only in exports that include progress
    }
  ]
}
```

- Only `company` and `title` are required. Missing lists default to empty.
- Long text fields accept Markdown, either as one string or as an **array of lines** (easier to write by hand).
- Supported Markdown: headings, lists, quotes, code fences, tables, bold, italic, inline code and http(s) links. Everything is HTML-escaped.
- Give items explicit, stable `id`s. Progress (ratings, notes, checklist ticks) is keyed by id, so it stays linked when you edit text and re-import.

## Icons

The PNG icons are rendered from the SVGs by `scripts/make-icons.mjs`, which uses Playwright.
