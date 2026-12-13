/**
 * Records the Whorl demo. Run from the repository root after `npm run build`:
 *
 *   node docs/demo/record-demo.cjs
 *
 * Outputs go to docs/demo/. The raw recording and contact sheet go to test-results/demo-check/,
 * which git ignores. See docs/demo/README.md and docs/demo/storyboard.md.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { record } = require('../../.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs');

const repo = path.resolve(__dirname, '../..');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'demo-data.json'), 'utf8'));

// The app is built for the /whorl/ sub-folder, so serve a folder whose `whorl` entry is dist/.
const dist = path.join(repo, 'dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}
const site = path.join(repo, 'test-results', 'demo-site');
fs.mkdirSync(site, { recursive: true });
fs.rmSync(path.join(site, 'whorl'), { recursive: true, force: true });
fs.symlinkSync(dist, path.join(site, 'whorl'), 'dir');

record({
  name: 'whorl-demo',
  root: site,
  path: '/whorl/',
  outDir: __dirname,
  checkDir: path.join(repo, 'test-results', 'demo-check'),
  theme: {
    accent: '#ff9a3c',
    font: "'Space Grotesk', -apple-system, 'Segoe UI', Roboto, sans-serif",
    cardBackground: 'radial-gradient(circle at 30% 20%, #4a2a12 0%, #1a1410 55%, #0e0c0a 100%)',
  },
  gif: { width: 560, fps: 8 },
  setup: async (page) => {
    await page.locator('[data-testid="app-shell"][data-ready="true"]').waitFor({ timeout: 20000 });
  },
  run: async (demo) => {
    const { page } = demo;
    const stage = page.getByTestId('stage');
    const tab = (name) => page.getByRole('tablist', { name: 'Mode' }).getByRole('tab', { name, exact: true });
    const dialog = page.getByRole('dialog');

    // Scene 1: title card.
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      title: 'Whorl',
      subtitle: 'Play pads, build a song, and get Strudel code.',
      icon: 'icons/icon-192.png',
      hold: 3000,
    });
    await demo.showCursor(true);

    // Scene 2: the starter song plays straight away.
    await demo.caption('Start with a beat that is ready to play', 'Every new song comes with drums and a bass line');
    // Play also starts audio, so the "Audio is off" banner closes by itself.
    await demo.click(page.getByRole('button', { name: 'Play', exact: true }), { after: 2600 });

    // Scene 3: a new pad from one line of Strudel.
    const pad = data.newPad;
    await demo.caption('Make a new sound with one line of code', `Pad ${pad.pad}: ${pad.name}`);
    await demo.click(page.getByTestId(`pad-${pad.pad[0].toLowerCase()}-${pad.pad.slice(1)}`), { after: 500 });
    await demo.click(dialog.getByRole('radio', { name: 'Strudel snippet' }), { after: 300 });
    await demo.type(dialog.getByRole('textbox', { name: 'Pad name' }), pad.name, { after: 200 });
    await demo.type(dialog.getByRole('textbox', { name: 'Strudel code' }), pad.code, { delay: 35, after: 300 });
    await demo.click(dialog.getByRole('button', { name: 'Save snippet' }), { after: 1000 });

    // Scene 4: knobs, with the pad's code updating below.
    await demo.caption('Shape it with knobs', 'Level, filter, room and delay on every pad');
    for (const knob of data.knobs) {
      const slider = stage.getByRole('slider', { name: knob.name, exact: true });
      const box = await slider.boundingBox();
      await demo.drag(slider, { x: box.x + box.width / 2, y: box.y + box.height / 2 - knob.dragUp }, { ms: 700, after: 400 });
    }
    demo.mark('poster');
    await demo.pause(900);

    // Scene 5: add the pad to the loop.
    // Each later scene switches mode first, so its caption never sits over the previous screen.
    await demo.click(tab('Loop'), { after: 200 });
    await demo.caption('Stack pads into a loop');
    await demo.pause(500);
    await demo.click(stage.getByRole('button', { name: 'Add a pad to this loop' }), { after: 500 });
    await demo.click(dialog.getByRole('button', { name: new RegExp(pad.name) }), { after: 1600 });

    // Scene 6: arrange loops into sections.
    await demo.click(tab('Song'), { after: 200 });
    await demo.caption('Arrange loops into a song');
    await demo.pause(500);
    await demo.click(stage.getByRole('button', { name: 'Add section' }), { after: 500 });
    await demo.click(dialog.getByRole('button', { name: 'Loop 1', exact: true }), { after: 1600 });

    // Scene 7: the mixer.
    await demo.click(tab('Mixer'), { after: 200 });
    await demo.caption('Mix every pad', 'Faders, mute and solo');
    await demo.pause(500);
    const fader = stage.getByRole('slider', { name: data.mixer.fader, exact: true });
    const fbox = await fader.boundingBox();
    await demo.drag(
      { x: fbox.x + fbox.width / 2, y: fbox.y + 8 },
      { x: fbox.x + fbox.width / 2, y: fbox.y + 8 + data.mixer.dragDown },
      { ms: 700, after: 500 },
    );
    await demo.click(stage.getByRole('button', { name: data.mixer.mute, exact: true }), { after: 1200 });

    // Scene 8: edit the code, and the app follows.
    await demo.click(tab('Code'), { after: 200 });
    await demo.caption('Edit the code, and the pads follow', `Change the tempo from ${data.code.find} to ${data.code.replace}`);
    await demo.pause(600);
    const number = page.locator('.cm-content').getByText(data.code.find, { exact: true }).first();
    await demo.moveTo(number);
    await number.dblclick();
    // Step aside so the new digits are not hidden under the cursor.
    await demo.moveTo({ x: demo.mouse.x + 50, y: demo.mouse.y + 60 }, { ms: 350 });
    await page.keyboard.type(data.code.replace, { delay: 120 });
    await demo.pause(500);
    await demo.moveTo(page.getByTestId('tempo'), { ms: 700 });
    await demo.pause(1600);

    // Scene 9: end card.
    await demo.click(page.getByRole('button', { name: 'Stop' }), { after: 200 });
    await demo.hideCaption();
    await demo.showCursor(false);
    await demo.titleCard({
      title: 'Whorl',
      subtitle: 'Your song is code you can read, edit and share.',
      points: ['16 pads × 4 banks', 'Loops', 'Song', 'Mixer', 'Strudel code', 'Works offline'],
      hold: 4000,
      keep: true,
    });
    demo.mark('end');
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
