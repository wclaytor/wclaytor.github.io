// Records the Exam Prep demo video. Run from the repository root after `npm run build`:
//   node docs/demo/record-demo.cjs
// See docs/demo/storyboard.md for the plan and docs/demo/README.md for how to check the result.
const path = require('path');
const { record } = require('../../.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs');

const repo = path.resolve(__dirname, '../..');
const examFile = path.join(__dirname, 'demo-exam-beekeeping.json');
const libraryFile = path.join(__dirname, 'demo-library.json');
const exam = require(examFile).exam;

// The demo answers the third question wrongly on purpose, so the answer review has
// something to show, and flags the second question for review.
const WRONG_ON_PURPOSE = 2;
const FLAG = 1;

/** Finds the bank question whose prompt is on screen. */
async function currentQuestion(page) {
  const prompt = (await page.locator('#question-prompt').innerText()).trim();
  const question = exam.questions.find((q) => q.prompt === prompt);
  if (!question) throw new Error(`Unknown question on screen: ${prompt}`);
  return question;
}

record({
  name: 'exam-prep-demo',
  root: path.join(repo, 'dist'),
  path: '/index.html',
  outDir: __dirname,
  checkDir: path.join(repo, 'test-results/demo-check'),
  colorScheme: 'dark',
  gif: { width: 640, fps: 8 },
  theme: {
    accent: '#f2b544',
    font: "'IBM Plex Sans', system-ui, sans-serif",
    cardBackground: 'radial-gradient(circle at 30% 20%, #2b3542 0%, #1a2028 50%, #0c0f13 100%)',
  },

  // Hidden from the viewer: fix the random draw so every recording shows the same
  // questions, then import an invented library so the app looks lived-in.
  setup: async (page) => {
    await page.addInitScript(() => {
      let a = 20261201;
      Math.random = () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    });
    await page.reload();
    await page.getByRole('button', { name: 'Import JSON' }).first().waitFor();
    await page.locator('input[type=file]').first().setInputFiles(libraryFile);
    await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await page.mouse.move(640, 360);
  },

  run: async (demo) => {
    const { page } = demo;

    // Scene 1: title card
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      title: 'Exam Prep',
      subtitle: 'Practise for any exam, right in your browser.',
      icon: 'icons/icon-192.png',
      hold: 3000,
    });
    await demo.showCursor(true);

    // Scene 2: import an exam file
    await demo.caption('Bring any exam as a JSON file', 'Your library keeps every exam and result');
    await demo.pause(1600);
    const chooser = page.waitForEvent('filechooser');
    await demo.click(page.getByRole('button', { name: 'Import JSON' }), { after: 0 });
    await (await chooser).setFiles(examFile);
    await page.getByRole('heading', { name: exam.title, level: 2 }).waitFor();
    await demo.pause(1800);

    // Scene 3: the exam at a glance
    await demo.caption('See the format and blueprint at a glance');
    await demo.moveTo(page.getByText('Exam blueprint'), { ms: 700 });
    await demo.moveTo(page.getByTestId('blueprint-row-seasons'), { ms: 900 });
    await demo.pause(2200);

    // Scene 4: build a custom test
    await demo.caption('Build a custom test in seconds', 'Pick the length, timer and categories');
    await demo.click(page.getByRole('link', { name: 'Custom test' }), { after: 900 });
    await demo.type(page.locator('#qcount'), '5', { clear: true, after: 400 });
    await demo.type(page.locator('#minutes'), '8', { clear: true, after: 900 });
    await demo.moveTo(page.getByTestId('setup-summary'), { ms: 700, position: { x: 140, y: 120 } });
    await demo.pause(1200);
    await demo.click(page.getByRole('button', { name: 'Start test' }), { after: 0 });

    // Scene 5: take the test
    await page.locator('#question-prompt').waitFor();
    await demo.caption('Answer, flag and move on', 'The navigator shows where you are', { position: 'top' });
    await demo.pause(700);
    for (let i = 0; i < 5; i++) {
      const q = await currentQuestion(page);
      let pick = q.answer;
      if (i === WRONG_ON_PURPOSE) pick = [q.options.find((o) => !q.answer.includes(o.id)).id];
      for (const id of pick) {
        const text = q.options.find((o) => o.id === id).text;
        await demo.click(page.locator('label.option').filter({ hasText: text }), { after: 350, ms: 450 });
      }
      if (i === FLAG) await demo.click(page.getByRole('button', { name: 'Flag for review' }), { after: 400 });
      if (i < 4) await demo.click(page.getByRole('button', { name: 'Next' }), { after: 450, ms: 450 });
    }
    await demo.hideCaption();
    await demo.click(page.getByRole('button', { name: 'Complete test' }), { after: 600 });
    await demo.click(page.getByRole('dialog').getByRole('button', { name: 'Complete test' }), { after: 400 });

    // Scene 6: results by category
    await page.getByTestId('score-percent').waitFor();
    await demo.caption('See your score by category', 'Against the pass mark');
    await demo.moveTo(page.getByTestId('score-percent'), { ms: 600 });
    await demo.moveTo(page.getByRole('heading', { name: 'By category' }), { ms: 800 });
    demo.mark('poster');
    await demo.pause(2000);

    // Scene 7: review answers
    await demo.caption('Learn from every mistake', 'Each question explains the right answer');
    await demo.click(page.getByRole('button', { name: /^Incorrect \d/ }), { after: 600 });
    await demo.click(page.locator('.review-row__button').first(), { after: 3400 });

    // Scene 8: save the result
    await demo.caption('Save results and track your progress');
    await demo.click(page.getByRole('button', { name: 'Save result' }), { after: 800 });
    await page.getByRole('heading', { name: 'Saved results' }).waitFor();
    await demo.moveTo(page.locator('.result-row').first(), { ms: 700 });
    await demo.pause(2200);

    // Scene 9: end card
    await demo.hideCaption();
    await demo.showCursor(false);
    await demo.titleCard({
      title: 'Exam Prep',
      subtitle: 'Works offline, and your data stays on your device.',
      points: ['Import any exam', 'Custom tests', 'Answer review', 'Saved results', 'Installable app'],
      icon: 'icons/icon-192.png',
      hold: 4000,
      keep: true,
    });
    demo.mark('end');
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
