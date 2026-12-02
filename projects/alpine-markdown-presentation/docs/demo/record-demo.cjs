// Records the Presentation Viewer demo. Run from the repository root:
//   node docs/demo/record-demo.cjs
// See docs/demo/README.md and docs/demo/storyboard.md.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { record } = require('../../.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs');

const repoRoot = path.resolve(__dirname, '../..');
const checkDir = path.join(repoRoot, 'test-results/demo-check');
const deckFile = path.join(__dirname, 'demo-deck.md');

// The app loads Marked and Alpine.js from CDNs. The kit blocks external requests so the
// recording is offline and repeatable, so we serve pinned local copies of both libraries
// instead. They are fetched once with `npm pack` into a git-ignored folder.
const vendorDir = path.join(repoRoot, 'test-results/demo-vendor');
const LIBS = {
  marked: { spec: 'marked@18.4.0', file: 'package/lib/marked.umd.js', url: /^https:\/\/cdn\.jsdelivr\.net\/npm\/marked\// },
  alpine: { spec: 'alpinejs@3.15.0', file: 'package/dist/cdn.min.js', url: /^https:\/\/unpkg\.com\/alpinejs@/ },
};

function vendor(lib) {
  const dir = path.join(vendorDir, lib.spec);
  const file = path.join(dir, lib.file);
  if (!fs.existsSync(file)) {
    fs.mkdirSync(dir, { recursive: true });
    const tgz = execFileSync('npm', ['pack', lib.spec, '--silent'], { cwd: dir }).toString().trim().split('\n').pop();
    execFileSync('tar', ['-xzf', tgz], { cwd: dir });
  }
  return fs.readFileSync(file, 'utf8');
}

record({
  name: 'presentation-viewer-demo',
  root: repoRoot,
  path: '/index.html',
  outDir: __dirname,
  checkDir,
  colorScheme: 'dark',
  gif: { width: 640, fps: 10 },
  theme: {
    accent: '#4f46e5',
    cardBackground: 'radial-gradient(circle at 30% 20%, #312e81 0%, #0f172a 60%, #020617 100%)',
  },
  setup: async (page) => {
    // Page routes take precedence over the kit's context-wide block, so the
    // CDN requests are answered locally; then reload with the libraries in place.
    for (const lib of Object.values(LIBS)) {
      const body = vendor(lib);
      await page.route(lib.url, (route) => route.fulfill({ body, contentType: 'application/javascript' }));
    }
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.getByText('Load Sample Presentation').waitFor();
  },
  run: async (demo) => {
    const { page } = demo;
    const next = page.getByRole('button', { name: 'Next →' });

    // Scene 1: title card
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      title: '📊 Presentation Viewer',
      subtitle: 'Turn a Markdown file into polished slides.',
      hold: 3200,
    });

    // Scene 2: open a Markdown file
    await demo.showCursor(true);
    await demo.caption('Start with a plain Markdown file', 'Click to upload, or drag and drop it here');
    await demo.pause(2000);
    const chooser = page.waitForEvent('filechooser');
    await demo.click(page.locator('.upload-area'), { after: 300 });
    await (await chooser).setFiles(deckFile);
    await page.locator('.slide.active h1').waitFor();

    // Scene 3: slides appear, step through with the buttons
    await demo.caption('Every --- in your file becomes a slide', 'Headings, lists and emoji just work', { position: 'top' });
    await demo.moveTo({ x: 1000, y: 330 }, { ms: 600 });
    await demo.pause(2600);
    await demo.click(next, { after: 2800 });
    demo.mark('poster');
    await demo.click(next, { after: 2800 });

    // Scene 4: keyboard navigation
    await demo.caption('Present with the arrow keys', 'Code blocks and quotes are styled for you', { position: 'top' });
    await demo.moveTo({ x: 1100, y: 250 }, { ms: 500 });
    await demo.pause(800);
    await demo.press('ArrowRight', { after: 3000 });
    await demo.press('ArrowRight', { after: 3000 });

    // Scene 5: keyboard shortcut help
    await demo.caption('Press ? to see every shortcut', '', { position: 'top' });
    await demo.pause(700);
    await demo.press('?', { after: 3400 });
    await demo.press('?', { after: 500 });

    // Scene 6: themes
    await demo.caption('Switch to light or dark to suit the room', '', { position: 'top' });
    await demo.pause(600);
    await demo.click(page.getByTitle('Light theme'), { after: 2800 });
    await demo.click(page.getByTitle('Dark theme'), { after: 2200 });

    // Scene 7: jump to the end
    await demo.caption('Jump to the last slide with End', 'The progress bar shows how far along you are', { position: 'top' });
    await demo.moveTo({ x: 1100, y: 250 }, { ms: 500 });
    await demo.pause(600);
    await demo.press('End', { after: 3200 });

    // Scene 8: end card
    await demo.hideCaption();
    await demo.showCursor(false);
    await demo.titleCard({
      title: '📊 Presentation Viewer',
      subtitle: 'Write in Markdown. Present anywhere.',
      points: ['Markdown in, slides out', 'Keyboard friendly', 'Light & dark themes', 'Runs in your browser', 'Export to PowerPoint'],
      hold: 4500,
      keep: true,
    });
    demo.mark('end');
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
