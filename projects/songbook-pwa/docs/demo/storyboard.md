# Songbook demo storyboard

Made with the [`bpc-awesome-demo`](../../.agents/skills/bpc-awesome-demo/SKILL.md) skill for
[issue 119](https://github.com/wclaytor/songbook-pwa/issues/119).

## Brief

- **Audience:** potential users who have never opened Songbook: people who play songs
  with friends or on stage and want their songs, chords and setlists in one place.
- **Message:** Songbook keeps your songs, chords and setlists together, ready to play,
  even offline.
- **Target length:** about 2:20 (the script warns above 2:25). Final recording: 2:20.
- **Order:** each feature is shown before anything that builds on it. For setlists, that
  means: what a setlist is, adding, removing and reordering songs, performing, then
  duplicating.
- **Pace:** viewers found the first version (55 seconds) too fast. Each scene now shows its
  caption for 1.5 to 2 seconds before anything moves. The cursor and typing are slower, and
  each main result stays on screen for about 2 seconds or more. The one exception is "See
  your marks", where the list scrolls as soon as the caption appears.
- **Size:** 1280 × 720, no audio. Captions are burned in and also in `songbook-demo.vtt`.
- **Data:** [`demo-data.json`](demo-data.json): 12 original songs by 4 invented artists,
  and 2 setlists. One song is already starred and one is already flagged. All titles, lyrics, chords, notes and bios were written for this demo.

## Scenes

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | Songbook / Your songs, chords and setlists in one place, even offline. | App icon, name and promise. |
| 2 | 0:04 | Import | Start by importing your collection / Or add songs one at a time. No account needed. | The welcome screen, with the caption at the top so that it doesn't cover the button. The cursor selects **Import Collection File**; the songs list appears with an "Imported 12 songs and 4 artists" toast. |
| 3 | 0:11 | Search | Find any song as you type | Types "toaster" in the search box; the list narrows to *My Toaster Believes in Me*, which opens. |
| 4 | 0:19 | Song views | Lyrics, chords and notes for every song / Switch between them with one tap. | Lyrics, then **Chords**, then **Notes** (Markdown). |
| 5a | 0:30 | Star and flag | Star or flag the songs that matter to you / Favourites, songs to practise: you decide what they mean. | In the same song, **Star** turns yellow, then **Flag** turns red. Back to the list. |
| 5b | 0:39 | Marks and filter | See your marks in every song list / Then filter to show only the starred songs. | The list scrolls to *My Toaster Believes in Me*, now with a star and a flag. **Starred** narrows the list to 2 songs, then is turned off. |
| 6 | 0:51 | Artists | Get to know your artists / Bios, plus every song you have by them. | The **Artists** tab opens just before the caption. Then *Captain Wobble* opens, showing a bio and three songs. |
| 7 | 1:01 | What a setlist is | Setlists: your songs in playing order / Make one for each gig, practice or singalong. | The **Setlists** tab opens just before the caption. Then *Front Porch Friday* opens, showing its five songs. |
| 8 | 1:07 | Add a song | Unlock a setlist to add songs | **Unlock**, **Add Songs**, choose *Lighthouse for Two*. The caption fades to show the dialog's **Save** button. The new song appears at the end. |
| 9 | 1:22 | Remove a song | Remove a song with one tap / It stays in your collection. | **Remove** (×) beside *Thirteen Shades of Almost Blue*. |
| 10 | 1:27 | Reorder | Drag songs into the order you want | Drag *Lighthouse for Two* from 5th to 3rd, then **Save** all the changes. |
| 11 | 1:38 | Perform mode | Perform mode: play straight through the set | Opens *Lighthouse for Two* from the setlist. The caption fades to show the song counter, and **Next** moves to *Grandma's Radio*. Back to the setlist. |
| 12 | 1:49 | Duplicate a setlist | Playing again? Duplicate the setlist / Give the copy a new name. The original stays as it is. | **Duplicate** opens a dialog with the suggested name. Types "Back Porch Saturday" and selects **Duplicate**; the copy opens. Back to the setlists, where both are listed. |
| 13 | 2:06 | Theme | Light or dark, your choice | **Settings**, turn off **Dark Mode**, close. The app turns light. |
| 14 | 2:15 | End card | Songbook / Works offline. Install it on your phone, tablet or laptop. Your data stays on your device. | Chips: Songs & chords, Markdown notes, Stars & flags, Setlists, Perform mode, Import & export. |

Times come from [`songbook-demo-timeline.json`](songbook-demo-timeline.json), rounded to
the nearest second.

## Poster frame

*My Toaster Believes in Me* in the Chords view (0:23). It shows the app's core value, chords
over lyrics, with a song title that makes people smile.

## Left out

- **YouTube videos:** they need a network and play YouTube's own content and ads.
- **Markdown file import and export:** useful, but slower to show and less visual. The end
  card mentions import and export.
- **The other song filters, sorting a setlist, genres and editing forms:** good features, but they would push the
  demo well past 2 minutes 20 seconds.
- **Installing the app:** browser install prompts can't be recorded in a headless browser.
