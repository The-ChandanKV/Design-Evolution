import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)(process.env.DESIGN_PLAYWRIGHT || 'playwright');
const cases = [
  ['narrow', 320, 740],
  ['mobile', 390, 844],
  ['menu-edge', 705, 900],
  ['tablet', 768, 1024],
  ['desktop', 1440, 1000],
];
const root = new URL('../', import.meta.url);
const fragments = ['about', 'highlights', 'categories', 'guidelines', 'registration'];
const baseline = {
  'before.html': '95538c36cda409bcdcB99c511405f22478cc3daf4a79ee4cb361d90a69bec917',
  'css/before.css': 'cb4cbcd71f3ee9f022ecaec9ce11c327be6dc381f3d5de2ac14ad9ca3c5144ed',
  'js/before.js': 'c0f7201180e6286602207076b9ecdcff7d3f85d41080dce06bdded9bd811b263',
};
for (const [file, expected] of Object.entries(baseline)) {
  const hash = createHash('sha256').update(await readFile(new URL(file, root))).digest('hex');
  assert.equal(hash, expected.toLowerCase(), file + ' baseline changed');
}

function viewportFit() {
  return document.documentElement.scrollWidth <= innerWidth;
}

async function waitForAssets(page) {
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.evaluate(() => [...document.images].every(img => img.complete && img.naturalWidth > 0)));
}

const browser = await chromium.launch({ channel: process.env.DESIGN_BROWSER || 'msedge' });
console.log('Chromium ' + browser.version());
try {
  for (const [label, width, height] of cases) {
    const page = await browser.newPage({ viewport: {width, height}, offline: true, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    page.on('console', message => {
      if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
    });
    page.on('request', request => {
      if (!request.url().startsWith(root.href)) errors.push('Non-local resource ' + request.url());
    });
    page.on('requestfailed', request => errors.push(request.url() + ' ' + request.failure()?.errorText));

    for (const name of ['before', 'after']) {
      await page.goto(new URL(name + '.html', root).href);
      await waitForAssets(page);
      assert.ok(await page.evaluate(viewportFit), name + ' outer width');
      if (name === 'after') {
        assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior), 'auto');
        assert.ok(await page.locator('h1').evaluate(el => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return range.getBoundingClientRect().right <= el.closest('.hero-copy').getBoundingClientRect().right + 1;
        }), 'Hero headline exceeds its text column');
      }
      if (['mobile', 'desktop'].includes(label)) {
        await page.screenshot({ path: fileURLToPath(new URL('screenshots/' + name + '-' + label + '.png', root)), fullPage: true });
      }

      const menu = page.getByRole('button', { name: 'Menu' });
      assert.equal(await menu.isVisible(), width <= 704);
      const nav = page.getByRole('navigation');
      if (width <= 704 && name === 'after') {
        await menu.focus();
        await page.keyboard.press('Enter');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'), 'false');
        assert.equal(await menu.evaluate(el => document.activeElement === el), true);
      }
      for (const fragment of fragments) {
        if (width <= 704) {
          await menu.click();
          assert.equal(await menu.getAttribute('aria-expanded'), 'true');
        }
        await nav.locator('a[href="#' + fragment + '"]').click();
        assert.equal(new URL(page.url()).hash, '#' + fragment);
        if (width <= 704) assert.equal(await menu.getAttribute('aria-expanded'), 'false');
        if (name === 'after') {
          const header = await page.locator('.site-header').boundingBox();
          const target = await page.locator('#' + fragment).boundingBox();
          assert.ok(target.y >= header.height - 1, 'Anchor sits under sticky header');
        }
      }
      await page.getByRole('link', { name: 'Review participation guidelines' }).click();
      assert.equal(new URL(page.url()).hash, '#guidelines');
      await page.getByRole('link', { name: 'Back to top' }).click();
      assert.equal(new URL(page.url()).hash, '#home');
      await page.getByRole('link', { name: 'View registration details' }).click();
      assert.equal(new URL(page.url()).hash, '#registration');
    }

    await page.goto(new URL('index.html', root).href);
    assert.ok(await page.evaluate(viewportFit), 'Dashboard overflows');
    const grid = page.locator('.preview-grid');
    const frameCount = await grid.locator('iframe').count();
    assert.equal(frameCount, 2);
    for (const [mode, expectedWidth, expectedHeight] of [['Desktop',1440,1000], ['Mobile',390,844]]) {
      const button = page.getByRole('button', { name: mode });
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      for (const name of ['before', 'after']) {
        const content = page.frameLocator('iframe[src="' + name + '.html"]');
        assert.equal(await content.locator('h1').innerText(), "Protatva'26");
        assert.deepEqual(await content.locator('html').evaluate(() => [innerWidth, innerHeight]),
          [expectedWidth, expectedHeight]);
        const previewMenu = content.locator('.menu-toggle');
        await previewMenu.waitFor({ state: mode === 'Mobile' ? 'visible' : 'hidden' });
        if (mode === 'Mobile') {
          await previewMenu.click();
          assert.equal(await previewMenu.getAttribute('aria-expanded'), 'true');
          await previewMenu.click();
          assert.equal(await previewMenu.getAttribute('aria-expanded'), 'false');
        }
        assert.ok(await content.locator('html').evaluate(viewportFit), 'Preview content overflows');
      }
      assert.ok(await page.evaluate(viewportFit), 'Dashboard mode overflows');
      const previewBoxes = await grid.locator('.preview').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().top));
      assert.equal(previewBoxes[0] === previewBoxes[1], width > 800);
      if ((label === 'desktop' && mode === 'Desktop') || (label === 'mobile' && mode === 'Mobile')) {
        // Bring both iframe surfaces into the browser viewport for the full-page capture.
        const captureHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ width, height: captureHeight });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: fileURLToPath(new URL('screenshots/dashboard-' + label + '.png', root)), fullPage: true });
        await page.setViewportSize({ width, height });
      }
    }
    for (const [button, file] of [['Open original', 'before.html'], ['Open redesign', 'after.html']]) {
      await page.getByRole('link', { name: button }).click();
      assert.equal(page.url(), new URL(file, root).href);
      await page.goBack();
    }
    assert.deepEqual(errors, []);
    console.log('Offline browser checks passed at ' + width + '×' + height);
    await page.close();
  }
} finally {
  await browser.close();
}



