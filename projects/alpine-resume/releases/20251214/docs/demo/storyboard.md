# Alpine Resume demo storyboard

## Brief

- **Audience:** People who have a resume and want it online, who have not seen Alpine Resume before.
- **Message:** Drop in a Markdown resume and get a polished, searchable web resume you can theme, export and use offline.
- **Target length:** 45-55 seconds (limits: 30-60). Final recording: 47.2 s.
- **Size:** 1280 × 720, no audio, captions burned in and in WebVTT
- **Data:** `demo-resume.md`. The person (Juniper Vale), companies, places, links and text are all invented. Links use `example.com`.

## Scenes

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | Alpine Resume / Turn a Markdown resume into a polished web app. | App icon, name and promise. |
| 2 | 0:04 | Upload | Start with a plain Markdown file / No account and no server: just choose your .md file | Empty "Upload Your Resume" screen. The cursor clicks **Choose File**, the file is chosen and the resume appears. |
| 3 | 0:09 | Rendered resume | It becomes a clean, readable resume / Headings, roles and lists are styled for you | The page scrolls down through Summary, Skills and Work Experience. |
| 4 | 0:17 | Search | Find any skill or role as you type / Every match is highlighted and counted | "accessibility" is typed in the search box; 6 matches are highlighted and counted. The search is then cleared. |
| 5 | 0:25 | Section menu | Jump straight to any section / The menu lists every heading in your resume | The menu panel slides in; a click on **Education** jumps there. |
| 6 | 0:32 | Dark mode | Light or dark: your choice / The theme is remembered for next time | Back at the top, the theme button switches the page to dark mode. |
| 7 | 0:36 | Export | Share it as a PDF or a single web page / Print to PDF, or download a standalone HTML copy | The cursor points at the PDF button, then clicks the HTML export button (a file downloads). |
| 8 | 0:42 | End card | Alpine Resume / Your resume, online and installable. Works offline too. | Feature chips: Markdown in, Search, Section menu, Dark mode, PDF & HTML export, Offline PWA. |

Times come from `alpine-resume-demo-timeline.json`.

## Poster frame

Scene 4 at 0:21: the search box with "accessibility", the "6 matches" count and highlighted words in the resume. It shows a real resume and an interactive feature in one frame.

## Left out

- **Load Example Resume:** the demo uses its own invented file through the real upload button instead.
- **PDF export dialog:** the browser's print dialog is not part of the page and cannot be recorded, so the scene only points at the PDF button.
- **The downloaded HTML file:** it opens in a new tab, outside the recording.
- **Installing the PWA and offline use:** install prompts and offline mode depend on the browser and service worker, which the recording blocks to stay repeatable. They are named on the end card instead.
- **Clear settings, changelog and performance info:** not useful to a new user.
