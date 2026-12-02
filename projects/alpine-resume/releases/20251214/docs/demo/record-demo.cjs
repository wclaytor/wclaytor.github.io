/**
 * Records the Alpine Resume demo (issue #192).
 *
 * Run from the repository root:
 *   node docs/demo/record-demo.cjs
 *
 * Outputs go to docs/demo/. The raw recording and contact sheet go to
 * test-results/demo-check/ (git-ignored).
 *
 * The app loads Alpine.js, Tailwind, marked, DOMPurify and Bootstrap Icons
 * from CDNs. So that the recording is repeatable and works offline, this
 * script downloads those exact packages from the npm registry once (with
 * `npm pack`) into test-results/demo-vendor/ and answers the CDN requests
 * from there. Every other external request is blocked.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { record } = require('../../.agents/skills/bpc-awesome-demo/scripts/demo-kit.cjs');

const repoRoot = path.resolve(__dirname, '../..');
const vendorDir = path.join(repoRoot, 'test-results/demo-vendor');
const resumeFile = path.join(__dirname, 'demo-resume.md');

// CDN package -> npm package to fetch. `tailwindcss-cdn` is a byte-for-byte
// mirror of the official Tailwind v3 Play CDN script (cdn.tailwindcss.com).
const PACKAGES = {
  marked: 'marked',
  dompurify: 'dompurify@3.0.6',
  alpinejs: 'alpinejs@3.14.1',
  'bootstrap-icons': 'bootstrap-icons@1.11.0',
  tailwind: 'tailwindcss-cdn@3.4.10',
};

function prepareVendor() {
  fs.mkdirSync(vendorDir, { recursive: true });
  const dirs = {};
  for (const [key, spec] of Object.entries(PACKAGES)) {
    const dir = path.join(vendorDir, key);
    if (!fs.existsSync(path.join(dir, 'package', 'package.json'))) {
      console.log(`Fetching ${spec} from npm...`);
      const out = execFileSync('npm', ['pack', spec, '--silent', '--pack-destination', vendorDir], { cwd: vendorDir })
        .toString().trim().split('\n').pop();
      fs.mkdirSync(dir, { recursive: true });
      execFileSync('tar', ['xzf', path.join(vendorDir, out), '-C', dir]);
    }
    dirs[key] = path.join(dir, 'package');
  }
  return dirs;
}

function cdnFile(dirs, url) {
  const u = new URL(url);
  if (u.hostname === 'cdn.tailwindcss.com') return path.join(dirs.tailwind, '3.4.10/tailwindcss.js');
  const p = u.pathname;
  if (p.startsWith('/npm/marked/')) return path.join(dirs.marked, 'lib/marked.umd.js');
  if (p.startsWith('/npm/dompurify@')) return path.join(dirs.dompurify, 'dist/purify.min.js');
  if (p.startsWith('/npm/alpinejs@')) return path.join(dirs.alpinejs, 'dist/cdn.min.js');
  const icons = p.match(/^\/npm\/bootstrap-icons@[^/]+\/(.+)$/);
  if (icons) return path.join(dirs['bootstrap-icons'], icons[1]);
  return null;
}

const TYPES = { '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' };

const dirs = prepareVendor();

record({
  name: 'alpine-resume-demo',
  root: repoRoot,
  url: 'about:blank', // the page is opened in setup, once the CDN routes are in place
  outDir: __dirname,
  checkDir: path.join(repoRoot, 'test-results/demo-check'),
  colorScheme: 'light',
  gif: { width: 560, fps: 8 },
  theme: {
    accent: '#2563eb',
    cardBackground: 'radial-gradient(circle at 30% 20%, #1e40af 0%, #111827 60%, #030712 100%)',
  },
  setup: async (page, demo) => {
    await page.route(/^https:\/\/(cdn\.tailwindcss\.com|cdn\.jsdelivr\.net)\//, (route) => {
      const file = cdnFile(dirs, route.request().url());
      if (!file || !fs.existsSync(file)) return route.abort('blockedbyclient');
      return route.fulfill({
        status: 200,
        headers: { 'access-control-allow-origin': '*' },
        contentType: TYPES[path.extname(file)] || 'application/octet-stream',
        body: fs.readFileSync(file),
      });
    });
    await page.goto(`${demo.origin}/index.html`);
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Load example resume to see how it works' }).waitFor();
  },
  run: async (demo) => {
    const { page } = demo;

    // Scene 1: title card
    await demo.showCursor(false);
    demo.mark('start');
    await demo.titleCard({
      title: 'Alpine Resume',
      subtitle: 'Turn a Markdown resume into a polished web app.',
      icon: 'icons/icon-192.png',
      hold: 3600,
    });
    await demo.showCursor(true);

    // Scene 2: upload a Markdown file
    await demo.caption('Start with a plain Markdown file', 'No account and no server: just choose your .md file');
    await demo.pause(900);
    const chooser = page.waitForEvent('filechooser');
    await demo.click(page.locator('label[for="resume-upload"]'), { after: 200 });
    await (await chooser).setFiles(resumeFile);
    await page.locator('.resume-content h1').waitFor();
    await demo.pause(2800);

    // Scene 3: the rendered resume
    await demo.caption('It becomes a clean, readable resume', 'Headings, roles and lists are styled for you');
    await demo.pause(1200);
    await demo.scroll(520, { ms: 1600 });
    await demo.pause(1600);
    await demo.scroll(520, { ms: 1600 });
    await demo.pause(1800);

    // Scene 4: search
    const search = page.getByRole('searchbox', { name: 'Search resume content' });
    await demo.caption('Find any skill or role as you type', 'Every match is highlighted and counted', { position: 'top' });
    await demo.type(search, 'accessibility', { delay: 100, after: 600 });
    await page.locator('.search-highlight').first().waitFor();
    await demo.moveTo({ x: 1160, y: 380 }, { ms: 600 });
    await demo.pause(800);
    demo.mark('poster');
    await demo.pause(2000);
    await demo.click(page.getByRole('button', { name: 'Clear search' }), { after: 800 });

    // Scene 5: section menu
    await demo.caption('Jump straight to any section', 'The menu lists every heading in your resume', { position: 'top' });
    await demo.click(page.getByRole('button', { name: 'Open navigation menu' }), { after: 1500 });
    await demo.click(page.getByRole('link', { name: 'Education' }), { after: 2600 });

    // Scene 6: dark mode
    await demo.hideCaption();
    await demo.scroll(-4000, { ms: 1200 });
    await demo.caption('Light or dark: your choice', 'The theme is remembered for next time');
    await demo.pause(900);
    await demo.click(page.getByRole('button', { name: 'Switch to dark mode' }), { after: 3000 });

    // Scene 7: export
    await demo.caption('Share it as a PDF or a single web page', 'Print to PDF, or download a standalone HTML copy');
    await demo.moveTo(page.getByRole('button', { name: 'Export resume as PDF' }), { ms: 700 });
    await demo.pause(1600);
    const download = page.waitForEvent('download');
    await demo.click(page.getByRole('button', { name: 'Export resume as HTML' }), { after: 400 });
    await download;
    await demo.pause(2400);

    // Scene 8: end card
    await demo.hideCaption();
    await demo.showCursor(false);
    await demo.titleCard({
      title: 'Alpine Resume',
      subtitle: 'Your resume, online and installable. Works offline too.',
      points: ['Markdown in', 'Search', 'Section menu', 'Dark mode', 'PDF & HTML export', 'Offline PWA'],
      icon: 'icons/icon-192.png',
      hold: 5000,
      keep: true,
    });
    demo.mark('end');
  },
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
