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
  gif: { width: 560, fps: 8 },
  theme: {
    accent: '#6c5ce7',
    cardBackground: 'radial-gradient(circle at 30% 20%, #3b2f8f 0%, #1a1a2e 55%, #08080f 100%)',
  },
  run: async (demo) => {
    const { page } = demo;
    const main = page.locator('main');

    // Scene 1: title card.
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      icon: 'icons/icon-192.png',
      title: 'Songbook',
      subtitle: 'Your songs, chords and setlists in one place, even offline.',
      hold: 3200,
    });
    await demo.showCursor(true);

    // Scene 2: import a collection on the welcome screen.
    await demo.caption('Start by importing your collection', 'Or add songs one at a time. No account needed.');
    await demo.pause(1200);
    const chooser = page.waitForEvent('filechooser');
    await demo.click(page.getByRole('button', { name: 'Import Collection File' }), { after: 200 });
    await (await chooser).setFiles(dataFile);
    await page.getByRole('button', { name: /^Songs/ }).waitFor();
    await demo.pause(1800);

    // Scene 3: search and open a song.
    await demo.caption('Find any song as you type');
    await demo.type(page.getByPlaceholder('Search songs and artists...'), 'toaster', { after: 700 });
    await demo.click(main.getByText('My Toaster Believes in Me', { exact: true }), { after: 900 });

    // Scene 4: lyrics, chords and notes.
    const song = page.locator('.detail-view').filter({ has: page.locator('.lyrics-content') });
    await demo.caption('Lyrics, chords and notes for every song', 'Switch between them with one tap.');
    await demo.pause(1200);
    await demo.click(song.getByRole('button', { name: 'Chords', exact: true }), { after: 400 });
    demo.mark('poster');
    await demo.pause(1300);
    await demo.click(song.getByRole('button', { name: 'Notes', exact: true }), { after: 1600 });
    await demo.click(song.getByRole('button', { name: 'Back from song' }), { after: 300 });
    await page.getByPlaceholder('Search songs and artists...').fill('');
    await demo.pause(400);

    // Scene 5: artists.
    await demo.caption('Get to know your artists', 'Bios, plus every song you have by them.');
    await demo.click(page.getByRole('button', { name: /^Artists/ }), { after: 700 });
    await demo.click(page.getByRole('button', { name: 'View artist: Captain Wobble', exact: true }), { after: 2300 });
    await demo.click(page.getByRole('button', { name: 'Back from artist' }), { after: 300 });

    // Scene 6: setlists and drag to reorder.
    await demo.caption('Build setlists, then drag songs into order');
    await demo.click(page.getByRole('button', { name: /^Setlists/ }), { after: 600 });
    await demo.click(page.getByRole('button', { name: 'View setlist: Front Porch Friday', exact: true }), { after: 600 });
    const setlist = page.locator('.detail-view').filter({ has: page.getByRole('button', { name: 'Back from setlist' }) });
    const row = (title) => setlist.locator('.list-item').filter({ has: page.getByText(title, { exact: true }) });
    await demo.click(setlist.getByRole('button', { name: 'Unlock to edit this setlist', exact: true }), { after: 400 });
    const target = await row('My Toaster Believes in Me').boundingBox();
    await demo.drag(row('The Porch Light Song').locator('.drag-handle'), { x: target.x + 40, y: target.y + 4 }, { ms: 1100, after: 300 });
    await demo.click(setlist.getByRole('group', { name: 'Editing setlist' }).getByRole('button', { name: 'Save', exact: true }), { after: 600 });

    // Scene 7: perform mode.
    await demo.caption('Perform mode: play straight through the set');
    await demo.click(row('The Porch Light Song'), { position: { x: 220, y: 22 }, after: 1500 });
    const next = song.locator('.perform-bar').getByRole('button', { name: 'Next' });
    await demo.click(next, { after: 1400 });
    await demo.click(song.getByRole('button', { name: 'Back from song' }), { after: 200 });
    await demo.click(setlist.getByRole('button', { name: 'Back from setlist' }), { after: 300 });

    // Scene 8: theme.
    await demo.caption('Light or dark, your choice');
    await demo.click(page.getByTitle('Settings'), { after: 700 });
    const settings = page.locator('.modal-backdrop').filter({ has: page.getByRole('heading', { name: 'Settings' }) });
    await demo.click(settings.locator('label.toggle'), { after: 1200 });
    await demo.click(settings.locator('.modal-header').getByRole('button'), { after: 1200 });
    await demo.hideCaption();

    // Scene 9: end card.
    await demo.showCursor(false);
    await demo.titleCard({
      icon: 'icons/icon-192.png',
      title: 'Songbook',
      subtitle: 'Works offline. Install it on your phone, tablet or laptop. Your data stays on your device.',
      points: ['Songs & chords', 'Markdown notes', 'Setlists', 'Perform mode', 'Import & export'],
      hold: 4200,
      keep: true,
    });
    demo.mark('end');
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
