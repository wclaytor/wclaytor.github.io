# Songbook demo storyboard

Made with the [`bpc-awesome-demo`](../../.agents/skills/bpc-awesome-demo/SKILL.md) skill for
[issue 119](https://github.com/wclaytor/songbook-pwa/issues/119).

## Brief

- **Audience:** potential users who have never opened Songbook: people who play songs
  with friends or on stage and want their songs, chords and setlists in one place.
- **Message:** Songbook keeps your songs, chords and setlists together, ready to play,
  even offline.
- **Target length:** 45-55 seconds (limits: 30-60). Final recording: 55 seconds.
- **Size:** 1280 × 720, no audio. Captions are burned in and also in `songbook-demo.vtt`.
- **Data:** [`demo-data.json`](demo-data.json): 12 original songs by 4 invented artists,
  and 2 setlists. All titles, lyrics, chords, notes and bios were written for this demo.

## Scenes

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | Songbook / Your songs, chords and setlists in one place, even offline. | App icon, name and promise. |
| 2 | 0:04 | Import | Start by importing your collection / Or add songs one at a time. No account needed. | The welcome screen. The cursor selects **Import Collection File**; the songs list appears with an "Imported 12 songs and 4 artists" toast. |
| 3 | 0:08 | Search | Find any song as you type | Types "toaster" in the search box; the list narrows to *My Toaster Believes in Me*, which opens. |
| 4 | 0:12 | Song views | Lyrics, chords and notes for every song / Switch between them with one tap. | Lyrics, then **Chords**, then **Notes** (Markdown). Back to the list. |
| 5 | 0:20 | Artists | Get to know your artists / Bios, plus every song you have by them. | The **Artists** tab, then *Captain Wobble*: bio and three songs. |
| 6 | 0:26 | Setlists | Build setlists, then drag songs into order | The **Setlists** tab, *Front Porch Friday*, **Unlock**, drag *The Porch Light Song* from 5th to 3rd, **Save**. |
| 7 | 0:37 | Perform mode | Perform mode: play straight through the set | Opens *The Porch Light Song* from the setlist; **Next** moves to *Grandma's Radio*. Back to the setlists. |
| 8 | 0:45 | Theme | Light or dark, your choice | **Settings**, turn off **Dark Mode**, close. The app turns light. |
| 9 | 0:51 | End card | Songbook / Works offline. Install it on your phone, tablet or laptop. Your data stays on your device. | Chips: Songs & chords, Markdown notes, Setlists, Perform mode, Import & export. |

Times come from [`songbook-demo-timeline.json`](songbook-demo-timeline.json), rounded to
the nearest second.

## Poster frame

*My Toaster Believes in Me* in the Chords view (0:15). It shows the app's core value, chords
over lyrics, with a song title that makes people smile.

## Left out

- **YouTube videos:** they need a network and play YouTube's own content and ads.
- **Markdown file import and export:** useful, but slower to show and less visual. The end
  card mentions import and export.
- **Content filters, genres and editing forms:** good features, but they would push the
  demo past a minute.
- **Installing the app:** browser install prompts can't be recorded in a headless browser.
