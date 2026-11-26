import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.DESIGN_PLAYWRIGHT || 'playwright');
const root = new URL('../', import.meta.url);
const normalize = text => text.replace(/\s+/g, ' ').trim();
const viewports = [
  { width: 320, height: 740 },
  { width: 390, height: 844 },
  { width: 705, height: 900 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 },
];
const compare = (before, after, name) => assert.deepEqual(after, before, name);

async function snapshot(page, openMenu) {
  const button = page.getByRole('button', { name: 'Menu' });
  if (openMenu) await button.click();
  const content = await page.evaluate(() => ({
    body: document.body.innerText,
    headings: [...document.querySelectorAll('h1,h2,h3')].map(node => node.innerText),
    paragraphs: [...document.querySelectorAll('p')].map(node => node.innerText),
    controls: [...document.querySelectorAll('a,button')]
      .filter(node => node.getClientRects().length)
      .map(node => [node.innerText, node.getAttribute('href')]),
  }));
  content.body = normalize(content.body);
  if (openMenu) await button.click();
  return content;
}

const browser = await chromium.launch({ channel: process.env.DESIGN_BROWSER || 'msedge' });
try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce', offline: true });
    const texts = [];
    for (const file of ['before.html', 'after.html']) {
      await page.goto(new URL(file, root).href);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.title(), "Protatva'26 | Technical Project Showcase");
      texts.push(await snapshot(page, false));
      if (viewport.width <= 704) texts.push(await snapshot(page, true));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        file + ' overflows at ' + viewport.width);
    }
    if (texts.length === 4) {
      compare(texts[0], texts[2], 'Mobile closed-menu text differs');
      compare(texts[1], texts[3], 'Mobile open-menu text differs');
    } else {
      compare(texts[0], texts[1], 'Visible text differs');
    }
    console.log('Content parity and width passed at ' + viewport.width + '×' + viewport.height);
    await page.close();
  }
} finally {
  await browser.close();
}

