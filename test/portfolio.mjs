import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://127.0.0.1:4178/';
const cv = await readFile(new URL('../uros-andjelic-cv.pdf', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });

try {
  for (const [width, motion] of [[1366, 'no-preference'], [390, 'reduce'], [320, 'off']]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      javaScriptEnabled: motion !== 'off',
      reducedMotion: motion === 'reduce' ? 'reduce' : 'no-preference',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const image = page.getByRole('figure').getByRole('img');
    await image.evaluate(img => img.decode());

    if (motion !== 'off') {
      const next = page.getByRole('button', { name: 'Next illustration' });
      for (const title of ['Scuba diving', 'Guitar', 'Home studio', 'Skiing']) {
        await next.press('Enter');
        await page.getByText(title, { exact: true }).waitFor();
        await image.evaluate(img => img.decode());
        const first = await image.screenshot();
        await page.waitForTimeout(250);
        const changed = !first.equals(await image.screenshot());
        assert.equal(changed, motion === 'no-preference', title + ' motion');
        assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
      }
      await page.getByRole('button', { name: 'Previous illustration' }).click();
      await page.getByText('Home studio', { exact: true }).waitFor();
    } else {
      assert.equal(await page.getByRole('button').count(), 0);
    }

    for (const name of ['Work', 'About', 'Contact']) {
      await page.getByRole('navigation').getByRole('link', { name }).click();
      assert.equal(await page.locator(':target').getAttribute('id'), name.toLowerCase());
    }
    for (const summary of await page.locator('summary').all()) {
      await summary.press('Enter');
      assert.ok(await summary.locator('..').getByRole('paragraph').first().isVisible());
    }
    await page.getByRole('link', { name: /HackerNoon/ }).waitFor();
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    const download = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download CV' }).first().click();
    assert.ok(cv.equals(await readFile(await (await download).path())), 'CV must match the local PDF');
    assert.deepEqual(errors, []);
    console.log('Passed', width, motion);
    await page.close();
  }
} finally {
  await browser.close();
}
