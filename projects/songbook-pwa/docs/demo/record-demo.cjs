/**
 * Records the Songbook PWA demo (issue 119) with the bpc-awesome-demo skill's demo kit.
 *
 * Run from the repository root after building the app:
 *   npm run build
 *   node docs/demo/record-demo.cjs
 *
 * Writes songbook-demo.mp4, .gif, -poster.png, .vtt and -timeline.json into docs/demo/.
 * The storyboard is in docs/demo/storyboard.md; keep the two in step.
 */
'use strict';

const path = require('path');
const { record } = require('../../.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs');

const repoRoot = path.resolve(__dirname, '../..');
const dataFile = path.join(__dirname, 'demo-data.json');

record({
  name: 'songbook-demo',
  root: repoRoot,
  path: '/index.html',
  outDir: __dirname,
  checkDir: path.join(repoRoot, 'test-results', 'demo-check'),
  viewport: { width: 1280, height: 720 },
  gif: { width: 500, fps: 5 },
  theme: {
    accent: '#6c5ce7',
    cardBackground: 'radial-gradient(circle at 30% 20%, #3b2f8f 0%, #1a1a2e 55%, #08080f 100%)',
  },
  minSeconds: 120,
  maxSeconds: 145,
  run: async (demo) => {
    const { page } = demo;
    const main = page.locator('main');

    // Pace. Each scene shows its caption and waits for it to be read before anything moves.
    // If a scene is on another tab, open the tab first, so the caption matches the screen.
    // The cursor then travels slowly, and each result stays on screen long enough to take in.
    const say = async (title, subtitle, options) => {
      await demo.caption(title, subtitle, options);
      await demo.pause(subtitle ? 2000 : 1500);
    };
    const click = (target, options) => demo.click(target, { ms: 1200, ...options });

    // Glide by the clock. The kit waits after every small step, so on a busy machine each move
    // takes longer and the demo grows by many seconds. Here a slow step means fewer steps instead.
    demo.moveTo = async (target, { ms, position } = {}) => {
      const to = await demo.pointOf(target, position);
      const from = { ...demo.mouse };
      const duration = ms ?? Math.min(900, Math.max(350, Math.hypot(to.x - from.x, to.y - from.y) * 1.1));
      const start = Date.now();
      let progress = 0;
      while (progress < 1) {
        await demo.pause(16);
        progress = Math.min(1, (Date.now() - start) / duration);
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2;
        await page.mouse.move(from.x + (to.x - from.x) * eased, from.y + (to.y - from.y) * eased);
      }
      demo.mouse = to;
      return to;
    };

    // Scene 1: title card.
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      icon: 'icons/icon-192.png',
      title: 'Songbook',
      subtitle: 'Your songs, chords and setlists in one place, even offline.',
      hold: 3800,
    });
    await demo.showCursor(true);

    // Scene 2: import a collection on the welcome screen.
    await say('Start by importing your collection', 'Or add songs one at a time. No account needed.', { position: 'top' }); // At the bottom it would cover the button.
    const chooser = page.waitForEvent('filechooser');
    await click(page.getByRole('button', { name: 'Import Collection File' }), { after: 200 });
    await (await chooser).setFiles(dataFile);
    await page.getByRole('button', { name: /^Songs/ }).waitFor();
    await demo.pause(2800);

    // Scene 3: search and open a song.
    await say('Find any song as you type');
    const search = page.getByPlaceholder('Search songs and artists...');
    await demo.type(search, 'toaster', { delay: 160, after: 1400 });
    await click(main.getByText('My Toaster Believes in Me', { exact: true }), { after: 700 });

    // Scene 4: lyrics, chords and notes.
    const song = page.locator('.detail-view').filter({ has: page.locator('.lyrics-content') });
    await say('Lyrics, chords and notes for every song', 'Switch between them with one tap.');
    await click(song.getByRole('button', { name: 'Chords', exact: true }), { after: 500 });
    demo.mark('poster');
    await demo.pause(2300);
    await click(song.getByRole('button', { name: 'Notes', exact: true }), { after: 2600 });

    // Scene 5: star and flag the song, see the marks in the list, then filter by Starred.
    await say('Star or flag the songs that matter to you', 'Favourites, songs to practise: you decide what they mean.');
    await click(song.getByRole('button', { name: 'Star', exact: true }), { after: 1200 });
    await click(song.getByRole('button', { name: 'Flag', exact: true }), { after: 1300 });
    await click(song.getByRole('button', { name: 'Back from song' }), { after: 200 });
    await search.fill('');
    await demo.caption('See your marks in every song list', 'Then filter to show only the starred songs.');
    await demo.scroll(170, { target: main.getByText('Lighthouse for Two', { exact: true }), ms: 700 });
    await demo.moveTo(main.getByText('My Toaster Believes in Me', { exact: true }), { ms: 600 });
    await demo.pause(1600);
    await demo.scroll(-400, { ms: 500 }); // Back to the top, so the filters aren't under the header.
    await demo.pause(200);
    const starred = page.locator('.search-container .filter-chip').filter({ hasText: 'Starred' });
    await click(starred, { after: 2600 });
    if (!(await starred.getByRole('checkbox').isChecked())) throw new Error('The Starred filter is not on.');
    await click(starred, { ms: 300, after: 200 });
    if (await starred.getByRole('checkbox').isChecked()) throw new Error('The Starred filter is still on.');

    // Scene 6: artists.
    await demo.hideCaption();
    await click(page.getByRole('button', { name: /^Artists/ }), { after: 300 });
    await say('Get to know your artists', 'Bios, plus every song you have by them.');
    await click(page.getByRole('button', { name: 'View artist: Captain Wobble', exact: true }), { after: 2600 });
    await click(page.getByRole('button', { name: 'Back from artist' }), { after: 300 });

    // Scene 7: what a setlist is.
    await demo.hideCaption();
    await click(page.getByRole('button', { name: /^Setlists/ }), { after: 300 });
    await say('Setlists: your songs in playing order', 'Make one for each gig, practice or singalong.');
    await click(page.getByRole('button', { name: 'View setlist: Front Porch Friday', exact: true }), { after: 2600 });
    const setlist = page.locator('.detail-view').filter({ has: page.getByRole('button', { name: 'Back from setlist' }) });
    const row = (title) => setlist.locator('.list-item').filter({ has: page.getByText(title, { exact: true }) });
    const expectOrder = async (...titles) => {
      const shown = await setlist.locator('.list-item-title').allInnerTexts();
      if (shown.join('|') !== titles.join('|')) throw new Error(`Unexpected setlist order: ${shown.join(', ')}`);
    };

    // Scene 8: unlock the setlist and add a song.
    await say('Unlock a setlist to add songs');
    await click(setlist.getByRole('button', { name: 'Unlock to edit this setlist', exact: true }), { after: 1100 });
    await click(setlist.getByRole('button', { name: 'Add Songs' }), { after: 1300 });
    const picker = page.locator('.modal-backdrop').filter({ has: page.getByPlaceholder('Search songs to add...') });
    await click(picker.locator('.list-item').filter({ hasText: 'Lighthouse for Two' }), { after: 1000 });
    await demo.hideCaption(); // It covers the dialog's Save button.
    await demo.pause(300);
    await click(picker.getByRole('button', { name: /^Save \(\d+\)$/ }), { after: 600 });
    await demo.scroll(300, { target: row("Grandma's Radio"), ms: 700 });
    await demo.moveTo(row('Lighthouse for Two'), { ms: 600, position: { x: 260, y: 30 } });
    await demo.pause(1500);

    // Scene 9: remove a song.
    await say('Remove a song with one tap', 'It stays in your collection.');
    await click(row('Thirteen Shades of Almost Blue').getByTitle('Remove'), { after: 1800 });

    // Scene 10: drag the new song into place, then save.
    await say('Drag songs into the order you want');
    const handle = row('Lighthouse for Two').locator('.drag-handle');
    await handle.scrollIntoViewIfNeeded();
    const target = await row('The Ballad of a Very Small Boat').boundingBox();
    await demo.drag(handle, { x: target.x + 40, y: target.y + target.height + 10 }, { ms: 2500, after: 1300 });
    await click(setlist.getByRole('group', { name: 'Editing setlist' }).getByRole('button', { name: 'Save', exact: true }), { after: 1600 });
    await expectOrder('My Toaster Believes in Me', 'The Ballad of a Very Small Boat', 'Lighthouse for Two', "Grandma's Radio", 'The Porch Light Song');

    // Scene 11: perform mode.
    await say('Perform mode: play straight through the set');
    await click(row('Lighthouse for Two'), { position: { x: 220, y: 22 }, after: 2200 });
    const next = song.locator('.perform-bar').getByRole('button', { name: 'Next' });
    await demo.hideCaption(); // It covers the song counter in the perform bar.
    await click(next, { after: 2200 });
    await click(song.getByRole('button', { name: 'Back from song' }), { after: 500 });

    // Scene 12: duplicate the setlist, name the copy, and show both.
    await say('Playing again? Duplicate the setlist', 'Give the copy a new name. The original stays as it is.');
    await click(setlist.getByRole('button', { name: 'Duplicate this setlist', exact: true }), { after: 1300 });
    const form = page.locator('.modal-backdrop').filter({ has: page.getByPlaceholder('e.g. Saturday Gig') });
    const name = form.getByPlaceholder('e.g. Saturday Gig');
    await click(name, { after: 200 });
    await demo.press('ControlOrMeta+a', { after: 500 });
    await name.pressSequentially('Back Porch Saturday', { delay: 90 });
    await demo.pause(700);
    await click(form.getByRole('button', { name: 'Duplicate', exact: true }), { after: 1500 });
    await click(setlist.getByRole('button', { name: 'Back from setlist' }), { after: 400 });
    await demo.moveTo(page.getByRole('button', { name: 'View setlist: Back Porch Saturday', exact: true }), { ms: 800 });
    await demo.pause(1800);

    // Scene 13: theme.
    await say('Light or dark, your choice');
    await click(page.getByTitle('Settings'), { after: 700 });
    const settings = page.locator('.modal-backdrop').filter({ has: page.getByRole('heading', { name: 'Settings' }) });
    await click(settings.locator('label.toggle'), { after: 1300 });
    await click(settings.locator('.modal-header').getByRole('button'), { after: 1400 });
    await demo.hideCaption();

    // Scene 14: end card.
    await demo.showCursor(false);
    await demo.titleCard({
      icon: 'icons/icon-192.png',
      title: 'Songbook',
      subtitle: 'Works offline. Install it on your phone, tablet or laptop. Your data stays on your device.',
      points: ['Songs & chords', 'Markdown notes', 'Stars & flags', 'Setlists', 'Perform mode', 'Import & export'],
      hold: 5000,
      keep: true,
    });
    demo.mark('end');
    await demo.pause(800); // The recording can stop slightly early, so leave some spare.
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
